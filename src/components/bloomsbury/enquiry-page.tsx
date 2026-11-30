import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { enquirySchema } from "@/lib/enquiry-schema";
import { FutureLink } from "./homepage";
import { PageHero } from "./pages";
import contact from "@/assets/contact-hero.webp.asset.json";

export function EnquiryPage() {
  const [type, setType] = useState("individual");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const key = useRef<string | null>(null);
  const submit = useServerFn(submitEnquiry);
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    key.current ??= crypto.randomUUID();
    const parsed = enquirySchema.safeParse({
      ...values,
      enquiry_type: type,
      submission_key: key.current,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your enquiry.");
      return;
    }
    setPending(true);
    try {
      await submit({ data: parsed.data });
      setSent(true);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Your enquiry could not be sent. Please try again or email us.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <main>
      <PageHero
        title="Make an Enquiry"
        subtitle="Begin a private conversation"
        image={contact.url}
        alt="The warmly lit entrance to a private Bloomsbury townhouse"
      />
      <section className="enquiry-section cream-panel page-band">
        <div className="enquiry-form-column">
          <p className="prose enquiry-introduction">
            Tell us briefly what you need help with and whether there is a deadline. A few sentences
            are enough. Sensitive details can wait until we speak.
          </p>
          {sent ? (
            <div className="enquiry-confirmation" role="status">
              <Check className="line-icon" size={34} />
              <p>Thank you. We have received your enquiry and will get in touch if we can help.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="enquiry-form" aria-label="Your enquiry">
              <h2 className="section-title">Your enquiry</h2>
              <div className="form-grid">
                <div className="form-field">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" autoComplete="name" required maxLength={200} />
                </div>
                <div className="form-field">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={320}
                  />
                </div>
              </div>
              <div className="form-field">
                <Label htmlFor="phone">Phone number (optional)</Label>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={60} />
              </div>
              <fieldset className="form-field">
                <legend>Are you enquiring for yourself or on behalf of a business?</legend>
                <RadioGroup value={type} onValueChange={setType} className="enquiry-type">
                  <div>
                    <RadioGroupItem id="individual" value="individual" />
                    <Label htmlFor="individual">For myself</Label>
                  </div>
                  <div>
                    <RadioGroupItem id="business" value="business" />
                    <Label htmlFor="business">On behalf of a business</Label>
                  </div>
                </RadioGroup>
              </fieldset>
              {type === "business" && (
                <div className="form-grid">
                  <div className="form-field">
                    <Label htmlFor="business_name">Business name (for business enquiries)</Label>
                    <Input
                      id="business_name"
                      name="business_name"
                      autoComplete="organization"
                      required
                      maxLength={200}
                    />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="business_role">Your role (for business enquiries)</Label>
                    <Input
                      id="business_role"
                      name="business_role"
                      autoComplete="organization-title"
                      required
                      maxLength={200}
                    />
                  </div>
                </div>
              )}
              <div className="form-field">
                <Label htmlFor="message">What would you like help with?</Label>
                <Textarea id="message" name="message" required rows={6} maxLength={10000} />
              </div>
              <div className="form-field">
                <Label htmlFor="deadline">Is there a deadline? (optional)</Label>
                <Input id="deadline" name="deadline" maxLength={300} />
              </div>
              <div className="enquiry-honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <p className="prose privacy-copy">
                Bloomsbury Consultancy uses the information you provide to review and respond to
                your enquiry. Read our <FutureLink>Privacy Notice</FutureLink>.
              </p>
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <Button type="submit" variant="editorial" disabled={pending}>
                {pending ? <LoaderCircle className="animate-spin" /> : <ArrowRight size={14} />}Send
                enquiry
              </Button>
            </form>
          )}
        </div>
        <aside className="enquiry-next">
          <h2 className="section-title">What happens next</h2>
          <ol>
            <li>
              <h3>We review your enquiry.</h3>
              <p className="prose">
                If we can help, we get in touch to arrange a first conversation.
              </p>
            </li>
            <li>
              <h3>We talk through what you need.</h3>
              <p className="prose">
                We discuss your circumstances, what matters to you and when you need to act.
              </p>
            </li>
            <li>
              <h3>You decide whether to proceed.</h3>
              <p className="prose">
                We confirm the scope, responsibilities and fees in writing before work begins.
              </p>
            </li>
          </ol>
          <div className="prefer-email">
            <h2 className="section-title">Prefer to email?</h2>
            <p className="prose">
              Send a brief outline and any deadline to{" "}
              <a href="mailto:enquiries@bloomsburyconsultancy.com">
                enquiries@bloomsburyconsultancy.com
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
