import siteConfig from '../../site.config.json';

export type CommentItem = {
  id: string;
  caseId: string;
  uid: string;
  name: string;
  photo: string;
  text: string;
  createdAt: number;
  parentId: string | null;
};

export type CommentUser = {
  uid: string;
  name: string;
  photo: string;
};

type FirebaseConfig = {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
};

type CommentsConfig = {
  enabled?: boolean;
  firebase?: FirebaseConfig;
  adminUid?: string;
};

const raw = (siteConfig as { comments?: CommentsConfig }).comments;

export const commentsConfig: CommentsConfig = raw ?? { enabled: false };

export const adminUid = (commentsConfig.adminUid ?? '').trim();

// وضع تجريبي للتطوير بس: ?mock-comments في اللينك. مش بيتبني في نسخة الإنتاج.
export const mockMode =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).has('mock-comments');

// التعليقات مش هتظهر خالص لحد ما الإعدادات تتحط في site.config.json.
export const commentsReady =
  mockMode ||
  Boolean(
    commentsConfig.enabled &&
      commentsConfig.firebase?.apiKey &&
      commentsConfig.firebase?.projectId &&
      commentsConfig.firebase?.appId
  );

export type CommentsBackend = {
  onUser: (cb: (user: CommentUser | null) => void) => () => void;
  // الزائر بيكتب اسمه وبس: فايربيز بتعمله هوية مؤقتة في الخلفية، والهوية دي
  // بتفضل محفوظة في المتصفح عشان يقدر يمسح تعليقه، وعشان الحظر يقع على الشخص
  // مش على الاسم اللي ممكن أي حد يكتبه.
  signInAnonymous: () => Promise<CommentUser>;
  // دخول جوجل باقي للمشرف بس (لينك فيه ?admin)، عشان يبقى ليه هوية ثابتة
  // ما تتغيرش لو دخل من متصفح تاني.
  signInWithGoogle: () => Promise<CommentUser>;
  signOutNow: () => Promise<void>;
  list: (caseId: string) => Promise<CommentItem[]>;
  listAll: () => Promise<CommentItem[]>;
  add: (caseId: string, user: CommentUser, text: string, parentId: string | null) => Promise<void>;
  remove: (id: string) => Promise<void>;
  ban: (uid: string) => Promise<void>;
  unban: (uid: string) => Promise<void>;
  isBanned: (uid: string) => Promise<boolean>;
  // المشرف بيتعرف عليه من مستند admins/<uid> في قاعدة البيانات، مش من ملف
  // الإعدادات، عشان يبقى فيه مكان واحد بس يتعدل من الموبايل.
  isAdmin: (uid: string) => Promise<boolean>;
};

const MAX_COMMENTS = 300;

