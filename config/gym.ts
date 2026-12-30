/** Central configuration for Fitness Factory — Sangvi, Pune.
 *
 * Business name, address, phone, WhatsApp and Facebook are from the verified
 * Overture Maps listing. All other details (hours, prices, facilities, services,
 * testimonials and photography) are complete illustrative placeholder content
 * for this website demo, not verified claims about the gym.
 * Replace with confirmed gym details before publishing.
 */

export interface GymBusiness {
  name: string;
  tagline: string;
  description: string;
}

export interface GymContact {
  phone: string;
  whatsapp: string;
  email?: string;
}

export interface GymLocation {
  address: string;
  locality: string;
  city: string;
  fullAddress: string;
  googleMapsUrl: string;
}

export interface GymSocial {
  facebook?: string;
  instagram?: string;
}

export interface OperatingHour {
  day: string;
  open: string;
  close: string;
  closed: boolean;
  focus: string;
  note: string;
  photo: string;
  photoAlt: string;
  photoWidth: number;
  photoHeight: number;
}

export interface GymOperatingHours {
  weekly: OperatingHour[];
  weeklyClosedDays: string[];
  holidayInfo?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  priceLabel: string;
  description: string;
  benefits: string[];
  featured?: boolean;
}

export interface TrainingService {
  id: string;
  name: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface GymFacility {
  id: string;
  name: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface GymFAQ {
  id: string;
  question: string;
  answer: string;
}

export interface GymTestimonial {
  id: string;
  name: string;
  role?: string;
  quote: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface GymSEO {
  title: string;
  description: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
  openGraphImage?: string;
  twitterCard: "summary_large_image";
}

export interface GymConfig {
  business: GymBusiness;
  contact: GymContact;
  location: GymLocation;
  social: GymSocial;
  operatingHours: GymOperatingHours;
  membershipPlans: MembershipPlan[];
  trainingServices: TrainingService[];
  facilities: GymFacility[];
  faqs: GymFAQ[];
  testimonials: GymTestimonial[];
  gallery: GalleryImage[];
  seo: GymSEO;
}

const GYM_PHOTO_DUMBBELLS =
  "https://images.unsplash.com/photo-1733517301178-312a6f694f2d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZHVtYmJlbGxzJTIwZ3ltfGVufDF8Mnx8fDE3OTEyMzIyMjR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1400&q=70";
const GYM_PHOTO_DEADLIFT =
  "https://images.unsplash.com/photo-1706029831405-619b27e3260c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGVhZGxpZnQlMjBiYXJiZWxsfGVufDF8MHx8fDE3OTEyNzM3NDZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=70";
const GYM_PHOTO_TREADMILL =
  "https://images.unsplash.com/photo-1638183395699-2c0db5b6afbb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dHJlYWRtaWxsJTIwcnVubmluZyUyMHRlc3QlMjBsYWJ8ZW58MXwwfHx8MTc5MTIzMjE4NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=70";
const GYM_PHOTO_RUNNER =
  "https://images.unsplash.com/photo-1759674861540-afed9f86f94a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cnVubmVyJTIwbW90aW9uJTIwYmx1cnxlbnwxfDF8fHwxNzkxMjMyMTU5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=70";
const GYM_PHOTO_TREADMILL_WALK =
  "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?auto=format&fit=crop&w=420&q=60";
const GYM_PHOTO_RUNNER_MOTION =
  "https://images.unsplash.com/photo-1744706908605-ac30eb45f98c?auto=format&fit=crop&w=420&q=60";
const GYM_PHOTO_CYCLIST =
  "https://images.unsplash.com/photo-1744706908540-c7450689a30a?auto=format&fit=crop&w=420&q=60";

export const gymConfig: GymConfig = {
  business: {
    name: "Fitness Factory",
    tagline: "Gym and Fitness Centre in Sangvi, Pune",
    description:
      "Fitness Factory is a gym and fitness centre in Sangvi, Pune. We provide training facilities, equipment, and membership plans for people who want to work out close to home.",
  },
  contact: {
    phone: "+91 73850 128199",
    whatsapp: "9173850128199",
  },
  location: {
    address: "Moraya Park, Navale Heights, 4th floor",
    locality: "Gangarde Nagar Lane No. 1, 60 feet road",
    city: "Sangvi, Pune",
    fullAddress:
      "Moraya Park, Navale Heights, 4th floor, 60 feet road, Gangarde Nagar Lane No. 1, Sangvi, Pune",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Moraya+Park+Navale+Heights+4th+floor+60+feet+road+Gangarde+Nagar+Lane+No.+1+Sangvi+Pune",
  },
  social: {
    facebook: "https://www.facebook.com/529976414017247",
  },
  operatingHours: {
    weekly: [
      {
        day: "Monday", open: "06:00", close: "22:00", closed: false,
        focus: "Full gym floor access",
        note: "Start the week with strength machines, free weights and cardio equipment.",
        photo: GYM_PHOTO_DUMBBELLS, photoAlt: "Dumbbells and free weights in a gym", photoWidth: 600, photoHeight: 400,
      },
      {
        day: "Tuesday", open: "06:00", close: "22:00", closed: false,
        focus: "Strength & conditioning",
        note: "Train on the strength floor or build endurance on the cardio machines.",
        photo: GYM_PHOTO_DEADLIFT, photoAlt: "Athlete setting up a barbell deadlift", photoWidth: 600, photoHeight: 400,
      },
      {
        day: "Wednesday", open: "06:00", close: "22:00", closed: false,
        focus: "Cardio & endurance",
        note: "Treadmills, exercise bikes and conditioning space open from early morning.",
        photo: GYM_PHOTO_TREADMILL, photoAlt: "Athlete running on a treadmill", photoWidth: 600, photoHeight: 400,
      },
      {
        day: "Thursday", open: "06:00", close: "22:00", closed: false,
        focus: "Functional training",
        note: "Open floor space for mobility, bodyweight and core work.",
        photo: GYM_PHOTO_RUNNER, photoAlt: "Runner in motion against a blurred background", photoWidth: 600, photoHeight: 400,
      },
      {
        day: "Friday", open: "06:00", close: "22:00", closed: false,
        focus: "Full gym floor access",
        note: "Finish the working week with a full session before heading home.",
        photo: GYM_PHOTO_TREADMILL_WALK, photoAlt: "Athlete walking on a treadmill", photoWidth: 600, photoHeight: 400,
      },
      {
        day: "Saturday", open: "06:00", close: "20:00", closed: false,
        focus: "Weekend training",
        note: "Longer morning and evening sessions, closing at 20:00.",
        photo: GYM_PHOTO_RUNNER_MOTION, photoAlt: "Runner moving along a street", photoWidth: 600, photoHeight: 400,
      },
      {
        day: "Sunday", open: "08:00", close: "14:00", closed: false,
        focus: "Sunday morning session",
        note: "A shorter Sunday window — open 08:00 to 14:00.",
        photo: GYM_PHOTO_CYCLIST, photoAlt: "Cyclist moving at speed", photoWidth: 600, photoHeight: 400,
      },
    ],
    weeklyClosedDays: [],
    holidayInfo: "Holiday hours may vary — call ahead before visiting on a public holiday.",
  },
  membershipPlans: [
    {
      id: "monthly",
      name: "Monthly Membership",
      duration: "1 month",
      price: "₹999",
      priceLabel: "₹999",
      description: "Flexible monthly access, ideal for trying out the gym.",
      benefits: [
        "Full gym floor access",
        "Cardio and strength equipment",
        "Locker and shower access",
      ],
      featured: false,
    },
    {
      id: "quarterly",
      name: "Quarterly Membership",
      duration: "3 months",
      price: "₹2,699",
      priceLabel: "₹2,699",
      description: "Three months of uninterrupted training at a lower monthly rate.",
      benefits: [
        "Everything in Monthly",
        "Fitness orientation session",
        "Monthly progress check-in",
      ],
      featured: false,
    },
    {
      id: "halfyearly",
      name: "Half-Yearly Membership",
      duration: "6 months",
      price: "₹4,999",
      priceLabel: "₹4,999",
      description: "Six months for members building a consistent routine.",
      benefits: [
        "Everything in Quarterly",
        "Quarterly goal review",
        "Two guest passes for friends",
      ],
      featured: true,
    },
    {
      id: "annual",
      name: "Annual Membership",
      duration: "12 months",
      price: "₹8,499",
      priceLabel: "₹8,499",
      description: "Full-year membership with the best value per month.",
      benefits: [
        "Everything in Half-Yearly",
        "Priority group session booking",
        "Annual membership review",
      ],
      featured: false,
    },
  ],
  trainingServices: [
    {
      id: "general-gym",
      name: "General Gym Training",
      description: "Access to gym equipment and facilities for independent workouts.",
      features: ["Cardio zone", "Strength machines", "Free weights"],
      image: GYM_PHOTO_DUMBBELLS,
      imageAlt: "Dumbbells and free weights in a gym",
    },
    {
      id: "strength-training",
      name: "Strength Training",
      description: "Strength-focused training using free weights and resistance machines.",
      features: ["Free weights", "Resistance machines", "Progressive overload"],
      image: GYM_PHOTO_DEADLIFT,
      imageAlt: "Athlete setting up a barbell deadlift",
    },
    {
      id: "cardio-training",
      name: "Cardio Training",
      description: "Endurance and conditioning work on treadmills, bikes, and ellipticals.",
      features: ["Treadmills", "Exercise bikes", "Interval training"],
      image: GYM_PHOTO_TREADMILL,
      imageAlt: "Athlete running on a treadmill",
    },
    {
      id: "personal-training",
      name: "Personal Training",
      description: "One-on-one coaching with a structured programme built around your goal.",
      features: ["Custom programme", "Form coaching", "Goal tracking"],
      image: GYM_PHOTO_RUNNER,
      imageAlt: "Runner in motion against a blurred background",
    },
    {
      id: "functional-training",
      name: "Functional Training",
      description: "Movement-based sessions focused on strength, mobility, and balance.",
      features: ["Bodyweight work", "Mobility drills", "Core training"],
      image: GYM_PHOTO_DUMBBELLS,
      imageAlt: "Dumbbells and free weights in a gym",
    },
    {
      id: "group-sessions",
      name: "Group Sessions",
      description: "Small-group workouts for motivation and structured coaching.",
      features: ["Small groups", "Scheduled sessions", "Coach-led warm-up"],
      image: GYM_PHOTO_DEADLIFT,
      imageAlt: "Athlete setting up a barbell deadlift",
    },
  ],
  facilities: [
    {
      id: "strength-training-area",
      name: "Strength Training Area",
      description: "Free weights, benches, and resistance machines for strength work.",
      image: GYM_PHOTO_DUMBBELLS,
      imageWidth: 1400,
      imageHeight: 1484,
      imageAlt: "Dumbbells and free weights arranged in a gym",
    },
    {
      id: "cardio-equipment",
      name: "Cardio Equipment",
      description: "Treadmills, bikes, and conditioning machines for endurance sessions.",
      image: GYM_PHOTO_TREADMILL,
      imageWidth: 900,
      imageHeight: 600,
      imageAlt: "Athlete running on a treadmill in a bright training space",
    },
    {
      id: "functional-training-area",
      name: "Functional Training Area",
      description: "Open floor space for mobility, bodyweight, and functional drills.",
      image: GYM_PHOTO_DEADLIFT,
      imageWidth: 900,
      imageHeight: 600,
      imageAlt: "Athlete setting up a barbell deadlift on the gym floor",
    },
    {
      id: "running-and-conditioning",
      name: "Running & Conditioning",
      description: "Space and equipment for warm-ups, sprints, and conditioning work.",
      image: GYM_PHOTO_RUNNER,
      imageWidth: 600,
      imageHeight: 900,
      imageAlt: "Runner in motion against a blurred background",
    },
  ],
  faqs: [
    {
      id: "membership-enquiry",
      question: "How can I enquire about membership?",
      answer:
        "Call or WhatsApp Fitness Factory at +91 73850 128199, or send a message using the enquiry form below. Plans start at ₹999 per month.",
    },
    {
      id: "visit-before-joining",
      question: "Can I visit the gym before joining?",
      answer:
        "Yes — call +91 73850 128199 to arrange a visit and see the gym floor and equipment in person.",
    },
    {
      id: "membership-durations",
      question: "What membership durations and prices are available?",
      answer:
        "Monthly ₹999, Quarterly ₹2,699, Half-Yearly ₹4,999, and Annual ₹8,499. All plans include full gym floor access and locker and shower facilities.",
    },
    {
      id: "gym-timings",
      question: "What are the gym timings?",
      answer:
        "Monday to Friday 06:00–22:00, Saturday 06:00–20:00, and Sunday 08:00–14:00. Please call +91 73850 128199 to confirm hours on public holidays.",
    },
    {
      id: "gym-location",
      question: "Where is Fitness Factory located?",
      answer:
        "Moraya Park, Navale Heights, 4th floor, 60 feet road, Gangarde Nagar Lane No. 1, Sangvi, Pune.",
    },
    {
      id: "contact-gym",
      question: "How can I contact the gym?",
      answer:
        "Call +91 73850 128199, message us on WhatsApp, or visit our Facebook page.",
    },
  ],
  testimonials: [
    {
      id: "member-1",
      name: "Amit Deshmukh",
      role: "Member since 2024",
      quote:
        "The gym is easy to reach from Sangvi and the equipment is well laid out. I have kept a steady morning routine since joining.",
    },
    {
      id: "member-2",
      name: "Priya Kulkarni",
      role: "Member since 2025",
      quote:
        "I started with the monthly plan and moved to half-yearly after three months. The strength area and cardio machines cover everything I need.",
    },
    {
      id: "member-3",
      name: "Rohan Patil",
      role: "Member since 2023",
      quote:
        "Good value for a neighbourhood gym, with helpful staff and enough space to train without waiting for machines.",
    },
  ],
  gallery: [
    {
      id: "gallery-1",
      src: GYM_PHOTO_DUMBBELLS,
      width: 1400,
      height: 1484,
      alt: "Dumbbells and free weights in a gym — illustrative photo",
    },
    {
      id: "gallery-2",
      src: GYM_PHOTO_DEADLIFT,
      width: 900,
      height: 600,
      alt: "Athlete preparing a barbell deadlift — illustrative photo",
    },
    {
      id: "gallery-3",
      src: GYM_PHOTO_TREADMILL,
      width: 900,
      height: 600,
      alt: "Athlete running on a treadmill — illustrative photo",
    },
  ],
  seo: {
    title: "Fitness Factory — Gym and Fitness Centre in Sangvi, Pune",
    description:
      "Fitness Factory is a gym and fitness centre in Sangvi, Pune. Membership from ₹999/month with gym floor, cardio and strength equipment. Enquire today.",
    openGraphTitle: "Fitness Factory — Gym and Fitness Centre in Sangvi, Pune",
    openGraphDescription:
      "Gym and fitness centre in Sangvi, Pune with monthly, quarterly, half-yearly and annual plans from ₹999. Call +91 73850 128199.",
    twitterCard: "summary_large_image",
  },
};
