import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  CornerDownLeft,
  Loader2,
  LogIn,
  LogOut,
  MessageCircle,
  Send,
  ShieldBan,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { veterinaryCases } from '@/data/cases';
import { Avatar, NameInput } from '@/components/comments-ui';
import {
  adminUid,
  arabicError,
  arabicTime,
  commentsReady,
  getBackend,
  mockMode,
  readSavedName,
  saveName,
  type CommentItem,
  type CommentUser,
} from '@/lib/comments';

const MIN_LENGTH = 2;
const MAX_LENGTH = 1200;
const MIN_NAME_LENGTH = 2;
// لينك فيه ?admin بيدي المشرف طريق دخول بحساب جوجل، عشان يبقى ليه UID ثابت
// يتحط في site.config.json وفي مستند admins. الزوار العاديين مايشوفوهوش.
const adminLoginAvailable =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('admin');

function CommentRow({
  item,
  canDelete,
  onDelete,
  onReply,
  replyCount,
  busy,
  isReply,
  currentUser,
}: {
  item: CommentItem;
  canDelete: boolean;
  onDelete: (item: CommentItem) => void;
  onReply?: (item: CommentItem) => void;
  replyCount?: number;
  busy: boolean;
  isReply?: boolean;
  currentUser: CommentUser | null;
}) {
  return (
    <div className={`flex gap-3 ${isReply ? 'py-3' : 'py-4'} border-b border-[var(--line)] last:border-0`}>
      <Avatar name={item.name} photo={item.photo} small={isReply} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-[var(--ink)] text-sm">{item.name || 'طبيب بيطري'}</span>
          {item.uid && currentUser && item.uid === currentUser.uid && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--tint)] text-[#3f9c74]">انت</span>
          )}
          <span className="text-xs text-[var(--muted-ink)]">{arabicTime(item.createdAt)}</span>
        </div>
        <p className="mt-1 text-sm text-[var(--ink)] leading-relaxed whitespace-pre-wrap break-words">
          {item.text}
        </p>
        <div className="mt-2 flex items-center gap-1">
          {onReply && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onReply(item)}
              className="text-[var(--muted-ink)] hover:text-[var(--ink)] h-8 px-2"
            >
              <CornerDownLeft className="w-3.5 h-3.5 ml-1" />
              رد
            </Button>
          )}
          {replyCount ? (
            <span className="text-xs text-[var(--muted-ink)]">
              {replyCount === 1 ? 'رد واحد' : `${replyCount} ردود`}
            </span>
          ) : null}
        </div>
      </div>
      {canDelete && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={busy}
          onClick={() => onDelete(item)}
          className="text-[var(--danger-ink)] hover:text-[var(--danger-ink)] hover:bg-red-50 shrink-0"
          title="حذف التعليق"
        >
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
        </Button>
      )}
    </div>
  );
}

