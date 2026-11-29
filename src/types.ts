export interface Property {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  property_type: 'Buy' | 'Rent';
  category: 'Apartment' | 'Villa' | 'Independent House' | 'Plot' | 'Office';
  location: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  built_up_area: number;
  land_area: number;
  status: 'Active' | 'Sold' | 'Rented' | 'Draft';
  is_featured: boolean;
  images: string[];
  floor_plans: string[];
  amenities: string[];
  video_url?: string;
  agent_name: string;
  agent_phone: string;
  agent_email: string;
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  property_id?: string;
  property_title?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'Contacted' | 'Interested' | 'Closed';
  notes?: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  role: string;
  comment: string;
  rating: number;
  avatar_url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  bio: string;
  photo_url: string;
}

export interface Settings {
  company_name: string;
  tagline: string;
  hero_headline: string;
  hero_description: string;
  hero_image: string;
  about_intro: string;
  about_history: string;
  mission: string;
  vision: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  facebook: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  stat_volume?: string;
  stat_estates?: string;
  stat_satisfaction?: string;
  stat_years?: string;
  footer_info: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}
