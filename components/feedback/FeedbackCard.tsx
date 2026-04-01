'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  User, 
  Calendar, 
  Tag, 
  ThumbsUp, 
  ThumbsDown, 
  Minus,
  MoreHorizontal
} from 'lucide-react';
import { CustomerFeedback } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils/dateUtils';
import { getPriorityColor, getStatusColor } from '@/lib/data/mockData';

interface FeedbackCardProps {
  feedback: CustomerFeedback;
  onStatusChange?: (id: string, status: string) => void;
  className?: string;
}

export function FeedbackCard({ feedback, onStatusChange, className }: FeedbackCardProps) {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <ThumbsUp className="w-4 h-4 text-green-600" />;
      case 'negative':
        return <ThumbsDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-sm font-medium text-gray-900">
                {feedback.customerName}
              </CardTitle>
              <p className="text-xs text-gray-500">{feedback.email}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <p className="text-sm text-gray-700 leading-relaxed">
            {feedback.feedback}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getSentimentColor(feedback.sentiment)}`}>
                {getSentimentIcon(feedback.sentiment)}
                <span className="capitalize">{feedback.sentiment}</span>
              </div>
              <Badge variant="outline" className="text-xs">
                <Tag className="w-3 h-3 mr-1" />
                {feedback.category}
              </Badge>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              <span>{formatRelativeTime(feedback.createdAt)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <Badge className={getPriorityColor(feedback.priority)}>
                {feedback.priority}
              </Badge>
              <Badge className={getStatusColor(feedback.status)}>
                {feedback.status}
              </Badge>
            </div>
            {onStatusChange && (
              <div className="flex space-x-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onStatusChange(feedback.id, 'reviewed')}
                  disabled={feedback.status === 'reviewed'}
                >
                  Review
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onStatusChange(feedback.id, 'in-progress')}
                  disabled={feedback.status === 'in-progress'}
                >
                  Start
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onStatusChange(feedback.id, 'resolved')}
                  disabled={feedback.status === 'resolved'}
                >
                  Resolve
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
