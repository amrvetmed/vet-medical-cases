import { useState } from 'react';
import { AlertCircle, CheckCircle2, LifeBuoy, Send } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import siteConfig from '../../site.config.json';

// لينك استقبال رسايل الدعم في site.config.json (supportEndpoint).
// طالما فاضي، الفورم بيقول للزائر بصراحة إن الإرسال مش متاح، ومش بيدّي إحساس كاذب إن الرسالة وصلت.
const CONFIG = siteConfig as { supportEndpoint?: string; web3formsAccessKey?: string };
const SUPPORT_ENDPOINT = CONFIG.supportEndpoint?.trim() ?? '';
const ACCESS_KEY = CONFIG.web3formsAccessKey?.trim() ?? '';
// subject و from_name بيبينوا لصاحب الموقع في الإيميل، والـreplyto بيرجّع الرد على الزائر
const SUPPORT_SUBJECT = 'رسالة دعم من موقع VetMed';
const SUPPORT_FROM_NAME = 'VetMed';

type Errors = { name?: string; contact?: string; message?: string };
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+]?[\d\s()-]{8,20}$/;

function validate(name: string, contact: string, message: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = 'اكتب اسمك (حرفين على الأقل).';
  const c = contact.trim();
  if (c === '') errors.contact = 'اكتب وسيلة تواصل ترجع بيها عليك.';
  else if (!emailPattern.test(c) && !phonePattern.test(c))
    errors.contact = 'اكتب إيميل صحيح أو رقم تليفون (8 أرقام على الأقل).';
  if (message.trim().length < 10) errors.message = 'اكتب رسالتك (10 حروف على الأقل).';
  return errors;
}

export function Support() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const configured = SUPPORT_ENDPOINT !== '' && ACCESS_KEY !== '';

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(name, contact, message);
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
      subject: SUPPORT_SUBJECT,
      from_name: SUPPORT_FROM_NAME,
      name: name.trim(),
      contact: trimmedContact,
      message: message.trim(),
      // حقل مصيدة السبام: المستخدم الحقيقي مش بيشوفه ومش بيوصله، والبوت بيملاه
      botcheck: '',
    };
    if (emailPattern.test(trimmedContact)) payload.replyto = trimmedContact;

    try {
      const response = await fetch(SUPPORT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
      // بنعلن النجاح بس لما الخدمة نفسها تأكد إنها استلمت الرسالة
      if (!response.ok || !data || data.success !== true) throw new Error('not accepted');
      setStatus('sent');
      setName('');
      setContact('');
      setMessage('');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-[#06474a] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/10 text-white mb-4">الدعم</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">كلّمنا</h1>
            <p className="text-lg text-white/80 leading-relaxed">
              لو عندك سؤال عن حالة، أو لقيت غلط في محتوى، أو عايز تقترح إضافة، اكتب لنا هنا.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {!configured && (
              <div
                className="mb-6 rounded-xl border border-[#f0d58c] bg-[#fdf6e3] p-4 text-sm text-[#7a5c00] leading-relaxed"
                role="status"
              >
                خانة الإرسال لسه مش متوصّلة بخدمة استقبال رسايل، فمفيش رسالة هتوصل دلوقتي. الفورم
                جاهز ومظبوط، وأول ما يتوصل، الإرسال هيشتغل من غير أي تغيير في الصفحة.
              </div>
            )}

            {status === 'sent' && (
              <div
                className="mb-6 rounded-xl border border-[#b7e4c7] bg-[#f0f9f4] p-4 text-sm text-[#06474a] flex items-start gap-2"
                role="status"
              >
                <CheckCircle2 className="w-5 h-5 text-[#49c48c] shrink-0 mt-0.5" />
                <span>وصلت رسالتك. هنرد عليك على وسيلة التواصل اللي كتبتها.</span>
              </div>
            )}
            {status === 'failed' && (
              <div
                className="mb-6 rounded-xl border border-[#f3c2c2] bg-[#fdf0f0] p-4 text-sm text-[#8a1f1f] flex items-start gap-2"
                role="alert"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>
                  الرسالة ماوصلتش. جرّب تاني بعد شوية، ولو فضلت المشكلة كلّمنا بطريقة تانية.
                </span>
              </div>
            )}

            <Card className="border-[#eaeaea]">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <LifeBuoy className="w-5 h-5 text-[#49c48c]" />
                  <h2 className="font-bold text-[#06474a]">رسالة للدعم</h2>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  {/* مصيدة السبام: مخفية عن الزائر وعن قارئ الشاشة */}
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
                    <label htmlFor="support-name" className="block text-sm font-medium text-[#06474a] mb-2">
                      الاسم <span className="text-[#8a1f1f]">*</span>
                    </label>
                    <Input
                      id="support-name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'support-name-error' : undefined}
                      className="border-[#eaeaea] focus:border-[#49c48c] focus:ring-[#49c48c]"
                    />
                    {errors.name && (
                      <p id="support-name-error" className="mt-2 text-sm text-[#8a1f1f]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="mb-5">
                    <label htmlFor="support-contact" className="block text-sm font-medium text-[#06474a] mb-2">
                      إيميلك أو رقم تليفونك <span className="text-[#8a1f1f]">*</span>
                    </label>
                    <Input
                      id="support-contact"
                      name="contact"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={errors.contact ? 'true' : 'false'}
                      aria-describedby={
                        errors.contact ? 'support-contact-error' : 'support-contact-hint'
                      }
                      className="border-[#eaeaea] focus:border-[#49c48c] focus:ring-[#49c48c]"
                    />
                    <p id="support-contact-hint" className="mt-2 text-xs text-[#717171]">
                      بنستخدمه للرد عليك بس، ومش بيتنشر على الموقع.
                    </p>
                    {errors.contact && (
                      <p id="support-contact-error" className="mt-1 text-sm text-[#8a1f1f]">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div className="mb-6">
                    <label htmlFor="support-message" className="block text-sm font-medium text-[#06474a] mb-2">
                      رسالتك <span className="text-[#8a1f1f]">*</span>
                    </label>
                    <textarea
                      id="support-message"
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      required
                      aria-required="true"
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby={errors.message ? 'support-message-error' : undefined}
                      className="w-full rounded-lg border border-[#eaeaea] px-3 py-2 text-sm focus:border-[#49c48c] focus:outline-none focus:ring-2 focus:ring-[#49c48c]/40"
                    />
                    {errors.message && (
                      <p id="support-message-error" className="mt-2 text-sm text-[#8a1f1f]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={!configured || status === 'sending'}
                    className="bg-[#49c48c] hover:bg-[#3db37d] text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4 ml-2" />
                    {status === 'sending' ? 'بيتبعت...' : 'ابعت الرسالة'}
                  </Button>
                  {!configured && (
                    <p className="mt-3 text-xs text-[#717171]">
                      زرار الإرسال مقفول لحد ما خدمة الاستقبال تتوصل.
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
