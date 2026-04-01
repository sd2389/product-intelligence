'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  User, 
  Target, 
  Clock, 
  CheckCircle, 
  Circle, 
  AlertCircle,
  XCircle,
  MoreHorizontal,
  ArrowRight
} from 'lucide-react';
import { RoadmapItem as RoadmapItemType } from '@/lib/types';
import { formatDate } from '@/lib/utils/dateUtils';
import { getPriorityColor, getStatusColor } from '@/lib/data/mockData';

interface RoadmapItemProps {
  item: RoadmapItemType;
  onStatusChange?: (id: string, status: string) => void;
  onProgressUpdate?: (id: string, progress: number) => void;
  className?: string;
}

export function RoadmapItem({ 
  item, 
  onStatusChange, 
  onProgressUpdate, 
  className 
}: RoadmapItemProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in-progress':
        return <Circle className="w-4 h-4 text-blue-600" />;
      case 'planned':
        return <Target className="w-4 h-4 text-gray-600" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'planned':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'high':
        return <Target className="w-4 h-4 text-orange-600" />;
      case 'medium':
        return <Circle className="w-4 h-4 text-yellow-600" />;
      default:
        return <Circle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return 'bg-green-500';
    if (progress >= 75) return 'bg-blue-500';
    if (progress >= 50) return 'bg-yellow-500';
    if (progress >= 25) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const isOverdue = item.endDate && new Date(item.endDate) < new Date() && item.status !== 'completed';
  const isUpcoming = item.startDate && new Date(item.startDate) > new Date();

  return (
    <Card className={`${className} ${isOverdue ? 'border-red-200 bg-red-50' : ''} ${isUpcoming ? 'border-blue-200 bg-blue-50' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-medium text-gray-900 mb-1">
              {item.title}
            </CardTitle>
            <p className="text-sm text-gray-600 line-clamp-2">
              {item.description}
            </p>
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-medium text-gray-900">
                {item.progress}%
              </span>
            </div>
            <div className="relative">
              <Progress value={item.progress} className="h-2" />
              <div 
                className={`absolute top-0 left-0 h-2 rounded-full ${getProgressColor(item.progress)}`}
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>

          {/* Business Value & Effort */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <Target className="w-3 h-3 text-green-600" />
                <span className="text-xs font-medium text-gray-700">Business Value</span>
              </div>
              <div className="flex items-center space-x-2">
                <Progress value={item.businessValue * 10} className="h-1 flex-1" />
                <span className="text-xs font-medium text-gray-900">
                  {item.businessValue}/10
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3 text-blue-600" />
                <span className="text-xs font-medium text-gray-700">Effort</span>
              </div>
              <div className="flex items-center space-x-2">
                <Progress value={item.effort} className="h-1 flex-1" />
                <span className="text-xs font-medium text-gray-900">
                  {item.effort} days
                </span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          {(item.startDate || item.endDate) && (
            <div className="space-y-2">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3 text-gray-600" />
                <span className="text-xs font-medium text-gray-700">Timeline</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                {item.startDate && (
                  <span>Start: {formatDate(item.startDate)}</span>
                )}
                {item.startDate && item.endDate && (
                  <ArrowRight className="w-3 h-3" />
                )}
                {item.endDate && (
                  <span>End: {formatDate(item.endDate)}</span>
                )}
              </div>
            </div>
          )}

          {/* Assignee */}
          {item.assignee && (
            <div className="flex items-center space-x-2">
              <User className="w-3 h-3 text-gray-600" />
              <span className="text-xs text-gray-600">Assigned to</span>
              <span className="text-xs font-medium text-gray-900">{item.assignee}</span>
            </div>
          )}

          {/* Tags */}
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Status and Priority */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <Badge className={getStatusColor(item.status)}>
                {getStatusIcon(item.status)}
                <span className="ml-1 capitalize">{item.status}</span>
              </Badge>
              <Badge className={getPriorityColor(item.priority)}>
                {getPriorityIcon(item.priority)}
                <span className="ml-1 capitalize">{item.priority}</span>
              </Badge>
            </div>
            {onStatusChange && (
              <div className="flex space-x-1">
                {item.status === 'planned' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onStatusChange(item.id, 'in-progress')}
                  >
                    Start
                  </Button>
                )}
                {item.status === 'in-progress' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onStatusChange(item.id, 'completed')}
                  >
                    Complete
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Overdue Warning */}
          {isOverdue && (
            <div className="flex items-center space-x-2 text-red-600 text-xs">
              <AlertCircle className="w-3 h-3" />
              <span>Overdue</span>
            </div>
          )}

          {/* Upcoming Warning */}
          {isUpcoming && (
            <div className="flex items-center space-x-2 text-blue-600 text-xs">
              <Clock className="w-3 h-3" />
              <span>Upcoming</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
