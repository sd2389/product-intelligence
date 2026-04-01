// Core types for the Product Intelligence Platform

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'pm' | 'developer' | 'stakeholder';
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'development';
  createdAt: Date;
  updatedAt: Date;
}

// Analytics Types
export interface AnalyticsMetric {
  id: string;
  name: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  period: string;
}

export interface UserBehavior {
  date: string;
  dau: number;
  mau: number;
  retention: number;
  sessions: number;
  avgSessionDuration: number;
}

export interface FeatureAdoption {
  featureId: string;
  featureName: string;
  totalUsers: number;
  adoptedUsers: number;
  adoptionRate: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ConversionFunnel {
  stage: string;
  users: number;
  conversionRate: number;
  dropoffRate: number;
}

export interface ABTest {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'paused';
  variantA: {
    name: string;
    users: number;
    conversion: number;
  };
  variantB: {
    name: string;
    users: number;
    conversion: number;
  };
  winner?: 'A' | 'B' | 'inconclusive';
  confidence: number;
}

// Feedback Types
export interface CustomerFeedback {
  id: string;
  customerId: string;
  customerName: string;
  email: string;
  feedback: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'new' | 'reviewed' | 'in-progress' | 'resolved';
  createdAt: Date;
  updatedAt: Date;
}

export interface FeatureRequest {
  id: string;
  title: string;
  description: string;
  customerId: string;
  customerName: string;
  riceScore: {
    reach: number;
    impact: number;
    confidence: number;
    effort: number;
    score: number;
  };
  moscowPriority: 'must' | 'should' | 'could' | 'wont';
  votes: number;
  status: 'submitted' | 'evaluating' | 'planned' | 'in-development' | 'completed';
  estimatedEffort: number;
  businessValue: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerPersona {
  id: string;
  name: string;
  description: string;
  demographics: {
    age: string;
    location: string;
    role: string;
  };
  painPoints: string[];
  goals: string[];
  behaviorPatterns: string[];
  feedbackCount: number;
}

// Roadmap Types
export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  effort: number;
  businessValue: number;
  startDate?: Date;
  endDate?: Date;
  dependencies: string[];
  assignee?: string;
  progress: number;
  tags: string[];
}

export interface Release {
  id: string;
  name: string;
  version: string;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
  startDate: Date;
  endDate: Date;
  features: string[];
  progress: number;
  description: string;
}

export interface Milestone {
  id: string;
  name: string;
  description: string;
  targetDate: Date;
  status: 'upcoming' | 'in-progress' | 'completed' | 'overdue';
  dependencies: string[];
  progress: number;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Dashboard Types
export interface DashboardKPIs {
  totalUsers: number;
  activeUsers: number;
  featureAdoption: number;
  customerSatisfaction: number;
  revenue: number;
  churnRate: number;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

// Filter and Search Types
export interface FilterOptions {
  dateRange: {
    start: Date;
    end: Date;
  };
  categories: string[];
  status: string[];
  priority: string[];
}

export interface SearchParams {
  query: string;
  filters: FilterOptions;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  page: number;
  limit: number;
}
