import { 
  KPIData, 
  UserBehaviorData, 
  FeatureAdoptionData, 
  ConversionFunnelData, 
  ABTestResult, 
  CustomerFeedback, 
  FeatureRequest, 
  RoadmapItem, 
  Release, 
  Milestone 
} from '@/lib/types';

// Analytics Mock Data
export function generateKPIData(): KPIData[] {
  return [
    {
      id: '1',
      name: 'Total Users',
      value: 12543,
      unit: '',
      change: 12.5,
      changeType: 'increase',
      trend: [100, 120, 135, 128, 145, 150, 160]
    },
    {
      id: '2',
      name: 'Active Users',
      value: 8942,
      unit: '',
      change: 8.3,
      changeType: 'increase',
      trend: [80, 85, 90, 88, 92, 95, 98]
    },
    {
      id: '3',
      name: 'Feature Adoption',
      value: 78.5,
      unit: '%',
      change: 5.2,
      changeType: 'increase',
      trend: [70, 72, 75, 73, 76, 78, 80]
    },
    {
      id: '4',
      name: 'Response Time',
      value: 0.3,
      unit: 's',
      change: 15.2,
      changeType: 'decrease',
      trend: [0.5, 0.4, 0.35, 0.32, 0.3, 0.28, 0.25]
    }
  ];
}

export function generateUserBehaviorData(): UserBehaviorData[] {
  return [
    { date: '2024-01-01', users: 1200, sessions: 1800, pageViews: 5400 },
    { date: '2024-01-02', users: 1350, sessions: 2000, pageViews: 6000 },
    { date: '2024-01-03', users: 1100, sessions: 1650, pageViews: 4950 },
    { date: '2024-01-04', users: 1500, sessions: 2250, pageViews: 6750 },
    { date: '2024-01-05', users: 1400, sessions: 2100, pageViews: 6300 },
    { date: '2024-01-06', users: 1600, sessions: 2400, pageViews: 7200 },
    { date: '2024-01-07', users: 1300, sessions: 1950, pageViews: 5850 }
  ];
}

export function generateFeatureAdoptionData(): FeatureAdoptionData[] {
  return [
    { feature: 'Dashboard', adoptionRate: 85, users: 7500, trend: [70, 75, 80, 82, 85] },
    { feature: 'Analytics', adoptionRate: 65, users: 5800, trend: [50, 55, 60, 62, 65] },
    { feature: 'Reports', adoptionRate: 45, users: 4000, trend: [30, 35, 40, 42, 45] },
    { feature: 'Export', adoptionRate: 30, users: 2700, trend: [20, 25, 28, 29, 30] }
  ];
}

export function generateConversionFunnelData(): ConversionFunnelData[] {
  return [
    { stage: 'Visitors', count: 10000, conversionRate: 100 },
    { stage: 'Signups', count: 2500, conversionRate: 25 },
    { stage: 'Trial Users', count: 1500, conversionRate: 15 },
    { stage: 'Paid Users', count: 750, conversionRate: 7.5 }
  ];
}

export function generateABTestResults(): ABTestResult[] {
  return [
    {
      id: '1',
      name: 'Homepage CTA Button',
      variant: 'A',
      visitors: 5000,
      conversions: 250,
      conversionRate: 5.0,
      confidence: 95
    },
    {
      id: '1',
      name: 'Homepage CTA Button',
      variant: 'B',
      visitors: 5000,
      conversions: 300,
      conversionRate: 6.0,
      confidence: 95
    }
  ];
}

// Feedback Mock Data
export function generateCustomerFeedback(): CustomerFeedback[] {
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

export function generateFeatureRequests(): FeatureRequest[] {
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

// Roadmap Mock Data
export function generateRoadmapItems(): RoadmapItem[] {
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

export function generateReleases(): Release[] {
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

export function generateMilestones(): Milestone[] {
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

// Utility Functions
export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'critical':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'high':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function getPriorityIcon(priority: string): string {
  switch (priority) {
    case 'critical':
      return '🔥';
    case 'high':
      return '⚡';
    case 'medium':
      return '📋';
    case 'low':
      return '📝';
    default:
      return '📌';
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'in-progress':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'planned':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}






































