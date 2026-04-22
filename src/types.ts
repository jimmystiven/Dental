export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: string;
  popular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  image: string;
  verified?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}
