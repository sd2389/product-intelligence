'use client';

import { storage } from '../storage/localStorage';
import { 
  AnalyticsMetric, 
  UserBehavior, 
  FeatureAdoption, 
  ConversionFunnel, 
  ABTest,
  CustomerFeedback,
  FeatureRequest,
  RoadmapItem,
  Release,
  Milestone
} from '../types';

export class DataService {
  private static instance: DataService;

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  // Analytics Data
  async getAnalyticsMetrics(): Promise<AnalyticsMetric[]> {
    try {
      const cached = storage.get<AnalyticsMetric[]>('analytics_metrics');
      if (cached) return cached;

      // Generate fresh data if not cached
      const metrics = this.generateAnalyticsMetrics();
      storage.set('analytics_metrics', metrics);
      return metrics;
    } catch (error) {
      console.error('Error in getAnalyticsMetrics:', error);
      // Return fallback data if storage fails
      return this.generateAnalyticsMetrics();
    }
  }

  async updateAnalyticsMetric(id: string, updates: Partial<AnalyticsMetric>): Promise<AnalyticsMetric> {
    const metrics = await this.getAnalyticsMetrics();
    const index = metrics.findIndex(m => m.id === id);
    
    if (index === -1) {
      throw new Error('Metric not found');
    }

    metrics[index] = { ...metrics[index], ...updates };
    storage.set('analytics_metrics', metrics);
    return metrics[index];
  }

  async getUserBehaviorData(): Promise<UserBehavior[]> {
    const cached = storage.get<UserBehavior[]>('user_behavior');
    if (cached) return cached;

    const data = this.generateUserBehaviorData();
    storage.set('user_behavior', data);
    return data;
  }

  async getFeatureAdoptionData(): Promise<FeatureAdoption[]> {
    const cached = storage.get<FeatureAdoption[]>('feature_adoption');
    if (cached) return cached;

    const data = this.generateFeatureAdoptionData();
    storage.set('feature_adoption', data);
    return data;
  }

  async updateFeatureAdoption(id: string, updates: Partial<FeatureAdoption>): Promise<FeatureAdoption> {
    const data = await this.getFeatureAdoptionData();
    const index = data.findIndex(f => f.featureId === id);
    
    if (index === -1) {
      throw new Error('Feature not found');
    }

    data[index] = { ...data[index], ...updates };
    storage.set('feature_adoption', data);
    return data[index];
  }

  async getConversionFunnelData(): Promise<ConversionFunnel[]> {
    const cached = storage.get<ConversionFunnel[]>('conversion_funnel');
    if (cached) return cached;

    const data = this.generateConversionFunnelData();
    storage.set('conversion_funnel', data);
    return data;
  }

  async getABTestData(): Promise<ABTest[]> {
    const cached = storage.get<ABTest[]>('ab_tests');
    if (cached) return cached;

    const data = this.generateABTestData();
    storage.set('ab_tests', data);
    return data;
  }

  async updateABTest(id: string, updates: Partial<ABTest>): Promise<ABTest> {
    const data = await this.getABTestData();
    const index = data.findIndex(t => t.id === id);
    
    if (index === -1) {
      throw new Error('AB Test not found');
    }

    data[index] = { ...data[index], ...updates };
    storage.set('ab_tests', data);
    return data[index];
  }

  // Feedback Data
  async getCustomerFeedback(): Promise<CustomerFeedback[]> {
    const cached = storage.get<CustomerFeedback[]>('customer_feedback');
    if (cached) return cached;

    const data = this.generateCustomerFeedback();
    storage.set('customer_feedback', data);
    return data;
  }

