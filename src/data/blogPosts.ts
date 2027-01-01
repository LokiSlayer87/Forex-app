import visaGuideImg from "@/assets/blog/visa-guide.jpg";
import studentHousingImg from "@/assets/blog/student-housing.jpg";
import bankingFranceImg from "@/assets/blog/banking-france.jpg";
import healthcareFranceImg from "@/assets/blog/healthcare-france.jpg";
import partTimeJobsImg from "@/assets/blog/part-time-jobs.jpg";
import frenchLanguageImg from "@/assets/blog/french-language.jpg";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  updated: string;
  image: string;
  sections: BlogSection[];
  /** Official pages, where rules and amounts can be checked. */
  links: { label: string; url: string }[];
}

export const blogCategories = ["All", "Visa & Legal", "Housing", "Finance", "Healthcare", "Employment", "Language"];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Complete Guide to Student Visa Application in France",
    excerpt: "How the long-stay student visa works, what to prepare, and the step many students miss after arriving.",
    category: "Visa & Legal",
    readTime: "2 min read",
    updated: "January 2027",
    image: visaGuideImg,
    sections: [
      {
        heading: "Who needs a visa",
        paragraphs: [
          "Students from the EU, EEA and Switzerland don't need a visa to study in France. Most other students staying longer than three months need a long-stay visa. The usual one is the VLS-TS, which also works as your residence permit for 4 to 12 months.",
        ],
      },
      {
        heading: "Before you apply",
        paragraphs: [
          "Start as soon as you have an offer, because appointments fill up before September. In many countries you first go through Campus France and its online \"Études en France\" platform, then apply for the visa itself.",
        ],
        bullets: [
          "A passport that stays valid beyond your planned stay",
          "Your letter of acceptance or enrolment",
          "Proof that you can support yourself, such as bank statements, a scholarship or a sponsor letter",
          "Proof of where you'll live at first",
          "Recent ID photos in the required format",
        ],
      },
      {
        heading: "Apply step by step",
        paragraphs: [
          "Requirements differ by country, so follow the checklist the official site gives you rather than one from a friend.",
        ],
        bullets: [
          "Use the visa wizard on France-Visas to confirm which visa you need",
          "Complete your Campus France file if your country requires it",
          "Fill in the application on France-Visas and print the receipt",
          "Book your appointment at the visa centre or consulate",
          "Bring originals and copies of every document",
        ],
      },
      {
        heading: "Validate your visa after you arrive",
        paragraphs: [
          "This is the step people forget. You must validate a VLS-TS online within three months of arriving in France, and pay a tax when you do. Until you validate it, your stay isn't fully in order and you can have trouble re-entering France.",
          "The amount changed in 2026, so check the current figure on the official site before paying. Only use the government website: other sites charge for the same form.",
        ],
      },
      {
        heading: "Staying longer",
        paragraphs: [
          "If your studies continue, apply online to renew before your visa expires. Aim for two to four months ahead, and keep proof that you attended and passed your courses.",
        ],
      },
    ],
    links: [
      { label: "France-Visas", url: "https://france-visas.gouv.fr" },
      { label: "Campus France", url: "https://www.campusfrance.org" },
      { label: "Student residence rules on Service Public", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231" },
      { label: "Validate your visa online", url: "https://administration-etrangers-en-france.interieur.gouv.fr" },
    ],
  },
  {
    id: 2,
    title: "Finding Affordable Student Housing in Paris",
    excerpt: "Where to look, how to get a guarantor for free, and what changed for housing aid in July 2026.",
    category: "Housing",
    readTime: "2 min read",
    updated: "January 2027",
    image: studentHousingImg,
    sections: [
      {
        heading: "Start with Crous",
        paragraphs: [
          "Crous residences are the cheapest option. Places go first to scholarship students and exchange partners, but rooms that are left open up to others later, so keep checking. Ask your university's international office too: many have rooms set aside for international students.",
        ],
      },
      {
        heading: "Other places to look",
        paragraphs: [
          "Paris is expensive, so widen the search to towns on an RER or metro line.",
        ],
        bullets: [
          "Private student residences: easy to book from abroad, but dearer",
          "Flat shares (colocation), often the best value",
          "A room with a host family or an older person, sometimes at reduced rent",
          "Cité internationale universitaire de Paris, for students in higher years",
          "Short stays for your first weeks while you visit places",
        ],
      },
      {
        heading: "The guarantor problem",
        paragraphs: [
          "Most landlords want a guarantor who lives in France. Visale solves this for many students: it's a free state-backed guarantee, open to tenants under 30 who meet its conditions, including students with a valid visa or residence permit. There is a rent limit. Get your Visale certificate before you sign the lease, not after.",
        ],
      },
      {
        heading: "Housing aid has changed",
        paragraphs: [
          "Since 1 July 2026, students from outside the EU, EEA and Switzerland can only receive APL housing aid if they hold a scholarship based on social criteria. Older guides that promise APL to every student are out of date.",
          "If you're from the EU, EEA or Switzerland, or hold one of these scholarships, use the CAF simulator to see what you could get. If not, plan your budget without it.",
        ],
      },
      {
        heading: "Avoid scams",
        paragraphs: [
          "If a deal looks far below the market price, it probably isn't real.",
        ],
        bullets: [
          "Never send money before you've visited or a trusted person has",
          "Be wary of landlords who are always abroad",
          "Refuse payment by cash coupon or money transfer service",
          "Insist on a written lease and a check-in inventory",
          "Get home insurance: tenants are required to have it",
        ],
      },
    ],
    links: [
      { label: "Crous housing", url: "https://trouverunlogement.lescrous.fr" },
      { label: "Visale", url: "https://www.visale.fr" },
      { label: "APL change on Service Public", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18981" },
      { label: "CAF", url: "https://www.caf.fr" },
    ],
  },
  {
    id: 3,
    title: "Banking in France: A Student's Guide",
    excerpt: "Open an account, understand the words on your statement, and lose less on transfers from home.",
    category: "Finance",
    readTime: "2 min read",
    updated: "January 2027",
    image: bankingFranceImg,
    sections: [
      {
        heading: "Do you need a French account?",
        paragraphs: [
          "A French IBAN makes life easier. Your employer, health insurance refunds and phone contract all ask for a RIB, the document with your account details. Any IBAN from the euro area should be accepted by law, but some services still make it difficult.",
        ],
      },
      {
        heading: "Online bank or branch?",
        paragraphs: [
          "Online banks usually open accounts faster and offer support in English. Branch banks can take cash, give you an adviser and help with a student loan or home insurance. Many students use one of each. Our bank comparison page puts them side by side.",
        ],
      },
      {
        heading: "What to bring",
        paragraphs: [
          "Lists vary by bank, but these cover most cases.",
        ],
        bullets: [
          "Passport and visa or residence permit",
          "Student card or certificate of enrolment",
          "Proof of address, or a letter from your host with a copy of their ID",
          "A phone number that works in France",
        ],
      },
      {
        heading: "If a bank refuses you",
        paragraphs: [
          "Everyone living in France without an account has a right to one, whatever their nationality. Ask the bank for a refusal letter; no answer within 15 days also counts as a refusal. Send the file to the Banque de France, which names a bank that must open an account for you with free basic services.",
        ],
      },
      {
        heading: "Words worth knowing",
        paragraphs: [
          "You'll meet these on your first statement.",
        ],
        bullets: [
          "Virement: bank transfer",
          "Prélèvement: direct debit, where a company collects the money",
          "Découvert: overdraft, which costs money",
          "Carte à débit différé: card purchases leave your account once a month",
          "Frais de tenue de compte: account maintenance fee",
        ],
      },
      {
        heading: "Sending money from home",
        paragraphs: [
          "Look at the final amount that arrives, not the advertised fee. Many services hide their margin in the exchange rate. Compare it with the reference rate on our rates page, and set an alert so you can send when the rate suits you.",
        ],
      },
    ],
    links: [
      { label: "Right to a bank account, Banque de France", url: "https://www.banque-france.fr/fr/a-votre-service/particuliers/droit-au-compte-bancaire" },
      { label: "Bank refusals on Service Public", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2417" },
    ],
  },
  {
    id: 4,
    title: "Understanding French Healthcare System for Students",
    excerpt: "Register for free health cover, choose a doctor, and know which number to call.",
    category: "Healthcare",
    readTime: "2 min read",
    updated: "January 2027",
    image: healthcareFranceImg,
    sections: [
      {
        heading: "You're covered, once you register",
        paragraphs: [
          "Students from outside the EU join French social security for free. Register on the dedicated site as soon as you have arrived and enrolled. EU, EEA and Swiss students normally use the European Health Insurance Card from home instead.",
        ],
        bullets: [
          "Passport and visa",
          "Certificate of enrolment for this year",
          "Birth certificate, translated if needed",
          "Your French bank details (RIB) for refunds",
        ],
      },
      {
        heading: "How refunds work",
        paragraphs: [
          "You get a temporary number first, then a permanent one. With the permanent number you can order a Carte Vitale, the green card that makes refunds automatic. Until then, ask the doctor for a paper form called a feuille de soins and send it to your health insurance office.",
        ],
      },
      {
        heading: "What a mutuelle does",
        paragraphs: [
          "Social security pays part of the cost. A mutuelle is optional extra insurance that covers some or all of the rest, which matters most for glasses, dental work and hospital stays. If your income is low, check whether you qualify for the Complémentaire santé solidaire before you buy one.",
        ],
      },
      {
        heading: "Choose a regular doctor",
        paragraphs: [
          "Tell your health insurance who your médecin traitant is. Without one, you're refunded less. Most people book on Doctolib, where you can filter by language. Your university health service also offers appointments, often free, including mental health support.",
        ],
      },
      {
        heading: "In an emergency",
        paragraphs: [
          "Save these numbers now.",
        ],
        bullets: [
          "15: medical emergency (SAMU)",
          "112: European emergency number, works from any phone",
          "114: emergency by text, for people who are deaf or can't speak",
          "17: police",
          "18: fire brigade",
        ],
      },
      {
        heading: "Pay the CVEC",
        paragraphs: [
          "Most students must pay the CVEC before enrolling. It is €105 for 2026–2027 and helps fund campus health and student life. Scholarship students are exempt but still need to download the certificate.",
        ],
      },
    ],
    links: [
      { label: "Register as an international student", url: "https://etudiant-etranger.ameli.fr" },
      { label: "Health cover for international students", url: "https://www.etudiant.gouv.fr/fr/la-couverture-sante-pour-les-etudiants-internationaux-217" },
      { label: "CVEC", url: "https://cvec.etudiant.gouv.fr" },
    ],
  },
  {
    id: 5,
    title: "Part-time Jobs for International Students in France",
    excerpt: "How many hours you can work, where to look, and what your payslip should show.",
    category: "Employment",
    readTime: "2 min read",
    updated: "January 2027",
    image: partTimeJobsImg,
    sections: [
      {
        heading: "How much you can work",
        paragraphs: [
          "With a student visa or residence permit, you can work up to 964 hours a year without a separate work permit. That is 60% of full-time. The limit is counted over the year, so you can work more in the summer and less during exams.",
          "Internships that are a required part of your course don't count towards it. EU, EEA and Swiss students have no limit. Algerian students follow separate rules, so check with your prefecture before you start.",
        ],
      },
      {
        heading: "What you'll earn",
        paragraphs: [
          "Nobody can legally pay you less than the minimum wage, the SMIC, apart from a few exceptions for under-18s. It goes up at least once a year, so check the current figure. Your contract shows gross pay (brut); what reaches your account (net) is lower.",
        ],
      },
      {
        heading: "Where to look",
        paragraphs: [
          "Ask your university first. Campus jobs fit around classes and your employer already understands your visa.",
        ],
        bullets: [
          "Libraries, reception and tutoring jobs at your university",
          "Jobaviz, the Crous job site",
          "Babysitting and language lessons, where English is an advantage",
          "Restaurants, shops and events",
          "Your university's career centre",
        ],
      },
      {
        heading: "Before you start",
        paragraphs: [
          "Undeclared work leaves you without insurance or pay protection, and can put your residence permit at risk.",
        ],
        bullets: [
          "Get a written contract",
          "Check your employer declares you: ask for the DPAE confirmation",
          "Keep every payslip, you'll need them for years",
          "Count your hours against the 964 limit",
        ],
      },
      {
        heading: "Keep your studies first",
        paragraphs: [
          "Renewing your residence permit depends on real progress in your studies. Many students find that about 10 to 15 hours a week during term is as much as they can manage. Ask your university about working-student status, which can give you flexible attendance.",
        ],
      },
    ],
    links: [
      { label: "Working as a non-EU student", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2713?lang=en" },
      { label: "Jobaviz", url: "https://www.jobaviz.fr" },
      { label: "Student portal", url: "https://www.etudiant.gouv.fr" },
    ],
  },
  {
    id: 6,
    title: "French Language Learning Tips for Students",
    excerpt: "Small daily habits, free resources, and ways to practise with real people.",
    category: "Language",
    readTime: "2 min read",
    updated: "January 2027",
    image: frenchLanguageImg,
    sections: [
      {
        heading: "Learn what you'll use this week",
        paragraphs: [
          "Start with the situations in front of you: the bakery, the pharmacy, the bank, the front desk at your residence. Ten phrases you actually say stick better than a hundred from a list.",
        ],
      },
      {
        heading: "Build a 20-minute routine",
        paragraphs: [
          "Short and daily beats long and weekly.",
        ],
        bullets: [
          "5 minutes: review yesterday's words with flashcards",
          "10 minutes: listen to something made for learners",
          "5 minutes: write three sentences about your day",
        ],
      },
      {
        heading: "Free resources",
        paragraphs: [
          "You don't need to pay to get started.",
        ],
        bullets: [
          "RFI's Journal en français facile: a daily news programme in simpler French, with the text",
          "TV5MONDE: video exercises sorted by level, from A1 to B2",
          "Your city library: free books, films and often conversation groups",
          "Our financial glossary: banking words in French, English and Chinese",
        ],
      },
      {
        heading: "Practise with people",
        paragraphs: [
          "Most universities teach French to international students, often free or at a low price. Ask about \"FLE\" classes before term starts because places go quickly.",
          "Look for a tandem too: you help someone with your language for half an hour, they help you with French for the other half. Sports clubs and student associations work just as well.",
        ],
      },
      {
        heading: "When people answer in English",
        paragraphs: [
          "It happens to everyone, and it's usually meant kindly. Say \"Je préfère continuer en français, je m'entraîne\" (I'd rather carry on in French, I'm practising). Most people are happy to slow down.",
        ],
      },
      {
        heading: "Prove your level",
        paragraphs: [
          "Some degrees, and some residence and job applications, ask for a certificate. DELF and DALF diplomas don't expire. The TCF is faster to take but its results are only valid for two years. Check which one is accepted before you book.",
        ],
      },
    ],
    links: [
      { label: "RFI Français facile", url: "https://francaisfacile.rfi.fr" },
      { label: "TV5MONDE Apprendre", url: "https://apprendre.tv5monde.com" },
      { label: "DELF and DALF", url: "https://www.france-education-international.fr" },
    ],
  },
];
