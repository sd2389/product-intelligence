import { z } from 'zod';

// User validation schemas
export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  role: z.enum(['admin', 'pm', 'developer', 'stakeholder']),
  avatar: z.string().url().optional(),
});

// Analytics validation schemas
export const analyticsMetricSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Metric name is required'),
  value: z.number().min(0, 'Value must be positive'),
  change: z.number(),
  changeType: z.enum(['increase', 'decrease', 'neutral']),
  period: z.string(),
});

export const userBehaviorSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  dau: z.number().min(0),
  mau: z.number().min(0),
  retention: z.number().min(0).max(100),
  sessions: z.number().min(0),
  avgSessionDuration: z.number().min(0),
});

export const featureAdoptionSchema = z.object({
  featureId: z.string().uuid(),
  featureName: z.string().min(1),
  totalUsers: z.number().min(0),
  adoptedUsers: z.number().min(0),
  adoptionRate: z.number().min(0).max(100),
  trend: z.enum(['up', 'down', 'stable']),
});

export const conversionFunnelSchema = z.object({
  stage: z.string().min(1),
  users: z.number().min(0),
  conversionRate: z.number().min(0).max(100),
  dropoffRate: z.number().min(0).max(100),
});

export const abTestSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  status: z.enum(['running', 'completed', 'paused']),
  variantA: z.object({
    name: z.string(),
    users: z.number().min(0),
    conversion: z.number().min(0).max(100),
  }),
  variantB: z.object({
    name: z.string(),
    users: z.number().min(0),
    conversion: z.number().min(0).max(100),
  }),
  winner: z.enum(['A', 'B', 'inconclusive']).optional(),
  confidence: z.number().min(0).max(100),
});

// Feedback validation schemas
export const customerFeedbackSchema = z.object({
  id: z.string().uuid(),
  customerId: z.string().uuid(),
  customerName: z.string().min(1),
  email: z.string().email(),
  feedback: z.string().min(10, 'Feedback must be at least 10 characters'),
  sentiment: z.enum(['positive', 'negative', 'neutral']),
  category: z.string().min(1),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  status: z.enum(['new', 'reviewed', 'in-progress', 'resolved']),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const featureRequestSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  customerId: z.string().uuid(),
  customerName: z.string().min(1),
  riceScore: z.object({
    reach: z.number().min(1).max(5),
    impact: z.number().min(1).max(5),
    confidence: z.number().min(1).max(5),
    effort: z.number().min(1).max(5),
    score: z.number(),
  }),
  moscowPriority: z.enum(['must', 'should', 'could', 'wont']),
  votes: z.number().min(0),
  status: z.enum(['submitted', 'evaluating', 'planned', 'in-development', 'completed']),
  estimatedEffort: z.number().min(1).max(100),
  businessValue: z.number().min(1).max(10),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const customerPersonaSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().min(10),
  demographics: z.object({
    age: z.string(),
    location: z.string(),
    role: z.string(),
  }),
  painPoints: z.array(z.string()),
  goals: z.array(z.string()),
  behaviorPatterns: z.array(z.string()),
  feedbackCount: z.number().min(0),
});

// Roadmap validation schemas
export const roadmapItemSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string().min(10),
  status: z.enum(['planned', 'in-progress', 'completed', 'cancelled']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  effort: z.number().min(1).max(100),
  businessValue: z.number().min(1).max(10),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  dependencies: z.array(z.string().uuid()),
  assignee: z.string().optional(),
  progress: z.number().min(0).max(100),
  tags: z.array(z.string()),
});

export const releaseSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Version must be in semver format'),
  status: z.enum(['planned', 'in-progress', 'completed', 'cancelled']),
  startDate: z.date(),
  endDate: z.date(),
  features: z.array(z.string().uuid()),
  progress: z.number().min(0).max(100),
  description: z.string().min(10),
});

export const milestoneSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().min(10),
  targetDate: z.date(),
  status: z.enum(['upcoming', 'in-progress', 'completed', 'overdue']),
  dependencies: z.array(z.string().uuid()),
  progress: z.number().min(0).max(100),
});

// Form validation schemas
export const feedbackFormSchema = z.object({
  customerName: z.string().min(1, 'Customer name is required'),
  email: z.string().email('Invalid email format'),
  feedback: z.string().min(10, 'Feedback must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
});

export const featureRequestFormSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  customerName: z.string().min(1, 'Customer name is required'),
  estimatedEffort: z.number().min(1).max(100),
  businessValue: z.number().min(1).max(10),
  tags: z.array(z.string()).optional(),
});

export const riceScoreSchema = z.object({
  reach: z.number().min(1).max(5),
  impact: z.number().min(1).max(5),
  confidence: z.number().min(1).max(5),
  effort: z.number().min(1).max(5),
});

// Search and filter schemas
export const searchParamsSchema = z.object({
  query: z.string().optional(),
  filters: z.object({
    dateRange: z.object({
      start: z.date(),
      end: z.date(),
    }).optional(),
    categories: z.array(z.string()).optional(),
    status: z.array(z.string()).optional(),
    priority: z.array(z.string()).optional(),
  }).optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
  page: z.number().min(1).optional(),
  limit: z.number().min(1).max(100).optional(),
});

// API response schemas
export const apiResponseSchema = z.object({
  data: z.any(),
  success: z.boolean(),
  message: z.string().optional(),
  error: z.string().optional(),
});

export const paginatedResponseSchema = z.object({
  data: z.array(z.any()),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});
