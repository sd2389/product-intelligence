'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { Container } from '@/components/shared/Container';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { FeedbackCard } from '@/components/feedback/FeedbackCard';
import { FeatureRequestCard } from '@/components/feedback/FeatureRequestCard';
import { FeedbackForm } from '@/components/feedback/FeedbackForm';
import { SentimentAnalysis } from '@/components/feedback/SentimentAnalysis';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  MessageSquare, 
  Lightbulb, 
  TrendingUp, 
  Filter, 
  Search,
  Plus,
  RefreshCw
} from 'lucide-react';
import { CustomerFeedback, FeatureRequest, CustomerPersona } from '@/lib/types';

interface FeedbackData {
  feedback: CustomerFeedback[];
  featureRequests: FeatureRequest[];
  personas: CustomerPersona[];
}

export default function FeedbackPage() {
  const [data, setData] = useState<FeedbackData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('feedback');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sentimentFilter, setSentimentFilter] = useState('all');

  const fetchFeedbackData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/feedback');
      const result = await response.json();
      
      if (result.success) {
        setData(result.data);
        setError(null);
      } else {
        setError(result.error || 'Failed to fetch feedback data');
      }
    } catch (err) {
      setError('Failed to fetch feedback data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbackData();
  }, []);

  const handleFeedbackSubmit = (formData: any) => {
    // Refresh data after new feedback submission
    fetchFeedbackData();
  };

  const handleStatusChange = (id: string, status: string) => {
    // In a real app, this would make an API call to update the status
    console.log(`Updating ${id} to ${status}`);
    // For now, just refresh the data
    fetchFeedbackData();
  };

  const handleVote = (id: string) => {
    // In a real app, this would make an API call to vote
    console.log(`Voting for ${id}`);
    // For now, just refresh the data
    fetchFeedbackData();
  };

  const filteredFeedback = data?.feedback.filter(item => {
    const matchesSearch = item.feedback.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesSentiment = sentimentFilter === 'all' || item.sentiment === sentimentFilter;
    return matchesSearch && matchesStatus && matchesSentiment;
  }) || [];

  const filteredFeatureRequests = data?.featureRequests.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  }) || [];

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <LoadingSpinner size="lg" className="mx-auto mb-4" />
            <p className="text-gray-600">Loading feedback data...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={fetchFeedbackData} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  if (!data) {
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
      <PageHeader
        title="Customer Feedback"
        description="Manage customer feedback, feature requests, and sentiment analysis"
      >
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <TrendingUp className="w-4 h-4 mr-2" />
            Analytics
          </Button>
          <Button variant="outline" size="sm" onClick={fetchFeedbackData}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </PageHeader>

      <Container className="py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="feedback" className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4" />
              <span>Feedback</span>
              <Badge variant="secondary">{data.feedback.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="requests" className="flex items-center space-x-2">
              <Lightbulb className="w-4 h-4" />
              <span>Feature Requests</span>
              <Badge variant="secondary">{data.featureRequests.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="sentiment" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Sentiment</span>
            </TabsTrigger>
            <TabsTrigger value="submit" className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Submit</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="feedback" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search feedback..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by sentiment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sentiment</SelectItem>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Feedback Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFeedback.map((feedback) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>

            {filteredFeedback.length === 0 && (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No feedback found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="requests" className="space-y-6">
            {/* Feature Requests */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFeatureRequests.map((request) => (
                <FeatureRequestCard
                  key={request.id}
                  featureRequest={request}
                  onVote={handleVote}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>

            {filteredFeatureRequests.length === 0 && (
              <div className="text-center py-12">
                <Lightbulb className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No feature requests found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="sentiment" className="space-y-6">
            <SentimentAnalysis feedback={data.feedback} />
          </TabsContent>

          <TabsContent value="submit" className="space-y-6">
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
          </TabsContent>
        </Tabs>
      </Container>
    </Layout>
  );
}







































