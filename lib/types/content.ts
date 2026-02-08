export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type HeroContent = {
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  imageAlt: string;
};

export type Room = {
  name: string;
  slug: string;
  description: string;
  priceLabel: string;
  occupancy: string;
  image: string;
  amenities: string[];
};

export type Amenity = {
  title: string;
  detail: string;
};

export type DiningExperience = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type EventService = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export type BusinessHours = {
  day: string;
  hours: string;
};

export type ContactInfo = {
  phone: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  hours: BusinessHours[];
};

export type ReservationType = "Hotel Room" | "Dining" | "Event";

export type ReservationFormValues = {
  fullName: string;
  phone: string;
  email: string;
  reservationType: ReservationType;
  date: string;
  time: string;
  guests: number;
  notes: string;
};
