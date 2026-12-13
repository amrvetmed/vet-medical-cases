import type { ChangeEvent } from 'react';

// قطع صغيرة مشتركة بين كارت النقاش اللي تحت كل حالة وصفحة النقاش العام،
// عشان الشكل يبقى واحد في المكانين.

export function Avatar({ name, photo, small }: { name: string; photo: string; small?: boolean }) {
  const size = small ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';
  if (photo) {
    return (
      <img
        src={photo}
        alt=""
        className={`${size} rounded-full object-cover shrink-0`}
        referrerPolicy="no-referrer"
      />
    );
  }
  return (
    <div
      className={`${size} rounded-full bg-[var(--brand)] text-white font-bold flex items-center justify-center shrink-0`}
    >
      {(name || '؟').trim().charAt(0)}
    </div>
  );
}

export function NameInput({
  value,
  onChange,
  placeholder = 'اسمك (هيظهر جنب تعليقك)',
  className = '',
}: {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <input
      value={value}
      onChange={onChange}
      maxLength={80}
      placeholder={placeholder}
      className={`${className} rounded-lg border border-[var(--line-strong)] px-3 py-2 text-sm bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[#49c48c]`}
    />
  );
}
