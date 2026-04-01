'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  Circle, 
  AlertCircle,
  XCircle,
  ArrowRight
} from 'lucide-react';
import { RoadmapItem, Release, Milestone } from '@/lib/types';
import { formatDate } from '@/lib/utils/dateUtils';
import { getStatusColor } from '@/lib/data/mockData';

interface RoadmapTimelineProps {
  items: RoadmapItem[];
  releases: Release[];
  milestones: Milestone[];
  className?: string;
}

export function RoadmapTimeline({ items, releases, milestones, className }: RoadmapTimelineProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in-progress':
        return <Circle className="w-4 h-4 text-blue-600" />;
      case 'planned':
        return <Clock className="w-4 h-4 text-gray-600" />;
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

  const getMilestoneStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in-progress':
        return <Circle className="w-4 h-4 text-blue-600" />;
      case 'upcoming':
        return <Clock className="w-4 h-4 text-gray-600" />;
      case 'overdue':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getMilestoneStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'upcoming':
        return 'bg-gray-100 text-gray-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Sort items by start date
  const sortedItems = [...items].sort((a, b) => {
    if (!a.startDate && !b.startDate) return 0;
    if (!a.startDate) return 1;
    if (!b.startDate) return -1;
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
  });

  // Group items by quarter
  const groupByQuarter = (items: RoadmapItem[]) => {
    const quarters: Record<string, RoadmapItem[]> = {};
    
    items.forEach(item => {
      if (item.startDate) {
        const date = new Date(item.startDate);
        const quarter = `Q${Math.ceil((date.getMonth() + 1) / 3)} ${date.getFullYear()}`;
        if (!quarters[quarter]) quarters[quarter] = [];
        quarters[quarter].push(item);
      } else {
        if (!quarters['No Date']) quarters['No Date'] = [];
        quarters['No Date'].push(item);
      }
    });
    
    return quarters;
  };

  const quarterGroups = groupByQuarter(sortedItems);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Product Roadmap Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {/* Releases */}
          {releases.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Releases</h3>
              <div className="space-y-3">
                {releases.map((release) => (
                  <div key={release.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">{release.name}</h4>
                        <p className="text-sm text-gray-600">Version {release.version}</p>
                      </div>
                      <Badge className={getStatusColor(release.status)}>
                        {getStatusIcon(release.status)}
                        <span className="ml-1 capitalize">{release.status}</span>
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{release.progress}%</span>
                      </div>
                      <Progress value={release.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{formatDate(release.startDate)}</span>
                        <ArrowRight className="w-3 h-3" />
                        <span>{formatDate(release.endDate)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Milestones */}
          {milestones.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Milestones</h3>
              <div className="space-y-3">
                {milestones.map((milestone) => (
                  <div key={milestone.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">{milestone.name}</h4>
                        <p className="text-sm text-gray-600">{milestone.description}</p>
                      </div>
                      <Badge className={getMilestoneStatusColor(milestone.status)}>
                        {getMilestoneStatusIcon(milestone.status)}
                        <span className="ml-1 capitalize">{milestone.status}</span>
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{milestone.progress}%</span>
                      </div>
                      <Progress value={milestone.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Target: {formatDate(milestone.targetDate)}</span>
                        {milestone.dependencies.length > 0 && (
                          <span>{milestone.dependencies.length} dependencies</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Roadmap Items by Quarter */}
          {Object.entries(quarterGroups).map(([quarter, quarterItems]) => (
            <div key={quarter} className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">{quarter}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {quarterItems.map((item) => (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{item.title}</h4>
                      <Badge className={getStatusColor(item.status)}>
                        {getStatusIcon(item.status)}
                        <span className="ml-1 capitalize">{item.status}</span>
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{item.progress}%</span>
                      </div>
                      <Progress value={item.progress} className="h-1" />
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span className="capitalize">{item.priority}</span>
                        <span>{item.effort} days</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
