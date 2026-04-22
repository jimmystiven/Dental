import { Service, Doctor, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'cleaning',
    name: 'Routine Cleaning',
    description: 'Comprehensive scaling and polishing to remove plaque.',
    duration: '60 mins',
    price: 120,
    icon: 'Sparkles',
    popular: true
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    description: 'Professional grade brightener for a radiant smile.',
    duration: '90 mins',
    price: 250,
    icon: 'Zap'
  },
  {
    id: 'emergency',
    name: 'Emergency Exam',
    description: 'Pain or urgent concerns that need immediate attention.',
    duration: '30 mins',
    price: 85,
    icon: 'AlertCircle'
  },
  {
    id: 'consultation',
    name: 'Consultation',
    description: 'Cosmetic or implant planning with digital design.',
    duration: '45 mins',
    price: 50,
    icon: 'MessageSquare'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-sarah',
    name: 'Dr. Sarah Jensen',
    specialty: 'Cosmetic Specialist',
    experience: '12 yrs exp',
    rating: 4.9,
    reviews: 240,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM_1olCXtU9keXzoQHyJtEQC06ro3MlEdWG5AY0QhX2NVhSqRHdN_WhDSz_AQ-vo7tofqsyskJLXcUN6R8_IrG0ip0Bxetl0cj1EuNmgXUSKZ4rOgkjQsFN11FNHAmPq09jXeRluhllCIdSXnZo5FT0uwZ9xBc_odKGfAi1pzpV3kRZEaNCRFVOL-6ZASA-8fH4tpqvOobg0pwogBF1nZRNvK0DoUU2VmmBRoGePPsduAQ2DcyKqXM-FIoMnP-95khZSjrNta3iGZP',
    verified: true
  },
  {
    id: 'dr-michael',
    name: 'Dr. Michael Chen',
    specialty: 'General Dentistry',
    experience: '8 yrs exp',
    rating: 4.8,
    reviews: 185,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmvVb2ZKmMAx_tfzTjrNZIXrbf8E32PjzltpzoobG5OtQerpVwpnEv1tpNLARJ02eIGWO5VOJgDdzaY_1ObKDRYkxg9vCADl9XbBPCe5kDv9L956oYYJi3uTaLSoMfP-i9AKRn46ZJLuljZJX6DDMNLvGHkYI21gSVGLDsjZfrS5PYjRRu2F_JvIWaJZiXwuo-rJ0HvmJNjBAO-Jn6PhconomOgNuAjlMj18gC5Xn5SID_8i_uZn9LHmGNz5KbNn9WL6Pm7Kz_89QF',
    verified: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Sarah Johnson',
    role: 'Cosmetic Patient',
    content: "The most comfortable dental experience I've ever had. The staff is professional and the whitening results were immediate and stunning.",
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQyuML4ytSMlhX4fggjm8JQFLtXIYoPwVIqFaz45kjPfjAJLYyme0HQuH1TQlfKVQ2wRiug6X7nhEeF4aytngmk9meV_4uTP5fUuZEZ9AjFKexSPDesOvrfkEDbd2YLLt0JRo__DklJb-PalI_IRcAX0JIQKJwHjO0o9pD_4QgOsPx90fzO-vSiIOmxDjdQHSwUlwVXHKv4J4SsmlcVrZHZpH-SHPXH_0v4s1k5jLID3du3y1YXXZdDYSeVHIgKgKFG7XH4oemDQOE'
  },
  {
    id: '2',
    author: 'Michael Chen',
    role: 'General Care',
    content: 'I was nervous about my wisdom tooth extraction, but the team here made it completely painless. Their follow-up care was excellent.',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGmeACaM9XQQDRywvXSlBhB-vVhSxMeCXMS6UtIcjQp753siveANs_UnvvwaUCoXa7y6XjigRmNfsgKyzL_KwOK0ccuq-R4TQIo4Bb0TYCdEmbmcyKZQvSVW73gtk7-h0b0sR_Ys42zjjCc4X5jB2Hz_2e_PQKkme3-6MkcnJElWUpkVhfRT_fCAhqsZ2QMQ1hXTWucLpCKzg0LVNfqZzA0QIOLJUsrkSgsIrBtZGFtAEnR4U9X6uSXQs0WursCSgEUIpJJS7Ecjkt'
  }
];
