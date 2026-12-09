export interface Service {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    slug: "love-problem",
    title: "Love Problem",
    subtitle: "Astrological Guidance for Love & Relationships",
    description:
      "Explore traditional astrology-based guidance for relationship concerns, emotional misunderstandings, compatibility, and communication challenges.",
    image: "https://i.pinimg.com/1200x/6f/90/f2/6f90f2d58480e4ad7ab92ef4793e182a.jpg",
    features: [
      "Love Relationship Guidance",
      "Relationship Compatibility",
      "Misunderstanding Guidance",
      "Breakup & Reconciliation Advice",
      "Family Relationship Concerns",
    ],
  },
  {
    id: 2,
    slug: "marriage-problems",
    title: "Marriage Problems",
    subtitle: "Traditional Astrology for Marriage Concerns",
    description:
      "Receive personalized astrological consultations regarding marriage compatibility, relationship harmony, and family concerns.",
    image: "https://i.pinimg.com/736x/81/da/17/81da17c44e397fe0e30d36ceea3ef620.jpg",
    features: [
      "Marriage Compatibility",
      "Husband & Wife Relationship Guidance",
      "Family Disputes",
      "Marriage Delay Consultation",
      "Relationship Harmony",
    ],
  },
  {
    id: 3,
    slug: "court-cases",
    title: "Court Cases",
    subtitle: "Astrological Consultation for Difficult Situations",
    description:
      "Explore traditional astrological perspectives when navigating stressful legal situations. For legal decisions, consult a qualified legal professional.",
    image: "https://i.pinimg.com/1200x/91/2c/d7/912cd70c6c933fc5f911381042bd9ad8.jpg",
    features: [
      "Personal Astrology Consultation",
      "Stress & Decision-Making Guidance",
      "Family Dispute Concerns",
      "Traditional Spiritual Practices",
      "Personalized Horoscope Review",
    ],
  },
  {
    id: 4,
    slug: "finance-problem",
    title: "Finance Problem",
    subtitle: "Astrological Insights for Financial Concerns",
    description:
      "Explore traditional astrology-based perspectives on financial challenges, career uncertainty, and business-related concerns.",
    image: "https://i.pinimg.com/1200x/ae/b8/68/aeb868f0f8b8550010fc3baca8b212a1.jpg",
    features: [
      "Financial Concern Consultation",
      "Business Astrology",
      "Career Guidance",
      "Traditional Prosperity Practices",
      "Horoscope Analysis",
    ],
  },
  {
    id: 5,
    slug: "future-predictions",
    title: "Future Predictions",
    subtitle: "Explore Your Horoscope & Life Path",
    description:
      "Discover traditional horoscope interpretations relating to relationships, career, family, and personal development.",
    image: "https://i.pinimg.com/1200x/91/2c/d7/912cd70c6c933fc5f911381042bd9ad8.jpg",
    features: [
      "Personal Horoscope Reading",
      "Career Astrology",
      "Marriage Predictions",
      "Birth Chart Analysis",
      "Life Path Consultation",
    ],
  },
];