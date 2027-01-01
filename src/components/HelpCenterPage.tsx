import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, MessageCircle, Search } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import PageShell from "@/components/layout/PageShell";
import { useAuth } from "@/hooks/useAuth";
import { errorMessage } from "@/lib/errors";
import { sendMessage } from "@/lib/userStore";

const CARD = "bg-card/80 backdrop-blur-sm shadow-lg border-0";
const categories = ["All", "Payments", "Rates", "Account"];

const faqs = [
  { category: "Payments", question: "How do I add a tuition payment?", answer: "Open Payments and choose Add New Payment. Pick One-time for a single payment, or Instalments to split a total. ForEX works out every amount and due date before you save." },
  { category: "Payments", question: "Can I change or delete a payment?", answer: "Yes. Open the menu with three dots next to the payment. If it belongs to an instalment plan, you can delete just that one or the whole plan." },
  { category: "Payments", question: "Does ForEX pay my university for me?", answer: "No. ForEX keeps track of what you owe and when. You make the payment through your bank or university, then mark it as paid here." },
  { category: "Payments", question: "How do reminders work?", answer: "Due payments appear under the bell when you open ForEX. To be reminded when the app is closed, choose Add to my calendar on the Payments page and open the file on your phone or computer." },
  { category: "Payments", question: "What kind of receipts can I save?", answer: "Photos and PDFs. Photos are made smaller automatically. PDFs can be up to about 650 KB." },
  { category: "Rates", question: "How often do exchange rates change?", answer: "Once per working day. They are the European Central Bank's reference rates, published around 16:00 Paris time. There are no new rates at weekends or on bank holidays." },
  { category: "Rates", question: "Why does my bank give me a different rate?", answer: "Banks and transfer services add a margin to the reference rate, a fee, or both. Compare the final amount that arrives." },
  { category: "Rates", question: "How do rate alerts work?", answer: "On the Rates page, choose a currency and a target. When the rate gets there, the alert shows under the bell the next time you open ForEX." },
  { category: "Rates", question: "How reliable are the forecasts?", answer: "They are estimates based on recent trends, and exchange rates are hard to predict. Look at the likely range rather than the single number, and don't rely on it for big decisions." },
  { category: "Account", question: "Can I sign in with Google?", answer: "Yes. Choose Continue with Google on the sign-in or sign-up page. If you already have a ForEX account with the same Gmail address, you get that same account." },
  { category: "Account", question: "I forgot my password. What now?", answer: "On the sign-in page, choose Forgot your password? and we'll email you a reset link. Check your spam folder if it doesn't arrive. If you sign in with Google, you have no ForEX password: choose Continue with Google instead." },
  { category: "Account", question: "How do I change my details?", answer: "Open Profile to change your name, email, phone number or photo. Your password is on the Security and Privacy page. If you sign in with Google, your email and password are managed by Google." },
  { category: "Account", question: "How do I download or delete my data?", answer: "Choose Download My Data on the Security and Privacy page. To remove everything for good, delete your account from Profile." },
];

const ContactForm = ({ initialSubject }: { initialSubject: string }) => {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name ?? "", email: user?.email ?? "", subject: initialSubject, message: "" });
  const [busy, setBusy] = useState(false);

  if (!user) {
    return (
      <p className="text-sm text-muted-foreground">
        <Link to="/login" state={{ from: "/help" }} className="text-primary font-medium hover:underline">Sign in</Link> to send us a message.
      </p>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await sendMessage(user.id, form);
      setForm({ ...form, subject: "", message: "" });
      toast.success("Message sent", { description: "We'll reply by email." });
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const field = (key: "name" | "email" | "subject", label: string, type: string, maxLength: number) => (
    <div className="space-y-1.5">
      <Label htmlFor={`contact-${key}`}>{label}</Label>
      <Input id={`contact-${key}`} type={type} maxLength={maxLength} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">{field("name", "Name", "text", 120)}{field("email", "Email", "email", 200)}</div>
      {field("subject", "Subject", "text", 200)}
      <div className="space-y-1.5">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea id="contact-message" rows={5} maxLength={4000} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Send Message"}</Button>
    </form>
  );
};

const HelpCenterPage = () => {
  const { user } = useAuth();
  const { hash } = useLocation();
  const contact = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [subject, setSubject] = useState("");
  const query = searchTerm.trim().toLowerCase();

  const visible = faqs.filter((faq) => (category === "All" || faq.category === category) && `${faq.question} ${faq.answer}`.toLowerCase().includes(query));

  const openContact = (nextSubject: string) => {
    setSubject(nextSubject);
    contact.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (hash === "#contact") contact.current?.scrollIntoView();
  }, [hash]);

  return (
    <PageShell narrow title="Help Center" description="Find answers to your questions, or send us a message.">
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { label: "Contact Support", detail: "Ask us anything", Icon: MessageCircle, color: "text-primary bg-primary/10", subject: "" },
          { label: "Report an Issue", detail: "Tell us what went wrong", Icon: AlertTriangle, color: "text-orange-600 bg-orange-100", subject: "Problem: " },
        ].map(({ label, detail, Icon, color, subject: next }) => (
          <button key={label} type="button" onClick={() => openContact(next)} className="flex items-center gap-4 rounded-lg bg-card/80 shadow-sm hover:shadow-md transition-shadow p-4 text-left">
            <span className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}><Icon className="h-5 w-5" /></span>
            <span><span className="block font-semibold">{label}</span><span className="text-sm text-muted-foreground">{detail}</span></span>
          </button>
        ))}
      </div>

      <Card className={CARD}>
        <CardHeader className="space-y-4">
          <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input type="search" aria-label="Search help" placeholder="Search help articles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((name) => (
              <Button key={name} size="sm" variant={category === name ? "default" : "outline"} aria-pressed={category === name} className="rounded-full" onClick={() => setCategory(name)}>{name}</Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          {visible.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No answers found. Try other words, or send us a message below.</p>
          ) : (
            <Accordion type="multiple">
              {visible.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </CardContent>
      </Card>

      <Card ref={contact} id="contact" className={`${CARD} scroll-mt-20`}>
        <CardHeader><CardTitle className="text-lg">Contact Support</CardTitle></CardHeader>
        <CardContent><ContactForm key={`${user?.id}-${subject}`} initialSubject={subject} /></CardContent>
      </Card>
    </PageShell>
  );
};

export default HelpCenterPage;
