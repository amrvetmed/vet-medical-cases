import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { jobTypes } from '@/data/jobs';
import siteConfig from '../../site.config.json';

// نفس خدمة استقبال الرسايل اللي فورم الدعم بيستخدمها (site.config.json)،
// بس بموضوع مختلف عشان صاحب الموقع يفرّق بين رسايل الدعم وطلبات نشر الوظائف.
const CONFIG = siteConfig as { supportEndpoint?: string; web3formsAccessKey?: string };
const ENDPOINT = CONFIG.supportEndpoint?.trim() ?? '';
const ACCESS_KEY = CONFIG.web3formsAccessKey?.trim() ?? '';
const JOB_SUBJECT = 'وظيفة جديدة من موقع VetMed';
const FROM_NAME = 'VetMed';

type Errors = {
  title?: string;
  employer?: string;
  city?: string;
  type?: string;
  description?: string;
  contact?: string;
};
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+]?[\d\s()-]{8,20}$/;

export function JobForm() {
  const [title, setTitle] = useState('');
  const [employer, setEmployer] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const configured = ENDPOINT !== '' && ACCESS_KEY !== '';

  function validate(): Errors {
    const found: Errors = {};
    if (title.trim().length < 3) found.title = 'اكتب عنوان الوظيفة (3 حروف على الأقل).';
    if (employer.trim().length < 2) found.employer = 'اكتب اسم جهة العمل.';
    if (city.trim().length < 2) found.city = 'اكتب المدينة.';
    if (!jobTypes.some((t) => t.value === type)) found.type = 'اختار نوع العمل.';
    if (description.trim().length < 20) found.description = 'اكتب وصف مختصر للوظيفة (20 حرف على الأقل).';
    const c = contact.trim();
    if (c === '') found.contact = 'اكتب إيميل أو رقم للتواصل.';
    else if (!emailPattern.test(c) && !phonePattern.test(c))
      found.contact = 'اكتب إيميل صحيح أو رقم تليفون (8 أرقام على الأقل).';
    return found;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('idle');
      return;
    }
    if (!configured) return;

    setStatus('sending');
    const trimmedContact = contact.trim();
    const payload: Record<string, string> = {
      access_key: ACCESS_KEY,
      subject: JOB_SUBJECT,
      from_name: FROM_NAME,
      job_title: title.trim(),
      employer: employer.trim(),
      city: city.trim(),
      job_type: jobTypes.find((t) => t.value === type)?.label ?? type,
      description: description.trim(),
      contact: trimmedContact,
      submitted_by: name.trim(),
      botcheck: '',
    };
    if (emailPattern.test(trimmedContact)) payload.replyto = trimmedContact;

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
      // النجاح بيظهر بس لما الخدمة نفسها تأكد إنها استلمت الطلب
      if (!response.ok || !data || data.success !== true) throw new Error('not accepted');
      setStatus('sent');
      setTitle('');
      setEmployer('');
      setCity('');
      setType('');
      setDescription('');
      setContact('');
      setName('');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <div>
      {!configured && (
        <div
          className="mb-6 rounded-xl border border-[#f0d58c] bg-[#fdf6e3] p-4 text-sm text-[#7a5c00] leading-relaxed"
          role="status"
        >
          خانة الإرسال لسه مش متوصّلة بخدمة استقبال رسايل، فمفيش وظيفة هتوصل دلوقتي.
        </div>
      )}

      {status === 'sent' && (
        <div
          className="mb-6 rounded-xl border border-[#b7e4c7] bg-[var(--tint)] p-4 text-sm text-[var(--ink)] flex items-start gap-2"
          role="status"
        >
          <CheckCircle2 className="w-5 h-5 text-[#49c48c] shrink-0 mt-0.5" />
          <span>وصلت الوظيفة. هنراجعها، ولو مناسبة هتتنشر على الصفحة.</span>
        </div>
      )}
      {status === 'failed' && (
        <div
          className="mb-6 rounded-xl border border-[var(--danger-line)] bg-[var(--danger-bg)] p-4 text-sm text-[var(--danger-ink)] flex items-start gap-2"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>الوظيفة ماوصلتش. جرّب تاني بعد شوية.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          style={{ display: 'none' }}
        />

        <div className="mb-5">
          <label htmlFor="job-title" className="block text-sm font-medium text-[var(--ink)] mb-2">
            عنوان الوظيفة <span className="text-[var(--danger-ink)]">*</span>
          </label>
          <Input
            id="job-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            aria-required="true"
            aria-invalid={errors.title ? 'true' : 'false'}
            aria-describedby={errors.title ? 'job-title-error' : undefined}
            className="border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
          />
          {errors.title && (
            <p id="job-title-error" className="mt-2 text-sm text-[var(--danger-ink)]">
              {errors.title}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="job-employer" className="block text-sm font-medium text-[var(--ink)] mb-2">
            جهة العمل، اسم العيادة أو الشركة <span className="text-[var(--danger-ink)]">*</span>
          </label>
          <Input
            id="job-employer"
            value={employer}
            onChange={(e) => setEmployer(e.target.value)}
            required
            aria-required="true"
            aria-invalid={errors.employer ? 'true' : 'false'}
            aria-describedby={errors.employer ? 'job-employer-error' : undefined}
            className="border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
          />
          {errors.employer && (
            <p id="job-employer-error" className="mt-2 text-sm text-[var(--danger-ink)]">
              {errors.employer}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="job-city" className="block text-sm font-medium text-[var(--ink)] mb-2">
            المدينة <span className="text-[var(--danger-ink)]">*</span>
          </label>
          <Input
            id="job-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            aria-required="true"
            aria-invalid={errors.city ? 'true' : 'false'}
            aria-describedby={errors.city ? 'job-city-error' : undefined}
            className="border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
          />
          {errors.city && (
            <p id="job-city-error" className="mt-2 text-sm text-[var(--danger-ink)]">
              {errors.city}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="job-type" className="block text-sm font-medium text-[var(--ink)] mb-2">
            نوع العمل <span className="text-[var(--danger-ink)]">*</span>
          </label>
          <select
            id="job-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            aria-required="true"
            aria-invalid={errors.type ? 'true' : 'false'}
            aria-describedby={errors.type ? 'job-type-error' : undefined}
            className="w-full h-10 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-sm text-[var(--ink)] focus:border-[#49c48c] focus:outline-none focus:ring-2 focus:ring-[#49c48c]/40"
          >
            <option value="">اختار نوع العمل</option>
            {jobTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          {errors.type && (
            <p id="job-type-error" className="mt-2 text-sm text-[var(--danger-ink)]">
              {errors.type}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="job-description" className="block text-sm font-medium text-[var(--ink)] mb-2">
            وصف مختصر للوظيفة <span className="text-[var(--danger-ink)]">*</span>
          </label>
          <textarea
            id="job-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            required
            aria-required="true"
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby={errors.description ? 'job-description-error' : undefined}
            className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:border-[#49c48c] focus:outline-none focus:ring-2 focus:ring-[#49c48c]/40"
          />
          {errors.description && (
            <p id="job-description-error" className="mt-2 text-sm text-[var(--danger-ink)]">
              {errors.description}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="job-contact" className="block text-sm font-medium text-[var(--ink)] mb-2">
            طريقة التواصل: إيميل أو رقم <span className="text-[var(--danger-ink)]">*</span>
          </label>
          <Input
            id="job-contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
            aria-required="true"
            aria-invalid={errors.contact ? 'true' : 'false'}
            aria-describedby={errors.contact ? 'job-contact-error' : 'job-contact-hint'}
            className="border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
          />
          <p id="job-contact-hint" className="mt-2 text-xs text-[var(--muted-ink)]">
            بيتنشر مع الوظيفة بعد المراجعة، عشان اللي مهتم يقدر يتواصل معاك.
          </p>
          {errors.contact && (
            <p id="job-contact-error" className="mt-1 text-sm text-[var(--danger-ink)]">
              {errors.contact}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="job-name" className="block text-sm font-medium text-[var(--ink)] mb-2">
            اسمك <span className="text-xs font-normal text-[var(--muted-ink)]">(اختياري)</span>
          </label>
          <Input
            id="job-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className="border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
          />
        </div>

        <Button
          type="submit"
          disabled={!configured || status === 'sending'}
          className="bg-[#49c48c] hover:bg-[#3db37d] text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4 ml-2" />
          {status === 'sending' ? 'بيتبعت...' : 'ابعت الوظيفة'}
        </Button>
      </form>
    </div>
  );
}
