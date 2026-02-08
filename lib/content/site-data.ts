import {
  Amenity,
  ContactInfo,
  DiningExperience,
  EventService,
  HeroContent,
  NavItem,
  Room,
  SocialLink,
  Testimonial,
} from "@/lib/types/content";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Hotel & Lodging", href: "/hotel-lodging" },
  { label: "Dining", href: "/dining" },
  { label: "Events", href: "/events" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "https://facebook.com/your-page" },
  { label: "Instagram", href: "https://instagram.com/your-profile" },
];

export const heroContent: HeroContent = {
  title: "Refined Comfort In The Heart Of Monrovia",
  subtitle:
    "D'Calabash Hotel offers elevated lodging, memorable dining, and warm Liberian hospitality at Congo Town Back Road.",
  primaryCta: { label: "Reserve Your Stay", href: "/reserve" },
  secondaryCta: { label: "Explore Dining", href: "/dining" },
  image:
    "/Images/heroImage.PNG",
  imageAlt: "Luxury hotel interior lounge with warm lighting",
};

export const rooms: Room[] = [
  {
    name: "Signature Deluxe Room",
    slug: "signature-deluxe",
    description:
      "Elegant room with premium bedding, curated decor, and city comfort for discerning travelers.",
    priceLabel: "From $115 / night",
    occupancy: "2 Guests",
    image:
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["King Bed", "Breakfast", "High-Speed Wi-Fi", "Smart TV"],
  },
  {
    name: "Executive Suite",
    slug: "executive-suite",
    description:
      "Generous suite space for business or leisure, with dedicated lounge corner and polished finishes.",
    priceLabel: "From $175 / night",
    occupancy: "3 Guests",
    image:
      "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["Suite Lounge", "Work Desk", "Room Service", "Airport Pickup"],
  },
  {
    name: "Garden View Twin",
    slug: "garden-view-twin",
    description:
      "A calm, contemporary room with twin beds and serene views for families and friends.",
    priceLabel: "From $98 / night",
    occupancy: "2 Guests",
    image:
      "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["Twin Beds", "Garden View", "Coffee Setup", "Daily Housekeeping"],
  },
  {
    name: "Presidential Residence",
    slug: "presidential-residence",
    description:
      "Our highest-tier accommodation with statement luxury and personalized service moments.",
    priceLabel: "From $240 / night",
    occupancy: "4 Guests",
    image:
      "https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["Private Lounge", "Premium Bath", "Butler Service", "Private Dining"],
  },
];

export const amenities: Amenity[] = [
  { title: "24/7 Reception", detail: "Always-ready guest support and concierge." },
  { title: "Complimentary Wi-Fi", detail: "Fast and stable internet in all spaces." },
  { title: "Airport Transfer", detail: "Convenient arrival and departure assistance." },
  { title: "Secure Parking", detail: "Monitored parking for residents and event guests." },
  { title: "Room Service", detail: "Curated in-room dining delivered with care." },
  { title: "Laundry Service", detail: "Timely cleaning for short and extended stays." },
];

export const diningExperiences: DiningExperience[] = [
  {
    title: "D'Calabash Restaurant",
    description:
      "A warm, upscale dining room serving vibrant local and international dishes crafted with premium ingredients.",
    image:
      "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Elegant restaurant table setting with candlelight",
  },
  {
    title: "The Gold Bar",
    description:
      "A sophisticated bar experience with signature cocktails, mellow lighting, and curated evening ambiance.",
    image:
      "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Luxury bar counter with cocktails and warm lighting",
  },
];

export const eventServices: EventService[] = [
  {
    title: "Weddings & Engagements",
    description:
      "Celebrate milestone moments in refined spaces designed for romance, elegance, and unforgettable hospitality.",
    image:
      "https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Luxury wedding venue reception setup",
  },
  {
    title: "Corporate Functions",
    description:
      "Professional event hosting with polished catering, attentive service, and premium atmosphere.",
    image:
      "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Corporate dining event in a hotel hall",
  },
  {
    title: "Private Celebrations",
    description:
      "Birthdays, anniversaries, and intimate gatherings delivered with warmth, style, and detail.",
    image:
      "https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Elegant private event table decor",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Martha K.",
    role: "Business Traveler",
    quote:
      "The service felt personal from check-in to checkout. The rooms are elegant, clean, and incredibly comfortable.",
    avatar:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
  },
  {
    name: "Jonathan W.",
    role: "Weekend Guest",
    quote:
      "Dining at D'Calabash was exceptional. Beautiful atmosphere, rich flavors, and professional staff.",
    avatar:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300",
  },
  {
    name: "Abigail T.",
    role: "Event Client",
    quote:
      "Our event was handled flawlessly. The team understood every detail and delivered beyond expectations.",
    avatar:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300",
  },
  {
    name: "Daniel S.",
    role: "Family Stay",
    quote:
      "Warm hospitality, safe environment, and a premium feel. We'll definitely return on our next trip.",
    avatar:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=300",
  },
  {
    name: "Mary N.",
    role: "Dining Guest",
    quote:
      "The Gold Bar ambiance was perfect for an evening out. Great drinks and refined service quality.",
    avatar:
      "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300",
  },
  {
    name: "Peter B.",
    role: "Returning Guest",
    quote:
      "Comfort, consistency, and excellent attention to detail. D'Calabash sets a high standard in Monrovia.",
    avatar:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=300",
  },
];

export const contactInfo: ContactInfo = {
  phone: "+231 77 763 7559",
  email: "dcalabashhotel@gmail.com",
  address: "Congo Town Back Road, Monrovia, Liberia",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Congo+Town+Back+Road,+Monrovia,+Liberia&output=embed",
  hours: [
    { day: "Monday", hours: "8:00 AM - 11:00 PM" },
    { day: "Tuesday", hours: "8:00 AM - 11:00 PM" },
    { day: "Wednesday", hours: "8:00 AM - 11:00 PM" },
    { day: "Thursday", hours: "8:00 AM - 11:00 PM" },
    { day: "Friday", hours: "8:00 AM - 11:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 11:00 PM" },
    { day: "Sunday", hours: "8:00 AM - 11:00 PM" },
  ],
};

export const recommendation = {
  rate: "86%",
  count: "6 reviews",
};
