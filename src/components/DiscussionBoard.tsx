import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  LogIn,
  LogOut,
  MessagesSquare,
  Send,
  ShieldBan,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

// النقاش العام بيستخدم نفس مجموعة التعليقات ونفس القواعد: الموضوع بيتخزن
// بـ caseId = 'forum' من غير parentId، والردود بنفس الـ caseId ومعاها parentId
// بتاع الموضوع. عشان كده مفيش أي تغيير في قواعد فايرستور.
const SCOPE = 'forum';

const MIN_LENGTH = 2;
const MAX_LENGTH = 1200;
const MIN_TITLE = 4;
const MAX_TITLE = 120;
const MAX_BODY = 1000;
const MIN_NAME_LENGTH = 2;
const COOLDOWN_MS = 30000;
const COOLDOWN_KEY = 'vetmed:forum-last-post';

const adminLoginAvailable =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('admin');

// العنوان هو أول سطر، وبعده سطر فاضي، وبعده بقية الموضوع.
function splitTopic(text: string): { title: string; body: string } {
  const i = text.indexOf('\n\n');
  if (i === -1) return { title: text.trim(), body: '' };
  return { title: text.slice(0, i).trim(), body: text.slice(i + 2).trim() };
}

function lastPostAt(): number {
  if (typeof window === 'undefined') return 0;
  try {
    return Number(window.localStorage.getItem(COOLDOWN_KEY) || 0);
  } catch {
    return 0;
  }
}

function markPosted(): void {
  try {
    window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    // التخزين مقفول: بنكمل عادي.
  }
}

function cooldownLeft(): number {
  const passed = Date.now() - lastPostAt();
  return Math.max(0, Math.ceil((COOLDOWN_MS - passed) / 1000));
}

