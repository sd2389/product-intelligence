'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { Container } from '@/components/shared/Container';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
// import { DataManagement } from '@/components/shared/DataManagement';
import { KPICard } from '@/components/analytics/KPICard';
import { UserBehaviorChart } from '@/components/analytics/UserBehaviorChart';
import { FeatureAdoptionChart } from '@/components/analytics/FeatureAdoptionChart';
import { ConversionFunnelChart } from '@/components/analytics/ConversionFunnelChart';
import { ABTestResults } from '@/components/analytics/ABTestResults';
import { AnimatedButton } from '@/components/ui/AnimatedButton';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { RefreshCw, Download, Filter, TrendingUp, Users, Target, Database } from 'lucide-react';
import { 
  AnalyticsMetric, 
  UserBehavior, 
  FeatureAdoption, 
  ConversionFunnel, 
  ABTest
} from '@/lib/types';

interface AnalyticsData {
  metrics: AnalyticsMetric[];
  userBehavior: UserBehavior[];
  featureAdoption: FeatureAdoption[];
  conversionFunnel: ConversionFunnel[];
  abTests: ABTest[];
  kpis: {
    totalUsers: number;
    activeUsers: number;
    featureAdoption: number;
  };
}

export default function DashboardPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/analytics');
        const result = await response.json();
        
        if (result.success) {
          setAnalyticsData(result.data);
        } else {
          setError(result.error || 'Failed to load analytics data');
        }
      } catch (err) {
        setError('Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const refreshData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/analytics');
      const result = await response.json();
      
      if (result.success) {
        setAnalyticsData(result.data);
      } else {
        setError(result.error || 'Failed to load analytics data');
      }
    } catch (err) {
      setError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const [showDataManagement, setShowDataManagement] = useState(false);

  if (loading) {
    return (
      <Layout>
        <AnimatedBackground variant="particles" intensity="medium">
          <div className="flex items-center justify-center min-h-96">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="mx-auto mb-4"
              >
                <LoadingSpinner size="lg" />
              </motion.div>
              <motion.p
                className="text-gray-600"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Loading analytics data...
              </motion.p>
            </motion.div>
          </div>
        </AnimatedBackground>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={refreshData} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  if (!analyticsData) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <p className="text-gray-600">No data available</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <AnimatedBackground variant="gradient" intensity="low">
        <PageHeader
          title="Analytics Dashboard"
          description="Comprehensive insights into user behavior, feature adoption, and product performance"
        >
          <motion.div
            className="flex space-x-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <Button variant="outline" size="sm" onClick={refreshData}>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowDataManagement(!showDataManagement)}
              >
                <Database className="w-4 h-4 mr-2" />
                Data
              </Button>
            </motion.div>
          </motion.div>
        </PageHeader>

        <Container className="py-8">
              {/* Data Management Panel - Temporarily disabled */}
              {false && showDataManagement && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mb-8"
                >
                  <div>Data Management Panel</div>
                </motion.div>
              )}

              {/* KPI Cards */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                {analyticsData.metrics.map((metric, index) => (
                  <KPICard 
                    key={metric.id} 
                    metric={metric} 
                    delay={index * 0.1}
                    animated={true}
                  />
                ))}
              </motion.div>

              {/* Charts Grid */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <UserBehaviorChart data={analyticsData.userBehavior} delay={0.5} />
                <FeatureAdoptionChart data={analyticsData.featureAdoption} delay={0.6} />
              </motion.div>

              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <ConversionFunnelChart data={analyticsData.conversionFunnel} delay={0.7} />
                <ABTestResults data={analyticsData.abTests} delay={0.8} />
              </motion.div>

          {/* Summary Stats */}
          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-8 shadow-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <motion.h3
              className="text-2xl font-bold text-gray-900 mb-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              Key Performance Indicators
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      <AnimatedCounter
                        value={analyticsData.kpis.totalUsers}
                        duration={2}
                        delay={1.1}
                        className="text-4xl font-bold"
                      />
                    </div>
                <div className="text-sm text-gray-600 font-medium">Total Users</div>
              </motion.div>
              
              <motion.div
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4 group-hover:bg-green-200 transition-colors">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      <AnimatedCounter
                        value={analyticsData.kpis.activeUsers}
                        duration={2}
                        delay={1.2}
                        className="text-4xl font-bold"
                      />
                    </div>
                <div className="text-sm text-gray-600 font-medium">Active Users</div>
              </motion.div>
              
              <motion.div
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4 group-hover:bg-purple-200 transition-colors">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                    <div className="text-4xl font-bold text-purple-600 mb-2">
                      <AnimatedCounter
                        value={analyticsData.kpis.featureAdoption}
                        duration={2}
                        delay={1.3}
                        suffix="%"
                        className="text-4xl font-bold"
                      />
                    </div>
                <div className="text-sm text-gray-600 font-medium">Feature Adoption</div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </AnimatedBackground>
    </Layout>
  );
}
