import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import PageShell from "@/components/layout/PageShell";

const sections = [
  { title: "What ForEX stores", items: [
    "Your name, email address and password. The password is handled by Firebase Authentication and nobody can read it.",
    "If you sign in with Google, Google shares your name, email address and profile picture link with ForEX. It never shares your Google password.",
    "What you add yourself: phone number, photo, payments, notes, receipts, rate alerts, saved articles and saved bank comparisons.",
    "Messages you send through the Help Center.",
  ] },
  { title: "Where it is kept", items: [
    "In Google Firebase, the database service ForEX runs on.",
    "The latest exchange rates are also saved in your browser so they work offline. They contain nothing about you.",
  ] },
  { title: "Who can see it", items: [
    "Other users can't see your data. The database checks this on every request.",
    "The people who run ForEX can access the database, for example to answer your messages.",
    "ForEX shows no ads and doesn't sell your data.",
  ] },
  { title: "Other services", items: [
    "Exchange rates come from the public Frankfurter service. Your browser contacts it directly, so it sees your IP address but not your account.",
  ] },
  { title: "Your choices", items: [
    "Download a copy of your data at any time from the Security page.",
    "Delete your account from your Profile. This removes your data from the database straight away.",
  ] },
];

const Privacy = () => (
  <PageShell narrow title="Privacy" description="What ForEX stores about you, in plain words.">
    <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
      <CardContent className="p-5 sm:p-8 space-y-7">
        {sections.map(({ title, items }) => (
          <section key={title} className="space-y-2">
            <h2 className="text-lg font-semibold">{title}</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-foreground/80 marker:text-primary">{items.map((item) => <li key={item} className="leading-relaxed">{item}</li>)}</ul>
          </section>
        ))}
        <p className="text-sm text-muted-foreground">Questions? <Link to="/help#contact" className="text-primary font-medium hover:underline">Contact us</Link>.</p>
      </CardContent>
    </Card>
  </PageShell>
);

export default Privacy;