export function DiscussionBoard() {
  const [user, setUser] = useState<CommentUser | null>(null);
  const [rows, setRows] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [stalled, setStalled] = useState(false);
  const [error, setError] = useState('');
  const [authBlocked, setAuthBlocked] = useState('');
  const [name, setName] = useState(readSavedName);
  const [adminDoc, setAdminDoc] = useState(false);
  const [openId, setOpenId] = useState('');
  const [sending, setSending] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [replyText, setReplyText] = useState('');
  const [adminView, setAdminView] = useState(false);
  const [busyId, setBusyId] = useState('');
  const [banned, setBanned] = useState<Record<string, boolean>>({});

  const isAdmin = Boolean(
    user &&
      ((adminUid && user.uid === adminUid) || adminDoc || (mockMode && user.uid === 'mock-admin'))
  );

  const topics = useMemo(
    () =>
      rows
        .filter((r) => !r.parentId)
        .slice()
        .sort((a, b) => b.createdAt - a.createdAt),
    [rows]
  );

  const repliesOf = useCallback(
    (id: string) =>
      rows
        .filter((r) => r.parentId === id)
        .slice()
        .sort((a, b) => a.createdAt - b.createdAt),
    [rows]
  );

  const refresh = useCallback(async () => {
    const backend = await getBackend();
    const list = await backend.list(SCOPE);
    setRows(list);
  }, []);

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
        const list = await backend.list(SCOPE);
        if (alive) setRows(list);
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
  }, []);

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

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    saveName(e.target.value);
  };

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

  const handleSignOut = async () => {
    try {
      const backend = await getBackend();
      await backend.signOutNow();
      setAdminView(false);
    } catch (e) {
      setError(arabicError(e));
    }
  };

  // بيرجع المستخدم الحالي، وبيعمل دخول مؤقت لو لسه مفيش. بيرجع null لو فشل.
  const ensureUser = async (): Promise<CommentUser | null> => {
    if (user) return user;
    try {
      const backend = await getBackend();
      const created = await backend.signInAnonymous();
      setUser(created);
      return created;
    } catch (e) {
      setAuthBlocked(arabicError(e));
      return null;
    }
  };

  const checkName = (): string => {
    const typed = name.trim().slice(0, 80);
    if (!user?.name && typed.length < MIN_NAME_LENGTH) {
      return 'اكتب اسمك الأول (حرفين على الأقل) عشان يظهر جنب كلامك.';
    }
    return '';
  };

  const postTopic = async () => {
    const t = title.trim();
    const b = body.trim();
    if (t.length < MIN_TITLE) {
      setError(`اكتب عنوان للموضوع (${MIN_TITLE} حروف على الأقل).`);
      return;
    }
    if (t.length > MAX_TITLE) {
      setError(`العنوان طويل. الحد ${MAX_TITLE} حرف.`);
      return;
    }
    if (b.length > MAX_BODY) {
      setError(`نص الموضوع طويل. الحد ${MAX_BODY} حرف.`);
      return;
    }
    const text = b ? `${t}\n\n${b}` : t;
    if (text.length > MAX_LENGTH) {
      setError('الموضوع طويل شوية. اختصره وجرب تاني.');
      return;
    }
    const wait = cooldownLeft();
    if (wait > 0) {
      setError(`استنى ${wait} ثانية قبل ما تنشر تاني.`);
      return;
    }
    const nameProblem = checkName();
    if (nameProblem) {
      setError(nameProblem);
      return;
    }
    setSending(true);
    setError('');
    try {
      const active = await ensureUser();
      if (!active) return;
      const backend = await getBackend();
      await backend.add(
        SCOPE,
        {
          uid: active.uid,
          name: (active.name || name.trim()).slice(0, 80),
          photo: active.photo,
        },
        text,
        null
      );
      setTitle('');
      setBody('');
      markPosted();
      await refresh();
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setSending(false);
    }
  };

  const postReply = async (topicId: string) => {
    const value = replyText.trim();
    if (value.length < MIN_LENGTH) {
      setError('اكتب رد أطول من كده شوية.');
      return;
    }
    if (value.length > MAX_LENGTH) {
      setError(`الرد طويل. الحد ${MAX_LENGTH} حرف.`);
      return;
    }
    const wait = cooldownLeft();
    if (wait > 0) {
      setError(`استنى ${wait} ثانية قبل ما تبعت تاني.`);
      return;
    }
    const nameProblem = checkName();
    if (nameProblem) {
      setError(nameProblem);
      return;
    }
    setSending(true);
    setError('');
    try {
      const active = await ensureUser();
      if (!active) return;
      const backend = await getBackend();
      await backend.add(
        SCOPE,
        {
          uid: active.uid,
          name: (active.name || name.trim()).slice(0, 80),
          photo: active.photo,
        },
        value,
        topicId
      );
      setReplyText('');
      markPosted();
      await refresh();
    } catch (e) {
      setError(arabicError(e));
    } finally {
      setSending(false);
    }
  };

  const removeRow = async (item: CommentItem) => {
    const kids = item.parentId ? [] : repliesOf(item.id);
    const mine = user?.uid ?? '';
    const fromOthers = kids.filter((k) => k.uid !== mine);
    if (!isAdmin && fromOthers.length > 0) {
      setError('الموضوع ده عليه ردود من ناس تانية، والإدارة بس تقدر تمسحه.');
      return;
    }
    setBusyId(item.id);
    setError('');
    try {
      const backend = await getBackend();
      for (const k of kids) await backend.remove(k.id);
      await backend.remove(item.id);
      if (openId === item.id) setOpenId('');
      await refresh();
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
      const uids = Array.from(new Set(rows.map((r) => r.uid)));
      const states: Record<string, boolean> = {};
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

  if (!commentsReady) return null;

  const canDelete = (item: CommentItem) =>
    Boolean(user && (item.uid === user.uid || isAdmin));

  const nameField = (className = '') => (
    <NameInput value={name} onChange={handleNameChange} className={className} />
  );

  return (
    <Card className="border-0 shadow-lg" dir="rtl">
      <CardHeader className="bg-[var(--tint)] border-b border-[var(--line)]">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <CardTitle className="text-[var(--ink)] flex items-center gap-2">
            <MessagesSquare className="w-5 h-5" />
            النقاش العام
            {!loading && (
              <span className="text-sm font-normal text-[var(--muted-ink)]">({topics.length})</span>
            )}
          </CardTitle>
          <div className="flex items-center gap-2">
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
              كل المواضيع والردود. تقدر تحذف أي حاجة، أو تحظر صاحبها من الكتابة تاني.
            </p>
            {rows.length === 0 ? (
              <p className="text-sm text-[var(--muted-ink)]">مفيش حاجة لسه.</p>
            ) : (
              <div className="space-y-1">
                {rows
                  .slice()
                  .sort((a, b) => b.createdAt - a.createdAt)
                  .map((item) => (
                    <div key={item.id} className="border-b border-[var(--line)] py-3 last:border-0">
                      <div className="flex items-center gap-2 flex-wrap text-xs text-[var(--muted-ink)] mb-1">
                        <span className="font-semibold text-[var(--ink)]">{item.name || 'بدون اسم'}</span>
                        <span>{arabicTime(item.createdAt)}</span>
                        <span className="px-2 py-0.5 rounded bg-[var(--page)]">
                          {item.parentId ? 'رد' : 'موضوع'}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--ink)] whitespace-pre-wrap break-words">
                        {item.text}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          disabled={busyId === item.id}
                          onClick={() => removeRow(item)}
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
              <div className="mb-6 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-4">
                <p className="text-sm font-semibold text-[var(--ink)] mb-3">افتح موضوع جديد</p>
                {!user?.name && (
                  <div className="mb-2 flex items-center gap-2">
                    {name.trim() && <Avatar name={name} photo="" small />}
                    {nameField('w-full sm:w-72')}
                  </div>
                )}
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={MAX_TITLE}
                  placeholder="عنوان الموضوع"
                  className="mb-2 w-full rounded-lg border border-[var(--line-strong)] px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#49c48c]"
                />
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  maxLength={MAX_BODY}
                  rows={3}
                  placeholder="اكتب تفاصيل الموضوع... (اختياري)"
                  className="w-full rounded-lg border border-[var(--line-strong)] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#49c48c] resize-y"
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-xs text-[var(--muted-ink)]">
                    {body.trim().length}/{MAX_BODY}
                  </span>
                  <Button
                    type="button"
                    onClick={postTopic}
                    disabled={
                      sending ||
                      title.trim().length < MIN_TITLE ||
                      (!user?.name && name.trim().length < MIN_NAME_LENGTH)
                    }
                    className="bg-[#49c48c] hover:bg-[#3fb37c] text-white"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 ml-2" />
                    )}
                    انشر الموضوع
                  </Button>
                </div>
                <p className="mt-2 text-xs text-[var(--muted-ink)]">
                  مش محتاج تسجيل دخول. الاسم اللي بتكتبه هو اللي هيظهر.
                </p>
                <p className="mt-1 text-xs text-[var(--muted-ink)]">
                  الأسماء مش متحقق منها، وكل واحد مسؤول عن كلامه.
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
                  <Loader2 className="w-4 h-4 animate-spin" /> بنحمّل المواضيع...
                </div>
              )
            ) : topics.length === 0 ? (
              <p className="text-sm text-[var(--muted-ink)]">
                مفيش مواضيع لسه. افتح أول موضوع وابدأ النقاش.
              </p>
            ) : (
              <div>
                {topics.map((topic) => {
                  const replies = repliesOf(topic.id);
                  const parts = splitTopic(topic.text);
                  const open = openId === topic.id;
                  return (
                    <div key={topic.id} className="border-b border-[var(--line)] last:border-0">
                      <button
                        type="button"
                        onClick={() => setOpenId(open ? '' : topic.id)}
                        className="w-full text-right py-4 flex items-start gap-3 hover:bg-[var(--tint)] rounded-lg px-1"
                      >
                        <Avatar name={topic.name} photo={topic.photo} />
                        <span className="min-w-0 flex-1 block">
                          <span className="block font-semibold text-[var(--ink)] text-sm leading-snug break-words">
                            {parts.title}
                          </span>
                          <span className="mt-1 block text-xs text-[var(--muted-ink)]">
                            {topic.name || 'طبيب بيطري'} · {arabicTime(topic.createdAt)} ·{' '}
                            {replies.length === 0
                              ? 'مفيش ردود'
                              : replies.length === 1
                                ? 'رد واحد'
                                : `${replies.length} ردود`}
                          </span>
                        </span>
                        {open ? (
                          <ChevronUp className="w-4 h-4 text-[var(--muted-ink)] shrink-0 mt-1" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[var(--muted-ink)] shrink-0 mt-1" />
                        )}
                      </button>

                      {open && (
                        <div className="pb-4 pr-4 sm:pr-12">
                          {parts.body && (
                            <p className="text-sm text-[var(--ink)] leading-relaxed whitespace-pre-wrap break-words mb-3">
                              {parts.body}
                            </p>
                          )}

                          {replies.map((reply) => (
                            <div
                              key={reply.id}
                              className="flex gap-3 py-3 border-t border-[#f5f5f5] first:border-0"
                            >
                              <Avatar name={reply.name} photo={reply.photo} small />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-semibold text-[var(--ink)] text-sm">
                                    {reply.name || 'طبيب بيطري'}
                                  </span>
                                  {user && reply.uid === user.uid && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--tint)] text-[#3f9c74]">
                                      انت
                                    </span>
                                  )}
                                  <span className="text-xs text-[var(--muted-ink)]">
                                    {arabicTime(reply.createdAt)}
                                  </span>
                                </div>
                                <p className="mt-1 text-sm text-[var(--ink)] leading-relaxed whitespace-pre-wrap break-words">
                                  {reply.text}
                                </p>
                              </div>
                              {canDelete(reply) && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  disabled={busyId === reply.id}
                                  onClick={() => removeRow(reply)}
                                  className="text-[var(--danger-ink)] hover:text-[var(--danger-ink)] hover:bg-red-50 shrink-0"
                                  title="حذف الرد"
                                >
                                  {busyId === reply.id ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <Trash2 className="w-4 h-4" />
                                  )}
                                </Button>
                              )}
                            </div>
                          ))}

                          <div className="mt-3 rounded-lg bg-[var(--page)] p-3">
                            {!user?.name && <div className="mb-2">{nameField('w-full sm:w-64')}</div>}
                            <textarea
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              maxLength={MAX_LENGTH}
                              rows={2}
                              placeholder="اكتب ردك..."
                              className="w-full rounded-lg border border-[var(--line-strong)] p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#49c48c] resize-y bg-[var(--surface)]"
                            />
                            <div className="mt-2 flex items-center justify-between gap-2">
                              <span className="text-xs text-[var(--muted-ink)]">
                                {replyText.trim().length}/{MAX_LENGTH}
                              </span>
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => postReply(topic.id)}
                                disabled={
                                  sending ||
                                  replyText.trim().length < MIN_LENGTH ||
                                  (!user?.name && name.trim().length < MIN_NAME_LENGTH)
                                }
                                className="bg-[#49c48c] hover:bg-[#3fb37c] text-white"
                              >
                                {sending ? (
                                  <Loader2 className="w-4 h-4 ml-1 animate-spin" />
                                ) : (
                                  <Send className="w-3.5 h-3.5 ml-1" />
                                )}
                                ابعت الرد
                              </Button>
                            </div>
                          </div>

                          {canDelete(topic) && (
                            <div className="mt-2 flex justify-end">
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                disabled={busyId === topic.id}
                                onClick={() => removeRow(topic)}
                                className="text-[var(--danger-ink)] hover:text-[var(--danger-ink)] hover:bg-red-50"
                                title="حذف الموضوع"
                              >
                                {busyId === topic.id ? (
                                  <Loader2 className="w-4 h-4 ml-1 animate-spin" />
                                ) : (
                                  <Trash2 className="w-4 h-4 ml-1" />
                                )}
                                حذف الموضوع
                              </Button>
                            </div>
                          )}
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
