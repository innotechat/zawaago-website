import type { BlogPost, CaseStudy, Service } from '../types';

export interface ContactInput {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

export function filterServices(items: Service[], category: string): Service[] {
  if (!category || category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function filterCaseStudies(items: CaseStudy[], industry: string): CaseStudy[] {
  if (!industry || industry === 'All') return items;
  return items.filter(
    (item) => item.industry.toLowerCase() === industry.toLowerCase()
  );
}

export function filterBlogPosts(items: BlogPost[], category: string): BlogPost[] {
  if (!category || category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid work email address.';
  return null;
}

export function validateContactSubmission(input: ContactInput): ValidationResult {
  const errors: Partial<Record<keyof ContactInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailError = validateEmail(input.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (input.phone && input.phone.trim().length > 0 && !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a consulting practice.';
  }

  if (!input.message.trim() || input.message.trim().length < 15) {
    errors.message = 'Please provide at least 15 characters describing your scope.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