  async addCustomerFeedback(feedback: Omit<CustomerFeedback, 'id' | 'createdAt' | 'updatedAt'>): Promise<CustomerFeedback> {
    const data = await this.getCustomerFeedback();
    const newFeedback: CustomerFeedback = {
      ...feedback,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    data.unshift(newFeedback);
    storage.set('customer_feedback', data);
    return newFeedback;
  }

  async updateCustomerFeedback(id: string, updates: Partial<CustomerFeedback>): Promise<CustomerFeedback> {
    const data = await this.getCustomerFeedback();
    const index = data.findIndex(f => f.id === id);
    
    if (index === -1) {
      throw new Error('Feedback not found');
    }

    data[index] = { 
      ...data[index], 
      ...updates, 
      updatedAt: new Date() 
    };
    storage.set('customer_feedback', data);
    return data[index];
  }

  async deleteCustomerFeedback(id: string): Promise<void> {
    const data = await this.getCustomerFeedback();
    const filtered = data.filter(f => f.id !== id);
    storage.set('customer_feedback', filtered);
  }

  async getFeatureRequests(): Promise<FeatureRequest[]> {
    const cached = storage.get<FeatureRequest[]>('feature_requests');
    if (cached) return cached;

    const data = this.generateFeatureRequests();
    storage.set('feature_requests', data);
    return data;
  }

  async addFeatureRequest(request: Omit<FeatureRequest, 'id' | 'createdAt' | 'updatedAt'>): Promise<FeatureRequest> {
    const data = await this.getFeatureRequests();
    const newRequest: FeatureRequest = {
      ...request,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    data.unshift(newRequest);
    storage.set('feature_requests', data);
    return newRequest;
  }

  async updateFeatureRequest(id: string, updates: Partial<FeatureRequest>): Promise<FeatureRequest> {
    const data = await this.getFeatureRequests();
    const index = data.findIndex(r => r.id === id);
    
    if (index === -1) {
      throw new Error('Feature request not found');
    }

    data[index] = { 
      ...data[index], 
      ...updates, 
      updatedAt: new Date() 
    };
    storage.set('feature_requests', data);
    return data[index];
  }

  async deleteFeatureRequest(id: string): Promise<void> {
    const data = await this.getFeatureRequests();
    const filtered = data.filter(r => r.id !== id);
    storage.set('feature_requests', filtered);
  }

  // Roadmap Data
  async getRoadmapItems(): Promise<RoadmapItem[]> {
    const cached = storage.get<RoadmapItem[]>('roadmap_items');
    if (cached) return cached;

    const data = this.generateRoadmapItems();
    storage.set('roadmap_items', data);
    return data;
  }

  async addRoadmapItem(item: Omit<RoadmapItem, 'id'>): Promise<RoadmapItem> {
    const data = await this.getRoadmapItems();
    const newItem: RoadmapItem = {
      ...item,
      id: this.generateId(),
    };
    
    data.unshift(newItem);
    storage.set('roadmap_items', data);
    return newItem;
  }

  async updateRoadmapItem(id: string, updates: Partial<RoadmapItem>): Promise<RoadmapItem> {
    const data = await this.getRoadmapItems();
    const index = data.findIndex(i => i.id === id);
    
    if (index === -1) {
      throw new Error('Roadmap item not found');
    }

    data[index] = { 
      ...data[index], 
      ...updates
    };
    storage.set('roadmap_items', data);
    return data[index];
  }

  async deleteRoadmapItem(id: string): Promise<void> {
    const data = await this.getRoadmapItems();
    const filtered = data.filter(i => i.id !== id);
    storage.set('roadmap_items', filtered);
  }

  async getReleases(): Promise<Release[]> {
    const cached = storage.get<Release[]>('releases');
    if (cached) return cached;

    const data = this.generateReleases();
    storage.set('releases', data);
    return data;
  }

  async getMilestones(): Promise<Milestone[]> {
    const cached = storage.get<Milestone[]>('milestones');
    if (cached) return cached;

    const data = this.generateMilestones();
    storage.set('milestones', data);
    return data;
  }

  // Utility methods
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }

  // Data generators (imported from existing mock data)
  private generateAnalyticsMetrics(): AnalyticsMetric[] {
    return [
      {
        id: '1',
        name: 'Total Users',
        value: 125000,
        change: 12.5,
        changeType: 'increase',
        period: 'Last 30 days'
      },
      {
        id: '2',
        name: 'Active Users',
        value: 85000,
        change: 8.3,
        changeType: 'increase',
        period: 'Last 30 days'
      },
      {
        id: '3',
        name: 'Conversion Rate',
        value: 3.2,
        change: -2.1,
        changeType: 'decrease',
        period: 'Last 30 days'
      },
      {
        id: '4',
        name: 'Revenue',
        value: 450000,
        change: 15.7,
        changeType: 'increase',
        period: 'Last 30 days'
      }
    ];
  }

  private generateUserBehaviorData(): UserBehavior[] {
    const data: UserBehavior[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      
      data.push({
        date: date.toISOString().split('T')[0],
        dau: Math.floor(Math.random() * 5000) + 20000,
        mau: Math.floor(Math.random() * 10000) + 80000,
        retention: Math.random() * 20 + 70,
        sessions: Math.floor(Math.random() * 1000) + 5000,
        avgSessionDuration: Math.random() * 300 + 120
      });
    }

    return data;
  }

  private generateFeatureAdoptionData(): FeatureAdoption[] {
    return [
      {
        featureId: '1',
        featureName: 'Dark Mode',
        adoptionRate: 68.5,
        adoptedUsers: 85000,
        totalUsers: 125000,
        trend: 'up'
      },
      {
        featureId: '2',
        featureName: 'Push Notifications',
        adoptionRate: 45.2,
        adoptedUsers: 56500,
        totalUsers: 125000,
        trend: 'up'
      },
      {
        featureId: '3',
        featureName: 'Advanced Search',
        adoptionRate: 32.1,
        adoptedUsers: 40125,
        totalUsers: 125000,
        trend: 'down'
      },
      {
        featureId: '4',
        featureName: 'Social Sharing',
        adoptionRate: 78.9,
        adoptedUsers: 98625,
        totalUsers: 125000,
        trend: 'up'
      }
    ];
  }

  private generateConversionFunnelData(): ConversionFunnel[] {
    return [
      {
        stage: 'Visitors',
        users: 100000,
        conversionRate: 100,
        dropoffRate: 0
      },
      {
        stage: 'Sign-ups',
        users: 25000,
        conversionRate: 25,
        dropoffRate: 75
      },
      {
        stage: 'Trial Users',
        users: 15000,
        conversionRate: 15,
        dropoffRate: 40
      },
      {
        stage: 'Paid Users',
        users: 5000,
        conversionRate: 5,
        dropoffRate: 67
      }
    ];
  }

  private generateABTestData(): ABTest[] {
    return [
      {
        id: '1',
        name: 'Checkout Button Color',
        status: 'completed',
        variantA: {
          name: 'Blue Button',
          users: 5000,
          conversion: 12.5
        },
        variantB: {
          name: 'Green Button',
          users: 5000,
          conversion: 15.2
        },
        confidence: 95,
        winner: 'B'
      },
      {
        id: '2',
        name: 'Pricing Page Layout',
        status: 'running',
        variantA: {
          name: 'Single Column',
          users: 3000,
          conversion: 8.7
        },
        variantB: {
          name: 'Two Column',
          users: 3000,
          conversion: 9.1
        },
        confidence: 78,
        winner: undefined
      }
    ];
  }

  private generateCustomerFeedback(): CustomerFeedback[] {
    return [
      {
        id: '1',
        customerId: 'c1',
        customerName: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        feedback: 'Love the new dashboard! The analytics are so helpful for tracking our progress.',
        category: 'feature',
        sentiment: 'positive',
        priority: 'high',
        status: 'reviewed',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        customerId: 'c2',
        customerName: 'Mike Chen',
        email: 'mike.chen@company.com',
        feedback: 'The mobile app is a bit slow. Could use some optimization.',
        category: 'performance',
        sentiment: 'neutral',
        priority: 'medium',
        status: 'new',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      }
    ];
  }

  private generateFeatureRequests(): FeatureRequest[] {
    return [
      {
        id: '1',
        title: 'Dark Mode Support',
        description: 'Add dark mode theme option for better user experience',
        customerId: 'c1',
        customerName: 'Sarah Johnson',
        moscowPriority: 'should',
        riceScore: {
          reach: 80,
          impact: 90,
          confidence: 85,
          effort: 60,
          score: 85
        },
        status: 'in-development',
        votes: 45,
        estimatedEffort: 8,
        businessValue: 85,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        title: 'Advanced Filtering',
        description: 'Add more filter options for better data analysis',
        customerId: 'c2',
        customerName: 'Mike Chen',
        moscowPriority: 'could',
        riceScore: {
          reach: 70,
          impact: 75,
          confidence: 80,
          effort: 50,
          score: 72
        },
        status: 'planned',
        votes: 23,
        estimatedEffort: 5,
        businessValue: 72,
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      }
    ];
  }

  private generateRoadmapItems(): RoadmapItem[] {
    return [
      {
        id: '1',
        title: 'Mobile App Redesign',
        description: 'Complete redesign of mobile application with new UI/UX',
        priority: 'high',
        status: 'in-progress',
        progress: 65,
        effort: 8,
        businessValue: 90,
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        dependencies: [],
        tags: ['mobile', 'ui', 'ux']
      },
      {
        id: '2',
        title: 'AI-Powered Analytics',
        description: 'Implement machine learning for predictive analytics',
        priority: 'medium',
        status: 'planned',
        progress: 0,
        effort: 12,
        businessValue: 75,
        startDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
        dependencies: ['1'],
        tags: ['ai', 'analytics', 'ml']
      }
    ];
  }

  private generateReleases(): Release[] {
    return [
      {
        id: '1',
        version: '2.1.0',
        name: 'Analytics Enhancement',
        status: 'planned',
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        features: ['New dashboard', 'Advanced filtering', 'Export functionality'],
        progress: 0,
        description: 'Major analytics enhancement release with new dashboard and filtering capabilities'
      }
    ];
  }

  private generateMilestones(): Milestone[] {
    return [
      {
        id: '1',
        name: 'Q1 2024 Launch',
        description: 'Launch of new product features',
        targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
        status: 'upcoming',
        dependencies: [],
        progress: 0
      }
    ];
  }
}

export const dataService = DataService.getInstance();
