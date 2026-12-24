// مسار الأب لصفحة معيّنة، بيستخدم كخطة بديلة لما مفيش تاريخ جوه التطبيق
// (مثلًا حد فتح حالة من لينك واتساب: مفيش صفحة قبلها في التطبيق نفسه).
// صفحات بترجع لقسم معيّن مش للرئيسية، حتى لو هي نفسها صفحة من مستوى واحد.
const SECTION_PARENT: Record<string, string> = {
  signs: '/cases',
};

export function parentPath(pathname: string): string {
  const p = pathname.replace(/\/+$/, '');
  if (!p || p === '/') return '/';
  const parts = p.split('/').filter(Boolean);
  if (parts.length === 1 && SECTION_PARENT[parts[0]]) return SECTION_PARENT[parts[0]];
  if (parts.length <= 1) return '/';
  parts.pop();
  if (parts.length === 1 && parts[0] === 'courses') return '/';
  return '/' + parts.join('/');
}

export function historyIndex(): number {
  if (typeof window === 'undefined') return 0;
  const state = window.history.state as { idx?: unknown } | null;
  return state && typeof state.idx === 'number' ? state.idx : 0;
}
