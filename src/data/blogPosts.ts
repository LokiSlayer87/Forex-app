import visaGuideImg from "@/assets/blog/visa-guide.jpg";
import studentHousingImg from "@/assets/blog/student-housing.jpg";
import bankingFranceImg from "@/assets/blog/banking-france.jpg";
import healthcareFranceImg from "@/assets/blog/healthcare-france.jpg";
import partTimeJobsImg from "@/assets/blog/part-time-jobs.jpg";
import frenchLanguageImg from "@/assets/blog/french-language.jpg";

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
}

export const blogCategories = [
  "All",
  "Visa & Legal",
  "Housing",
  "Finance",
  "Healthcare",
  "Employment",
  "Language",
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Complete Guide to Student Visa Application in France",
    excerpt: "Everything you need to know about applying for a student visa, required documents, and timeline.",
    category: "Visa & Legal",
    readTime: "8 min read",
    date: "Dec 15, 2024",
    author: "Marie Dubois",
    image: visaGuideImg,
  },
  {
    id: 2,
    title: "Finding Affordable Student Housing in Paris",
    excerpt: "Tips for finding budget-friendly accommodation, from university dorms to shared apartments.",
    category: "Housing",
    readTime: "6 min read",
    date: "Dec 12, 2024",
    author: "Thomas Martin",
    image: studentHousingImg,
  },
  {
    id: 3,
    title: "Banking in France: A Student's Guide",
    excerpt: "How to open a bank account, understand French banking, and manage your finances as a student.",
    category: "Finance",
    readTime: "5 min read",
    date: "Dec 10, 2024",
    author: "Sophie Leroy",
    image: bankingFranceImg,
  },
  {
    id: 4,
    title: "Understanding French Healthcare System for Students",
    excerpt: "Navigate the French healthcare system, student insurance, and finding doctors near you.",
    category: "Healthcare",
    readTime: "7 min read",
    date: "Dec 8, 2024",
    author: "Dr. Jean Pierre",
    image: healthcareFranceImg,
  },
  {
    id: 5,
    title: "Part-time Jobs for International Students in France",
    excerpt: "Legal requirements, best job opportunities, and how to balance work with studies.",
    category: "Employment",
    readTime: "6 min read",
    date: "Dec 5, 2024",
    author: "Claire Moreau",
    image: partTimeJobsImg,
  },
  {
    id: 6,
    title: "French Language Learning Tips for Students",
    excerpt: "Effective strategies to improve your French, free resources, and language exchange programs.",
    category: "Language",
    readTime: "5 min read",
    date: "Dec 3, 2024",
    author: "Pierre Dubois",
    image: frenchLanguageImg,
  },
];
