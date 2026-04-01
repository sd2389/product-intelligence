'use client';

import { useState, useEffect, useCallback } from 'react';
import { dataService } from '@/lib/services/dataService';
import { storage } from '@/lib/storage/localStorage';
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
} from '@/lib/types';

interface UseDataManagementReturn {
  // Analytics
  analyticsMetrics: AnalyticsMetric[];
  userBehaviorData: UserBehavior[];
  featureAdoptionData: FeatureAdoption[];
  conversionFunnelData: ConversionFunnel[];
  abTestData: ABTest[];
  
  // Feedback
  customerFeedback: CustomerFeedback[];
  featureRequests: FeatureRequest[];
  
  // Roadmap
  roadmapItems: RoadmapItem[];
  releases: Release[];
  milestones: Milestone[];
  
  // Loading states
  loading: {
    analytics: boolean;
    feedback: boolean;
    roadmap: boolean;
  };
  
  // Error states
  errors: {
    analytics: string | null;
    feedback: string | null;
    roadmap: string | null;
  };
  
  // Actions
  refreshData: (type?: 'analytics' | 'feedback' | 'roadmap' | 'all') => Promise<void>;
  updateAnalyticsMetric: (id: string, updates: Partial<AnalyticsMetric>) => Promise<void>;
  addCustomerFeedback: (feedback: Omit<CustomerFeedback, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateCustomerFeedback: (id: string, updates: Partial<CustomerFeedback>) => Promise<void>;
  deleteCustomerFeedback: (id: string) => Promise<void>;
  addFeatureRequest: (request: Omit<FeatureRequest, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateFeatureRequest: (id: string, updates: Partial<FeatureRequest>) => Promise<void>;
  deleteFeatureRequest: (id: string) => Promise<void>;
  addRoadmapItem: (item: Omit<RoadmapItem, 'id'>) => Promise<void>;
  updateRoadmapItem: (id: string, updates: Partial<RoadmapItem>) => Promise<void>;
  deleteRoadmapItem: (id: string) => Promise<void>;
  
  // Storage management
  clearAllData: () => void;
  getStorageStatus: () => { key: string; expiresAt: number; isExpired: boolean }[];
}

export function useDataManagement(): UseDataManagementReturn {
  // State
  const [analyticsMetrics, setAnalyticsMetrics] = useState<AnalyticsMetric[]>([]);
  const [userBehaviorData, setUserBehaviorData] = useState<UserBehavior[]>([]);
  const [featureAdoptionData, setFeatureAdoptionData] = useState<FeatureAdoption[]>([]);
  const [conversionFunnelData, setConversionFunnelData] = useState<ConversionFunnel[]>([]);
  const [abTestData, setABTestData] = useState<ABTest[]>([]);
  
  const [customerFeedback, setCustomerFeedback] = useState<CustomerFeedback[]>([]);
  const [featureRequests, setFeatureRequests] = useState<FeatureRequest[]>([]);
  
  const [roadmapItems, setRoadmapItems] = useState<RoadmapItem[]>([]);
  const [releases, setReleases] = useState<Release[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  
  const [loading, setLoading] = useState({
    analytics: false,
    feedback: false,
    roadmap: false,
  });
  
  const [errors, setErrors] = useState({
    analytics: null as string | null,
    feedback: null as string | null,
    roadmap: null as string | null,
  });

  // Load analytics data
  const loadAnalyticsData = useCallback(async () => {
    setLoading(prev => ({ ...prev, analytics: true }));
    setErrors(prev => ({ ...prev, analytics: null }));
    
    try {
      const [metrics, userBehavior, featureAdoption, conversionFunnel, abTests] = await Promise.all([
        dataService.getAnalyticsMetrics(),
        dataService.getUserBehaviorData(),
        dataService.getFeatureAdoptionData(),
        dataService.getConversionFunnelData(),
        dataService.getABTestData()
      ]);
      
      setAnalyticsMetrics(metrics);
      setUserBehaviorData(userBehavior);
      setFeatureAdoptionData(featureAdoption);
      setConversionFunnelData(conversionFunnel);
      setABTestData(abTests);
    } catch (error) {
      console.error('Error loading analytics data:', error);
      setErrors(prev => ({ ...prev, analytics: 'Failed to load analytics data' }));
    } finally {
      setLoading(prev => ({ ...prev, analytics: false }));
    }
  }, []);

  // Load feedback data
  const loadFeedbackData = useCallback(async () => {
    setLoading(prev => ({ ...prev, feedback: true }));
    setErrors(prev => ({ ...prev, feedback: null }));
    
    try {
      const [feedback, requests] = await Promise.all([
        dataService.getCustomerFeedback(),
        dataService.getFeatureRequests()
      ]);
      
      setCustomerFeedback(feedback);
      setFeatureRequests(requests);
    } catch (error) {
      console.error('Error loading feedback data:', error);
      setErrors(prev => ({ ...prev, feedback: 'Failed to load feedback data' }));
    } finally {
      setLoading(prev => ({ ...prev, feedback: false }));
    }
  }, []);

  // Load roadmap data
  const loadRoadmapData = useCallback(async () => {
    setLoading(prev => ({ ...prev, roadmap: true }));
    setErrors(prev => ({ ...prev, roadmap: null }));
    
    try {
      const [items, releasesData, milestonesData] = await Promise.all([
        dataService.getRoadmapItems(),
        dataService.getReleases(),
        dataService.getMilestones()
      ]);
      
      setRoadmapItems(items);
      setReleases(releasesData);
      setMilestones(milestonesData);
    } catch (error) {
      console.error('Error loading roadmap data:', error);
      setErrors(prev => ({ ...prev, roadmap: 'Failed to load roadmap data' }));
    } finally {
      setLoading(prev => ({ ...prev, roadmap: false }));
    }
  }, []);

  // Refresh data
  const refreshData = useCallback(async (type: 'analytics' | 'feedback' | 'roadmap' | 'all' = 'all') => {
    if (type === 'analytics' || type === 'all') {
      await loadAnalyticsData();
    }
    if (type === 'feedback' || type === 'all') {
      await loadFeedbackData();
    }
    if (type === 'roadmap' || type === 'all') {
      await loadRoadmapData();
    }
  }, [loadAnalyticsData, loadFeedbackData, loadRoadmapData]);

  // Analytics actions
  const updateAnalyticsMetric = useCallback(async (id: string, updates: Partial<AnalyticsMetric>) => {
    try {
      const updated = await dataService.updateAnalyticsMetric(id, updates);
      setAnalyticsMetrics(prev => prev.map(m => m.id === id ? updated : m));
    } catch (error) {
      console.error('Error updating analytics metric:', error);
      throw error;
    }
  }, []);

  // Feedback actions
  const addCustomerFeedback = useCallback(async (feedback: Omit<CustomerFeedback, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newFeedback = await dataService.addCustomerFeedback(feedback);
      setCustomerFeedback(prev => [newFeedback, ...prev]);
    } catch (error) {
      console.error('Error adding customer feedback:', error);
      throw error;
    }
  }, []);

  const updateCustomerFeedback = useCallback(async (id: string, updates: Partial<CustomerFeedback>) => {
    try {
      const updated = await dataService.updateCustomerFeedback(id, updates);
      setCustomerFeedback(prev => prev.map(f => f.id === id ? updated : f));
    } catch (error) {
      console.error('Error updating customer feedback:', error);
      throw error;
    }
  }, []);

  const deleteCustomerFeedback = useCallback(async (id: string) => {
    try {
      await dataService.deleteCustomerFeedback(id);
      setCustomerFeedback(prev => prev.filter(f => f.id !== id));
    } catch (error) {
      console.error('Error deleting customer feedback:', error);
      throw error;
    }
  }, []);

  const addFeatureRequest = useCallback(async (request: Omit<FeatureRequest, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newRequest = await dataService.addFeatureRequest(request);
      setFeatureRequests(prev => [newRequest, ...prev]);
    } catch (error) {
      console.error('Error adding feature request:', error);
      throw error;
    }
  }, []);

  const updateFeatureRequest = useCallback(async (id: string, updates: Partial<FeatureRequest>) => {
    try {
      const updated = await dataService.updateFeatureRequest(id, updates);
      setFeatureRequests(prev => prev.map(r => r.id === id ? updated : r));
    } catch (error) {
      console.error('Error updating feature request:', error);
      throw error;
    }
  }, []);

  const deleteFeatureRequest = useCallback(async (id: string) => {
    try {
      await dataService.deleteFeatureRequest(id);
      setFeatureRequests(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      console.error('Error deleting feature request:', error);
      throw error;
    }
  }, []);

  // Roadmap actions
  const addRoadmapItem = useCallback(async (item: Omit<RoadmapItem, 'id'>) => {
    try {
      const newItem = await dataService.addRoadmapItem(item);
      setRoadmapItems(prev => [newItem, ...prev]);
    } catch (error) {
      console.error('Error adding roadmap item:', error);
      throw error;
    }
  }, []);

  const updateRoadmapItem = useCallback(async (id: string, updates: Partial<RoadmapItem>) => {
    try {
      const updated = await dataService.updateRoadmapItem(id, updates);
      setRoadmapItems(prev => prev.map(i => i.id === id ? updated : i));
    } catch (error) {
      console.error('Error updating roadmap item:', error);
      throw error;
    }
  }, []);

  const deleteRoadmapItem = useCallback(async (id: string) => {
    try {
      await dataService.deleteRoadmapItem(id);
      setRoadmapItems(prev => prev.filter(i => i.id !== id));
    } catch (error) {
      console.error('Error deleting roadmap item:', error);
      throw error;
    }
  }, []);

  // Storage management
  const clearAllData = useCallback(() => {
    storage.clear();
    setAnalyticsMetrics([]);
    setUserBehaviorData([]);
    setFeatureAdoptionData([]);
    setConversionFunnelData([]);
    setABTestData([]);
    setCustomerFeedback([]);
    setFeatureRequests([]);
    setRoadmapItems([]);
    setReleases([]);
    setMilestones([]);
  }, []);

  const getStorageStatus = useCallback(() => {
    return storage.getStatus();
  }, []);

  // Load data on mount
  useEffect(() => {
    loadAnalyticsData();
    loadFeedbackData();
    loadRoadmapData();
  }, [loadAnalyticsData, loadFeedbackData, loadRoadmapData]);

  // Subscribe to storage changes
  useEffect(() => {
    const unsubscribeAnalytics = storage.subscribe('analytics_metrics', (data: AnalyticsMetric[] | null) => {
      if (data) setAnalyticsMetrics(data);
    });
    
    const unsubscribeFeedback = storage.subscribe('customer_feedback', (data: CustomerFeedback[] | null) => {
      if (data) setCustomerFeedback(data);
    });
    
    const unsubscribeFeatureRequests = storage.subscribe('feature_requests', (data: FeatureRequest[] | null) => {
      if (data) setFeatureRequests(data);
    });
    
    const unsubscribeRoadmap = storage.subscribe('roadmap_items', (data: RoadmapItem[] | null) => {
      if (data) setRoadmapItems(data);
    });

    return () => {
      unsubscribeAnalytics();
      unsubscribeFeedback();
      unsubscribeFeatureRequests();
      unsubscribeRoadmap();
    };
  }, []);

  return {
    // Data
    analyticsMetrics,
    userBehaviorData,
    featureAdoptionData,
    conversionFunnelData,
    abTestData,
    customerFeedback,
    featureRequests,
    roadmapItems,
    releases,
    milestones,
    
    // States
    loading,
    errors,
    
    // Actions
    refreshData,
    updateAnalyticsMetric,
    addCustomerFeedback,
    updateCustomerFeedback,
    deleteCustomerFeedback,
    addFeatureRequest,
    updateFeatureRequest,
    deleteFeatureRequest,
    addRoadmapItem,
    updateRoadmapItem,
    deleteRoadmapItem,
    
    // Storage
    clearAllData,
    getStorageStatus,
  };
}
