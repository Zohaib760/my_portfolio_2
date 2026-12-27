import { useState, type FormEvent } from 'react';
import { CONTACT_CONTENT } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { SurfaceCard } from '../ui/Card';
import { Icon } from '../ui/Icon';
import { InputField } from '../ui/InputField';
import { SectionHeading } from '../ui/Typography';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!draft.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!draft.email.trim() || !EMAIL_PATTERN.test(draft.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!draft.message.trim()) {
      nextErrors.message = 'Please enter a brief message before sending.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusBanner({
        type: 'error',
        message: 'Please enter your name, a valid email address, and a message.',
      });
      return;
    }

    const senderName = values.name.trim();
    setStatusBanner({
      type: 'success',
      message: `Thanks, ${senderName}! Your message has been received.`,
    });
    setValues({ name: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-lg py-section-mobile md:py-section"
    >
      <div className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading eyebrow={CONTACT_CONTENT.eyebrow} title={CONTACT_CONTENT.heading} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <SurfaceCard as="div" className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">
                {CONTACT_CONTENT.cardTitle}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {CONTACT_CONTENT.cardDescription}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {CONTACT_CONTENT.channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  className="flex items-center gap-3 p-3 rounded bg-surface-highlight border border-divider hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change min-h-[44px]"
                >
                  <Icon name={channel.icon} className="text-[20px] text-primary" />
                  <span className="font-label text-label-lg text-on-surface">{channel.label}</span>
                </a>
              ))}
            </div>
          </SurfaceCard>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-card-pad rounded-md bg-surface shadow-neu-raised flex flex-col gap-gutter-md md:gap-gutter-lg"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
              <InputField
                id="contact-name"
                label="Name"
                type="text"
                required
                placeholder="Your name"
                value={values.name}
                error={errors.name}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />

              <InputField
                id="contact-email"
                label="Email"
                type="email"
                inputMode="email"
                leadingIcon="mail"
                required
                placeholder="you@example.com"
                value={values.email}
                error={errors.email}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
            </div>

            <InputField
              id="contact-message"
              label="Message"
              multiline
              rows={4}
              required
              placeholder="Tell me about your project or role..."
              value={values.message}
              error={errors.message}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, message: e.target.value }));
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
            />

            {statusBanner && (
              <div
                role="status"
                aria-live="polite"
                className={`p-3 rounded text-label-lg font-label ${
                  statusBanner.type === 'error'
                    ? 'bg-error text-on-error'
                    : 'bg-success text-on-primary'
                }`}
              >
                {statusBanner.message}
              </div>
            )}

            <div>
              <Button
                type="submit"
                variant="primary"
                icon="send"
                iconPosition="trailing"
                className="w-full sm:w-auto px-7"
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
