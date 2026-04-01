'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Database, 
  Trash2, 
  RefreshCw, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  HardDrive,
  Calendar
} from 'lucide-react';
import { storage } from '@/lib/storage/localStorage';
import { useDataManagement } from '@/hooks/useDataManagement';

interface StorageStatus {
  key: string;
  expiresAt: number;
  isExpired: boolean;
}

export function DataManagement() {
  const { clearAllData, refreshData } = useDataManagement();
  const [storageStatus, setStorageStatus] = useState<StorageStatus[]>([]);
  const [isClearing, setIsClearing] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const updateStatus = () => {
      const status = storage.getStatus();
      setStorageStatus(status);
    };

    updateStatus();
    const interval = setInterval(updateStatus, 1000); // Update every second

    return () => clearInterval(interval);
  }, []);

  const handleClearAllData = async () => {
    setIsClearing(true);
    try {
      clearAllData();
      setStorageStatus([]);
    } finally {
      setIsClearing(false);
    }
  };

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    try {
      await refreshData('all');
    } finally {
      setIsRefreshing(false);
    }
  };

  const getTimeUntilExpiry = (expiresAt: number) => {
    const now = Date.now();
    const timeLeft = expiresAt - now;
    
    if (timeLeft <= 0) return 'Expired';
    
    const hours = Math.floor(timeLeft / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getExpiryProgress = (expiresAt: number) => {
    const now = Date.now();
    const totalTime = 6 * 60 * 60 * 1000; // 6 hours in milliseconds
    const timeLeft = expiresAt - now;
    
    if (timeLeft <= 0) return 0;
    
    return Math.max(0, Math.min(100, (timeLeft / totalTime) * 100));
  };

  const totalItems = storageStatus.length;
  const expiredItems = storageStatus.filter(item => item.isExpired).length;
  const activeItems = totalItems - expiredItems;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-blue-600" />
            <CardTitle>Data Management</CardTitle>
          </div>
          <Badge variant="outline" className="flex items-center space-x-1">
            <HardDrive className="h-3 w-3" />
            <span>Local Storage</span>
          </Badge>
        </div>
        <CardDescription>
          Manage your local data storage. Data automatically expires after 6 hours.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Storage Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center p-4 bg-blue-50 rounded-lg"
          >
            <div className="text-2xl font-bold text-blue-600">{totalItems}</div>
            <div className="text-sm text-blue-600">Total Items</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center p-4 bg-green-50 rounded-lg"
          >
            <div className="text-2xl font-bold text-green-600">{activeItems}</div>
            <div className="text-sm text-green-600">Active Items</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center p-4 bg-red-50 rounded-lg"
          >
            <div className="text-2xl font-bold text-red-600">{expiredItems}</div>
            <div className="text-sm text-red-600">Expired Items</div>
          </motion.div>
        </div>

        {/* Storage Items */}
        {storageStatus.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-sm text-gray-700">Storage Items</h4>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {storageStatus.map((item, index) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {item.isExpired ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    <div>
                      <div className="font-medium text-sm capitalize">
                        {item.key.replace(/_/g, ' ')}
                      </div>
                      <div className="text-xs text-gray-500">
                        Expires: {new Date(item.expiresAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {getTimeUntilExpiry(item.expiresAt)}
                      </div>
                      <div className="w-20">
                        <Progress 
                          value={getExpiryProgress(item.expiresAt)} 
                          className="h-1"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={handleRefreshData}
            disabled={isRefreshing}
            variant="outline"
            className="flex-1"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
          </Button>
          
          <Button
            onClick={handleClearAllData}
            disabled={isClearing || totalItems === 0}
            variant="destructive"
            className="flex-1"
          >
            <Trash2 className={`h-4 w-4 mr-2 ${isClearing ? 'animate-pulse' : ''}`} />
            {isClearing ? 'Clearing...' : 'Clear All Data'}
          </Button>
        </div>

        {/* Info */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-start space-x-2">
            <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium">Auto-Expiry Notice</p>
              <p className="text-blue-600">
                All data automatically expires after 6 hours to ensure fresh data for testing. 
                This helps demonstrate the platform's data management capabilities.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}







