export function Comments({ caseId }: { caseId: string }) {
  const [user, setUser] = useState<CommentUser | null>(null);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [replyTo, setReplyTo] = useState<CommentItem | null>(null);
  const [replyText, setReplyText] = useState('');
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [adminView, setAdminView] = useState(false);
  const [allComments, setAllComments] = useState<CommentItem[]>([]);
  const [banned, setBanned] = useState<Record<string, boolean>>({});
  const [signingIn, setSigningIn] = useState(false);
  // الاسم اللي الزائر بيكتبه بنفسه. مش محتاج حساب، بس بنفتكره له المرة الجاية.
  const [name, setName] = useState(readSavedName);
  // لو الدخول المؤقت نفسه فشل (مثلاً الإعداد مش مفعّل)، بنقولها بوضوح بدل صندوق ميت.
  const [authBlocked, setAuthBlocked] = useState('');
  // المشرف: إما الـ UID اللي في ملف الإعدادات، أو مستند admins/<uid> في قاعدة البيانات.
  const [adminDoc, setAdminDoc] = useState(false);
  // لو التحميل قعد كتير من غير رد (مثلاً قاعدة البيانات لسه ما اتعملتش)، بنقول الحقيقة بدل سبينر ما بيخلصش.
  const [stalled, setStalled] = useState(false);

  const isAdmin = Boolean(
    user &&
      ((adminUid && user.uid === adminUid) ||
        adminDoc ||
        (mockMode && user.uid === 'mock-admin'))
  );

  const caseTitles = useMemo(() => {
    const map: Record<string, string> = {};
    veterinaryCases.forEach((c) => {
      map[c.id] = c.title;
    });
    return map;
  }, []);

  const byId = useMemo(() => {
    const map: Record<string, CommentItem> = {};
    comments.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, [comments]);

  const topLevel = useMemo(() => {
    // أي رد فاضي أبوه بيتعرض كتعليق عادي، عشان مفيش ردود معلقة في الهوا.
    return comments.filter((c) => !c.parentId || !byId[c.parentId]);
  }, [comments, byId]);

  const repliesOf = useCallback(
    (id: string) => comments.filter((c) => c.parentId === id),
    [comments]
  );

  const refresh = useCallback(async () => {
    try {
      const backend = await getBackend();
      const rows = await backend.list(caseId);
      setComments(rows);
      setError('');
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setLoading(false);
    }
  }, [caseId]);

  useEffect(() => {
    if (!commentsReady) {
      setLoading(false);
      return;
    }
    let alive = true;
    let unsubscribe: (() => void) | undefined;

    (async () => {
      try {
        const backend = await getBackend();
        unsubscribe = backend.onUser((u) => {
          if (alive) setUser(u);
        });
        const rows = await backend.list(caseId);
        if (alive) setComments(rows);
      } catch (e) {
        if (alive) setError(arabicError(e));
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
      if (unsubscribe) unsubscribe();
    };
  }, [caseId]);

  // المشرف بيتعرف عليه من مستند admins/<uid>، فمش لازم حد يعدل ملف الإعدادات من الموبايل.
  useEffect(() => {
    const uid = user?.uid;
    if (!commentsReady || !uid) {
      setAdminDoc(false);
      return;
    }
    let alive = true;
    (async () => {
      try {
        const backend = await getBackend();
        const ok = await backend.isAdmin(uid);
        if (alive) setAdminDoc(ok);
      } catch {
        if (alive) setAdminDoc(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [user?.uid]);

  useEffect(() => {
    if (!loading || stalled) return;
    const timer = setTimeout(() => setStalled(true), 12000);
    return () => clearTimeout(timer);
  }, [loading, stalled]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setError('');
    try {
      const backend = await getBackend();
      const signed = await backend.signInWithGoogle();
      setUser(signed);
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setSigningIn(false);
    }
  };

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    saveName(e.target.value);
  };

  const handleSignOut = async () => {
    try {
      const backend = await getBackend();
      await backend.signOutNow();
      setAdminView(false);
      setReplyTo(null);
    } catch (e) {
      setError(arabicError(e));
    }
  };

  const validate = (value: string): string => {
    if (value.length < MIN_LENGTH) return 'اكتب تعليق أطول من كده شوية.';
    if (value.length > MAX_LENGTH) return `التعليق طويل جدًا. الحد ${MAX_LENGTH} حرف.`;
    return '';
  };

  const handleSubmit = async (parentId: string | null) => {
    const raw = parentId ? replyText : text;
    const value = raw.trim();
    const problem = validate(value);
    if (problem) {
      setError(problem);
      return;
    }
    const typedName = name.trim().slice(0, 80);
    // الاسم مطلوب طول ما مفيش اسم من حساب (زي دخول الإدارة بجوجل).
    if (!user?.name && typedName.length < MIN_NAME_LENGTH) {
      setError('اكتب اسمك الأول (حرفين على الأقل) عشان يظهر جنب تعليقك.');
      return;
    }
    setSending(true);
    setError('');
    try {
      const backend = await getBackend();
      let active = user;
      if (!active) {
        try {
          active = await backend.signInAnonymous();
          setUser(active);
        } catch (e) {
          setAuthBlocked(arabicError(e));
          return;
        }
      }
      await backend.add(
        caseId,
        { uid: active.uid, name: (active.name || typedName).slice(0, 80), photo: active.photo },
        value,
        parentId
      );
      if (parentId) {
        setReplyText('');
        setReplyTo(null);
      } else {
        setText('');
      }
      await refresh();
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (item: CommentItem) => {
    const replies = repliesOf(item.id);
    if (!item.parentId && replies.length > 0) {
      setError('التعليق ده عليه ردود. امسح الردود الأول وبعدين امسح التعليق نفسه.');
      return;
    }
    setBusyId(item.id);
    setError('');
    try {
      const backend = await getBackend();
      await backend.remove(item.id);
      await refresh();
      if (adminView) setAllComments(await backend.listAll());
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setBusyId('');
    }
  };

  const openAdmin = async () => {
    setAdminView(true);
    setError('');
    try {
      const backend = await getBackend();
      const rows = await backend.listAll();
      setAllComments(rows);
      const states: Record<string, boolean> = {};
      const uids = Array.from(new Set(rows.map((r) => r.uid)));
      await Promise.all(
        uids.map(async (uid) => {
          states[uid] = await backend.isBanned(uid);
        })
      );
      setBanned(states);
    } catch (e) {
      setError(arabicError(e));
    }
  };

  // في وضع التطوير بس: افتح لوحة الإدارة على طول عشان تتراجع بصريًا.
  useEffect(() => {
    if (!mockMode || !user) return;
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock-admin')) {
      void openAdmin();
    }
  }, [user]);

  // في وضع التطوير بس: افتح صندوق الرد على أول تعليق عشان تتراجع شكله.
  useEffect(() => {
    if (!mockMode || !user || comments.length === 0) return;
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock-reply')) {
      const target = comments.find((c) => !c.parentId);
      if (target) setReplyTo(target);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, comments.length]);

  const toggleBan = async (uid: string) => {
    if (!uid) return;
    setBusyId(uid);
    setError('');
    try {
      const backend = await getBackend();
      if (banned[uid]) {
        await backend.unban(uid);
        setBanned((prev) => ({ ...prev, [uid]: false }));
      } else {
        await backend.ban(uid);
        setBanned((prev) => ({ ...prev, [uid]: true }));
      }
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setBusyId('');
    }
  };

  // مش بنعرض حاجة خالص قبل ما الإعدادات تتحط، عشان مفيش وعد بتعليقات مش شغالة.
  if (!commentsReady) return null;

  const nameField = (className = '') => (
    <NameInput value={name} onChange={handleNameChange} className={className} />
  );

  const replyBox = (parent: CommentItem) => (
    <div className="mt-2 mr-9 rounded-lg bg-[var(--page)] p-3">
      <p className="text-xs text-[var(--muted-ink)] mb-2">بترد على {parent.name || 'تعليق'}</p>
      {!user?.name && <div className="mb-2">{nameField('w-full sm:w-64')}</div>}
      <textarea
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
        maxLength={MAX_LENGTH}
        rows={2}
        placeholder="اكتب ردك..."
        className="w-full rounded-lg border border-[var(--line-strong)] p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#49c48c] resize-y bg-[var(--surface)]"
      />
      <div className="mt-2 flex items-center gap-2 justify-end">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setReplyTo(null);
            setReplyText('');
          }}
        >
          إلغاء
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => handleSubmit(parent.id)}
          disabled={
            sending ||
            replyText.trim().length < MIN_LENGTH ||
            (!user?.name && name.trim().length < MIN_NAME_LENGTH)
          }
          className="bg-[#49c48c] hover:bg-[#3fb37c] text-white"
        >
          {sending ? <Loader2 className="w-4 h-4 ml-1 animate-spin" /> : <Send className="w-3.5 h-3.5 ml-1" />}
          ابعت الرد
        </Button>
      </div>
    </div>
  );

  return (
    <Card className="border-0 shadow-lg" dir="rtl">
      <CardHeader className="bg-[var(--tint)] border-b border-[var(--line)]">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <CardTitle className="text-[var(--ink)] flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            النقاش
            {!loading && <span className="text-sm font-normal text-[var(--muted-ink)]">({comments.length})</span>}
          </CardTitle>
          <div className="flex items-center gap-2">
            {mockMode && (
              <span className="text-xs px-2 py-1 rounded bg-amber-100 text-amber-800">وضع تجريبي</span>
            )}
            {user?.name ? (
              <span className="text-xs text-[var(--muted-ink)] hidden sm:inline">{user.name}</span>
            ) : null}
            {isAdmin && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => (adminView ? setAdminView(false) : openAdmin())}
              >
                {adminView ? 'رجوع للنقاش' : 'الإدارة'}
              </Button>
            )}
            {user?.name && (
              <Button type="button" size="sm" variant="ghost" onClick={handleSignOut} title="خروج">
                <LogOut className="w-4 h-4" />
              </Button>
            )}
            {adminLoginAvailable && !user?.name && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                title="دخول الإدارة بحساب جوجل"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5">
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg bg-red-50 text-[var(--danger-ink)] text-sm p-3">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {adminView && isAdmin ? (
          <div>
            <p className="text-sm text-[var(--muted-ink)] mb-3">
              كل التعليقات والردود على كل الحالات. تقدر تحذف أي تعليق، أو تحظر صاحبه من الكتابة تاني.
            </p>
            {allComments.length === 0 ? (
              <p className="text-sm text-[var(--muted-ink)]">مفيش تعليقات لسه.</p>
            ) : (
              <div className="space-y-1">
                {allComments.map((item) => (
                  <div key={item.id} className="border-b border-[var(--line)] py-3 last:border-0">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-[var(--muted-ink)] mb-1">
                      <span className="font-semibold text-[var(--ink)]">{item.name || 'بدون اسم'}</span>
                      <span>{arabicTime(item.createdAt)}</span>
                      <span className="px-2 py-0.5 rounded bg-[var(--page)]">
                        {caseTitles[item.caseId] || item.caseId}
                      </span>
                      {item.parentId && (
                        <span className="px-2 py-0.5 rounded bg-[var(--tint)] text-[#3f9c74]">رد</span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--ink)] whitespace-pre-wrap break-words">{item.text}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={busyId === item.id}
                        onClick={() => handleDelete(item)}
                        className="text-[var(--danger-ink)] hover:text-[var(--danger-ink)] hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 ml-1" /> حذف
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={busyId === item.uid}
                        onClick={() => toggleBan(item.uid)}
                        className={banned[item.uid] ? 'text-[var(--ink)]' : 'text-[var(--muted-ink)]'}
                      >
                        {banned[item.uid] ? (
                          <>
                            <ShieldCheck className="w-4 h-4 ml-1" /> إلغاء الحظر
                          </>
                        ) : (
                          <>
                            <ShieldBan className="w-4 h-4 ml-1" /> حظر
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {authBlocked ? (
              <div className="mb-5 flex items-start gap-2 rounded-lg bg-[var(--warn-bg)] text-[#9a3412] text-sm p-3">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{authBlocked}</span>
              </div>
            ) : (
              <div className="mb-5">
                {!user?.name && (
                  <div className="mb-2 flex items-center gap-2">
                    {name.trim() && <Avatar name={name} photo="" small />}
                    {nameField('w-full sm:w-72')}
                  </div>
                )}
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={MAX_LENGTH}
                  rows={3}
                  placeholder="اكتب تعليقك أو سؤالك عن الحالة..."
                  className="w-full rounded-lg border border-[var(--line-strong)] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#49c48c] resize-y"
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-xs text-[var(--muted-ink)]">
                    {text.trim().length}/{MAX_LENGTH}
                  </span>
                  <Button
                    type="button"
                    onClick={() => handleSubmit(null)}
                    disabled={
                      sending ||
                      text.trim().length < MIN_LENGTH ||
                      (!user?.name && name.trim().length < MIN_NAME_LENGTH)
                    }
                    className="bg-[#49c48c] hover:bg-[#3fb37c] text-white"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 ml-2" />
                    )}
                    ابعت التعليق
                  </Button>
                </div>
                <p className="mt-2 text-xs text-[var(--muted-ink)]">
                  مش محتاج تسجيل دخول. الاسم اللي بتكتبه هو اللي هيظهر.
                </p>
              </div>
            )}

            {loading ? (
              stalled ? (
                <p className="text-sm text-[var(--muted-ink)]">
                  النقاش مش بيتحمّل دلوقتي. حدّث الصفحة بعد شوية.
                </p>
              ) : (
                <div className="flex items-center gap-2 text-sm text-[var(--muted-ink)]">
                  <Loader2 className="w-4 h-4 animate-spin" /> بنحمّل التعليقات...
                </div>
              )
            ) : comments.length === 0 ? (
              <p className="text-sm text-[var(--muted-ink)]">مفيش تعليقات على الحالة دي لسه. ابدأ النقاش.</p>
            ) : (
              <div>
                {topLevel.map((item) => {
                  const replies = repliesOf(item.id);
                  return (
                    <div key={item.id}>
                      <CommentRow
                        item={item}
                        canDelete={Boolean(user && (item.uid === user.uid || isAdmin))}
                        onDelete={handleDelete}
                        onReply={(target) => {
                          setReplyTo(target);
                          setReplyText('');
                          setError('');
                        }}
                        replyCount={replies.length}
                        busy={busyId === item.id}
                        currentUser={user}
                      />
                      {replyTo?.id === item.id && replyBox(item)}
                      {replies.length > 0 && (
                        <div className="mr-6 pr-4 border-r-2 border-[#eef6f1] mb-2">
                          {replies.map((reply) => (
                            <CommentRow
                              key={reply.id}
                              item={reply}
                              canDelete={Boolean(user && (reply.uid === user.uid || isAdmin))}
                              onDelete={handleDelete}
                              busy={busyId === reply.id}
                              isReply
                              currentUser={user}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
