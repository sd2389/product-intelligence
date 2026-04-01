'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Lightbulb, 
  User, 
  Calendar, 
  TrendingUp, 
  Clock, 
  Users,
  Target,
  Zap,
  CheckCircle,
  MoreHorizontal
} from 'lucide-react';
import { FeatureRequest } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils/dateUtils';
import { getPriorityColor, getStatusColor } from '@/lib/data/mockData';

interface FeatureRequestCardProps {
  featureRequest: FeatureRequest;
  onVote?: (id: string) => void;
  onStatusChange?: (id: string, status: string) => void;
  className?: string;
}

export function FeatureRequestCard({ 
  featureRequest, 
  onVote, 
  onStatusChange, 
  className 
}: FeatureRequestCardProps) {
  const getMoscowIcon = (priority: string) => {
    switch (priority) {
      case 'must':
        return <Target className="w-4 h-4 text-red-600" />;
      case 'should':
        return <TrendingUp className="w-4 h-4 text-orange-600" />;
      case 'could':
        return <Lightbulb className="w-4 h-4 text-blue-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getMoscowColor = (priority: string) => {
    switch (priority) {
      case 'must':
        return 'bg-red-100 text-red-800';
      case 'should':
        return 'bg-orange-100 text-orange-800';
      case 'could':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRICEBarColor = (score: number) => {
    if (score >= 20) return 'bg-green-500';
    if (score >= 15) return 'bg-yellow-500';
    if (score >= 10) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-medium text-gray-900 mb-1">
              {featureRequest.title}
            </CardTitle>
            <p className="text-sm text-gray-600 line-clamp-2">
              {featureRequest.description}
            </p>
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* RICE Score */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">RICE Score</span>
              <span className="text-sm font-bold text-gray-900">
                {featureRequest.riceScore.score}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div className="text-center">
                <div className="font-medium">Reach</div>
                <div className="text-gray-600">{featureRequest.riceScore.reach}</div>
              </div>
              <div className="text-center">
                <div className="font-medium">Impact</div>
                <div className="text-gray-600">{featureRequest.riceScore.impact}</div>
              </div>
              <div className="text-center">
                <div className="font-medium">Confidence</div>
                <div className="text-gray-600">{featureRequest.riceScore.confidence}</div>
              </div>
              <div className="text-center">
                <div className="font-medium">Effort</div>
                <div className="text-gray-600">{featureRequest.riceScore.effort}</div>
              </div>
            </div>
            <div className="relative">
              <Progress 
                value={(featureRequest.riceScore.score / 25) * 100} 
                className="h-2"
              />
              <div 
                className={`absolute top-0 left-0 h-2 rounded-full ${getRICEBarColor(featureRequest.riceScore.score)}`}
                style={{ width: `${(featureRequest.riceScore.score / 25) * 100}%` }}
              />
            </div>
          </div>

          {/* Business Value & Effort */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <Zap className="w-3 h-3 text-yellow-600" />
                <span className="text-xs font-medium text-gray-700">Business Value</span>
              </div>
              <div className="flex items-center space-x-2">
                <Progress value={featureRequest.businessValue * 10} className="h-1 flex-1" />
                <span className="text-xs font-medium text-gray-900">
                  {featureRequest.businessValue}/10
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3 text-blue-600" />
                <span className="text-xs font-medium text-gray-700">Effort</span>
              </div>
              <div className="flex items-center space-x-2">
                <Progress value={featureRequest.estimatedEffort} className="h-1 flex-1" />
                <span className="text-xs font-medium text-gray-900">
                  {featureRequest.estimatedEffort} days
                </span>
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <User className="w-3 h-3" />
                <span>{featureRequest.customerName}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{formatRelativeTime(featureRequest.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{featureRequest.votes} votes</span>
            </div>
          </div>

          {/* Tags and Status */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <Badge className={getMoscowColor(featureRequest.moscowPriority)}>
                {getMoscowIcon(featureRequest.moscowPriority)}
                <span className="ml-1 capitalize">{featureRequest.moscowPriority}</span>
              </Badge>
              <Badge className={getStatusColor(featureRequest.status)}>
                {featureRequest.status}
              </Badge>
            </div>
            <div className="flex space-x-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onVote?.(featureRequest.id)}
              >
                <TrendingUp className="w-3 h-3 mr-1" />
                Vote
              </Button>
              {onStatusChange && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onStatusChange(featureRequest.id, 'planned')}
                  disabled={featureRequest.status === 'planned'}
                >
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Plan
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
