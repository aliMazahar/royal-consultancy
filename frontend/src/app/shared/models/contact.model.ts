export interface ContactEnquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}

export interface Service {
  id: string;
  name: string;
  title: string;
  description: string;
  icon: string;
  services: string[];
}

export interface EnquiryResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
}