async function createFirebaseBackend(): Promise<CommentsBackend> {
  const cfg = commentsConfig.firebase ?? {};
  const { initializeApp, getApps } = await import('firebase/app');
  const {
    getAuth,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInAnonymously,
    signInWithPopup,
    signOut,
  } = await import('firebase/auth');
  const {
    getFirestore,
    collection,
    doc,
    query,
    where,
    limit,
    getDocs,
    getDoc,
    addDoc,
    deleteDoc,
    setDoc,
  } = await import('firebase/firestore');

  const appConfig = {
    apiKey: cfg.apiKey ?? '',
    authDomain: cfg.authDomain ?? '',
    projectId: cfg.projectId ?? '',
    storageBucket: cfg.storageBucket ?? '',
    messagingSenderId: cfg.messagingSenderId ?? '',
    appId: cfg.appId ?? '',
  };
  const app = getApps().length ? getApps()[0] : initializeApp(appConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  const toItem = (id: string, data: Record<string, unknown>): CommentItem => ({
    id,
    caseId: String(data.caseId ?? ''),
    uid: String(data.uid ?? ''),
    name: String(data.name ?? ''),
    photo: String(data.photo ?? ''),
    text: String(data.text ?? ''),
    createdAt: Number(data.createdAt ?? 0),
    parentId: (data.parentId as string | null) ?? null,
  });

  return {
    onUser(cb) {
      return onAuthStateChanged(auth, (u) => {
        cb(
          u
            ? {
                uid: u.uid,
                name: u.displayName || '',
                photo: u.photoURL || '',
              }
            : null
        );
      });
    },
    async signInAnonymous() {
      const cred = await signInAnonymously(auth);
      return { uid: cred.user.uid, name: '', photo: '' };
    },
    async signInWithGoogle() {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider());
      return {
        uid: cred.user.uid,
        name: cred.user.displayName || '',
        photo: cred.user.photoURL || '',
      };
    },
    async signOutNow() {
      await signOut(auth);
    },
    async list(caseId) {
      const q = query(collection(db, 'comments'), where('caseId', '==', caseId), limit(MAX_COMMENTS));
      const snap = await getDocs(q);
      return snap.docs
        .map((d) => toItem(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.createdAt - b.createdAt);
    },
    async listAll() {
      const q = query(collection(db, 'comments'), limit(MAX_COMMENTS));
      const snap = await getDocs(q);
      return snap.docs
        .map((d) => toItem(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAt - a.createdAt);
    },
    async add(caseId, user, text, parentId) {
      await addDoc(collection(db, 'comments'), {
        caseId,
        uid: user.uid,
        name: user.name.slice(0, 80),
        photo: user.photo.slice(0, 400),
        text,
        createdAt: Date.now(),
        parentId,
      });
    },
    async remove(id) {
      await deleteDoc(doc(db, 'comments', id));
    },
    async ban(uid) {
      await setDoc(doc(db, 'bans', uid), { at: Date.now() });
    },
    async unban(uid) {
      await deleteDoc(doc(db, 'bans', uid));
    },
    async isBanned(uid) {
      const snap = await getDoc(doc(db, 'bans', uid));
      return snap.exists();
    },
    async isAdmin(uid) {
      if (!uid) return false;
      const snap = await getDoc(doc(db, 'admins', uid));
      return snap.exists();
    },
  };
}

function createMockBackend(): CommentsBackend {
  const now = Date.now();
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  let user: CommentUser | null = params?.has('mock-user')
    ? { uid: 'mock-admin', name: 'د. عمرو سهيل', photo: '' }
    : null;
  const listeners: Array<(u: CommentUser | null) => void> = [];
  const rows: CommentItem[] = [
    {
      id: 'm1',
      caseId: 'mock',
      uid: 'u1',
      name: 'د. محمود الشريف',
      photo: '',
      text: 'حالة مفيدة جدًا. هل الجرعة كانت محسوبة على الوزن الحقيقي ولا على الوزن التقديري؟',
      createdAt: now - 1000 * 60 * 60 * 5,
      parentId: null,
    },
    {
      id: 'm2',
      caseId: 'mock',
      uid: 'u2',
      name: 'د. سارة عبد الله',
      photo: '',
      text: 'شكرًا على التوثيق. نفس الحالة شفتها في عجل صغير وكان الفرق في الاستجابة أسرع.',
      createdAt: now - 1000 * 60 * 40,
      parentId: null,
    },
    {
      id: 'm3',
      caseId: 'mock',
      uid: 'u1',
      name: 'د. محمود الشريف',
      photo: '',
      text: 'كان الوزن تقديري وقت الحساب، وبعد كده اتوزن على الميزان وطلع الفرق بسيط.',
      createdAt: now - 1000 * 60 * 20,
      parentId: 'm2',
    },
  ];
  const bans = new Set<string>();
  const emit = () => listeners.forEach((l) => l(user));

  return {
    onUser(cb) {
      listeners.push(cb);
      cb(user);
      return () => {
        const i = listeners.indexOf(cb);
        if (i >= 0) listeners.splice(i, 1);
      };
    },
    async signInAnonymous() {
      user = { uid: 'mock-anon', name: '', photo: '' };
      emit();
      return user;
    },
    async signInWithGoogle() {
      user = { uid: 'mock-admin', name: 'د. عمرو سهيل', photo: '' };
      emit();
      return user;
    },
    async signOutNow() {
      user = null;
      emit();
    },
    async list(caseId) {
      return rows
        .filter((r) => r.caseId === caseId || r.caseId === 'mock')
        .sort((a, b) => a.createdAt - b.createdAt);
    },
    async listAll() {
      return [...rows].sort((a, b) => b.createdAt - a.createdAt);
    },
    async add(caseId, u, text, parentId) {
      rows.push({
        id: `m${rows.length + 1}`,
        caseId,
        uid: u.uid,
        name: u.name,
        photo: u.photo,
        text,
        createdAt: Date.now(),
        parentId,
      });
    },
    async remove(id) {
      const i = rows.findIndex((r) => r.id === id);
      if (i >= 0) rows.splice(i, 1);
    },
    async ban(uid) {
      bans.add(uid);
    },
    async unban(uid) {
      bans.delete(uid);
    },
    async isBanned(uid) {
      return bans.has(uid);
    },
    async isAdmin(uid) {
      return uid === 'mock-admin';
    },
  };
}

let backendPromise: Promise<CommentsBackend> | null = null;

export function getBackend(): Promise<CommentsBackend> {
  if (!backendPromise) {
    backendPromise = mockMode ? Promise.resolve(createMockBackend()) : createFirebaseBackend();
  }
  return backendPromise;
}

export const NAME_KEY = 'vetmed:comment-name';

// الاسم اللي الزائر بيكتبه بنفسه، بنفتكره في المتصفح عشان مش يكتبه كل مرة.
export function readSavedName(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveName(value: string): void {
  try {
    window.localStorage.setItem(NAME_KEY, value);
  } catch {
    // التخزين مقفول في المتصفح: الاسم بيفضل في الصفحة بس.
  }
}

export function arabicTime(ts: number): string {
  if (!ts) return '';
  const diff = Math.max(0, Date.now() - ts);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'الآن';
  if (minutes === 1) return 'من دقيقة';
  if (minutes === 2) return 'من دقيقتين';
  if (minutes < 60) return `من ${minutes} دقيقة`;
  const hours = Math.floor(minutes / 60);
  if (hours === 1) return 'من ساعة';
  if (hours === 2) return 'من ساعتين';
  if (hours < 24) return `من ${hours} ساعة`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'من يوم';
  if (days === 2) return 'من يومين';
  if (days < 30) return `من ${days} يوم`;
  return new Date(ts).toLocaleDateString('ar-EG');
}

export function arabicError(error: unknown): string {
  const code = typeof error === 'object' && error && 'code' in error ? String((error as { code: unknown }).code) : '';
  if (code.includes('popup-closed-by-user') || code.includes('cancelled-popup-request')) {
    return 'اتقفلت نافذة الدخول قبل ما تخلص. جرّب تاني.';
  }
  if (code.includes('popup-blocked')) {
    return 'المتصفح منع نافذة الدخول. اسمح بالنوافذ من المتصفح وجرّب تاني.';
  }
  if (code.includes('unauthorized-domain')) {
    return 'الدخول مش متاح من العنوان ده. المشكلة في إعدادات الموقع.';
  }
  if (code.includes('operation-not-allowed') || code.includes('admin-restricted-operation')) {
    return 'خانة التعليق مش جاهزة دلوقتي. حدّث الصفحة وجرّب تاني، ولو المشكلة مستمرة كلّم إدارة الموقع.';
  }
  if (code.includes('permission-denied')) {
    return 'مش مسموح بالعملية دي. لو المشكلة مستمرة، كلّم إدارة الموقع.';
  }
  if (code.includes('unavailable') || code.includes('network')) {
    return 'مفيش اتصال بالإنترنت. اتأكد من الشبكة وجرّب تاني.';
  }
  if (code.includes('too-many-requests')) {
    return 'محاولات كتير في وقت قصير. استنى شوية وجرّب تاني.';
  }
  return 'حصلت مشكلة. جرّب تاني بعد شوية.';
}
