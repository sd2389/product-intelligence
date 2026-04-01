import { z } from 'zod';

// Common validation schemas
export const emailSchema = z.string().email('Invalid email format');
export const passwordSchema = z.string().min(8, 'Password must be at least 8 characters');
export const nameSchema = z.string().min(1, 'Name is required').max(100, 'Name is too long');
export const urlSchema = z.string().url('Invalid URL format');

// Date validation
export const dateSchema = z.date();
export const dateStringSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format');

// Number validation
export const positiveNumberSchema = z.number().min(0, 'Number must be positive');
export const percentageSchema = z.number().min(0).max(100, 'Percentage must be between 0 and 100');
export const ratingSchema = z.number().min(1).max(5, 'Rating must be between 1 and 5');

// Array validation
export const nonEmptyArraySchema = <T>(schema: z.ZodType<T>) => 
  z.array(schema).min(1, 'At least one item is required');

// Optional validation
export const optionalStringSchema = z.string().optional();
export const optionalNumberSchema = z.number().optional();
export const optionalDateSchema = z.date().optional();

// Custom validation functions
export const validateRICEScore = (reach: number, impact: number, confidence: number, effort: number) => {
  const score = (reach * impact * confidence) / effort;
  return {
    isValid: score >= 0 && score <= 125, // Max possible score is 5*5*5/1 = 125
    score: Math.round(score * 10) / 10
  };
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Sanitization functions
export const sanitizeHtml = (html: string): string => {
  // Basic HTML sanitization - in production, use a proper library like DOMPurify
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '');
};

export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/['"]/g, '') // Remove quotes to prevent injection
    .substring(0, 1000); // Limit length
};

// Format validation
export const validateDateFormat = (dateString: string, format: string = 'YYYY-MM-DD'): boolean => {
  const date = new Date(dateString);
  return !isNaN(date.getTime()) && dateString === date.toISOString().split('T')[0];
};

export const validateTimeFormat = (timeString: string): boolean => {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(timeString);
};

export const validateDateTimeFormat = (dateTimeString: string): boolean => {
  const date = new Date(dateTimeString);
  return !isNaN(date.getTime());
};

// Business logic validation
export const validateRICEInputs = (reach: number, impact: number, confidence: number, effort: number) => {
  const errors: string[] = [];
  
  if (reach < 1 || reach > 5) {
    errors.push('Reach must be between 1 and 5');
  }
  
  if (impact < 1 || impact > 5) {
    errors.push('Impact must be between 1 and 5');
  }
  
  if (confidence < 1 || confidence > 5) {
    errors.push('Confidence must be between 1 and 5');
  }
  
  if (effort < 1 || effort > 5) {
    errors.push('Effort must be between 1 and 5');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateBusinessValue = (value: number): boolean => {
  return value >= 1 && value <= 10;
};

export const validateEffortEstimate = (effort: number): boolean => {
  return effort >= 1 && effort <= 100;
};

// File validation
export const validateFileSize = (file: File, maxSizeMB: number = 10): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
};

export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

export const validateImageFile = (file: File): boolean => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  return validateFileType(file, allowedTypes);
};

// Data validation helpers
export const validateRequired = (value: any, fieldName: string): string | null => {
  if (value === null || value === undefined || value === '') {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateMinLength = (value: string, minLength: number, fieldName: string): string | null => {
  if (value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters long`;
  }
  return null;
};

export const validateMaxLength = (value: string, maxLength: number, fieldName: string): string | null => {
  if (value.length > maxLength) {
    return `${fieldName} must be no more than ${maxLength} characters long`;
  }
  return null;
};

export const validateRange = (value: number, min: number, max: number, fieldName: string): string | null => {
  if (value < min || value > max) {
    return `${fieldName} must be between ${min} and ${max}`;
  }
  return null;
};

// Composite validation
export const validateForm = (data: Record<string, any>, rules: Record<string, any>): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  for (const [field, value] of Object.entries(data)) {
    const fieldRules = rules[field];
    if (!fieldRules) continue;
    
    for (const rule of fieldRules) {
      const error = rule(value, field);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};







































