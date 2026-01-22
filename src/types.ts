import { ReactNode } from 'react';

export interface NavLink {
  name: string;
  href: string;
}

export interface CompanyInfo {
  name: string;
  brandName: string;
  phone: string;
  email: string;
  address: string;
  consultantHotline: string;
}

export interface ServiceItem {
  icon: ReactNode;
  title: string;
  description: string;
  price: string;
}

export interface PainPointItem {
  icon: ReactNode;
  title: string;
  desc: string;
}

export interface ProcessStepItem {
  num: string;
  title: string;
  desc: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface CommitmentItem {
  id: string;
  title: string;
  content: string;
}
