'use client';

interface StorageItem<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

const STORAGE_PREFIX = 'product_intelligence_';
const EXPIRY_HOURS = 6;
const EXPIRY_MS = EXPIRY_HOURS * 60 * 60 * 1000;

export class LocalStorageManager {
  private static instance: LocalStorageManager;
  private listeners: Map<string, Set<(data: any) => void>> = new Map();

  static getInstance(): LocalStorageManager {
    if (!LocalStorageManager.instance) {
      LocalStorageManager.instance = new LocalStorageManager();
    }
    return LocalStorageManager.instance;
  }

  private getKey(key: string): string {
    return `${STORAGE_PREFIX}${key}`;
  }

  private isExpired(item: StorageItem<any>): boolean {
    return Date.now() > item.expiresAt;
  }

  private createStorageItem<T>(data: T): StorageItem<T> {
    const now = Date.now();
    return {
      data,
      timestamp: now,
      expiresAt: now + EXPIRY_MS,
    };
  }

  set<T>(key: string, data: T): void {
    if (typeof window === 'undefined') return;
    
    try {
      const storageItem = this.createStorageItem(data);
      const serialized = JSON.stringify(storageItem);
      localStorage.setItem(this.getKey(key), serialized);
      this.notifyListeners(key, data);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  get<T>(key: string): T | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const item = localStorage.getItem(this.getKey(key));
      if (!item) return null;

      const storageItem: StorageItem<T> = JSON.parse(item);
      
      if (this.isExpired(storageItem)) {
        this.remove(key);
        return null;
      }

      return storageItem.data;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  remove(key: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(this.getKey(key));
      this.notifyListeners(key, null);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }

  clear(): void {
    if (typeof window === 'undefined') return;
    
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(STORAGE_PREFIX)) {
          localStorage.removeItem(key);
        }
      });
      this.notifyListeners('*', null);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  subscribe<T>(key: string, callback: (data: T | null) => void): () => void {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set());
    }
    
    this.listeners.get(key)!.add(callback);
    
    // Return unsubscribe function
    return () => {
      const listeners = this.listeners.get(key);
      if (listeners) {
        listeners.delete(callback);
        if (listeners.size === 0) {
          this.listeners.delete(key);
        }
      }
    };
  }

  private notifyListeners(key: string, data: any): void {
    // Notify specific key listeners
    const keyListeners = this.listeners.get(key);
    if (keyListeners) {
      keyListeners.forEach(callback => callback(data));
    }

    // Notify wildcard listeners
    const wildcardListeners = this.listeners.get('*');
    if (wildcardListeners) {
      wildcardListeners.forEach(callback => callback(data));
    }
  }

  // Clean up expired items
  cleanup(): void {
    if (typeof window === 'undefined') return;
    
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(STORAGE_PREFIX)) {
          const item = localStorage.getItem(key);
          if (item) {
            try {
              const storageItem: StorageItem<any> = JSON.parse(item);
              if (this.isExpired(storageItem)) {
                localStorage.removeItem(key);
              }
            } catch (error) {
              // Remove corrupted items
              localStorage.removeItem(key);
            }
          }
        }
      });
    } catch (error) {
      console.error('Error cleaning up localStorage:', error);
    }
  }

  // Get all keys with their expiry status
  getStatus(): { key: string; expiresAt: number; isExpired: boolean }[] {
    if (typeof window === 'undefined') return [];
    
    const status: { key: string; expiresAt: number; isExpired: boolean }[] = [];
    
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(STORAGE_PREFIX)) {
          const item = localStorage.getItem(key);
          if (item) {
            try {
              const storageItem: StorageItem<any> = JSON.parse(item);
              status.push({
                key: key.replace(STORAGE_PREFIX, ''),
                expiresAt: storageItem.expiresAt,
                isExpired: this.isExpired(storageItem),
              });
            } catch (error) {
              // Skip corrupted items
            }
          }
        }
      });
    } catch (error) {
      console.error('Error getting localStorage status:', error);
    }
    
    return status;
  }
}

// Export singleton instance
export const storage = LocalStorageManager.getInstance();

// Auto-cleanup on page load
if (typeof window !== 'undefined') {
  storage.cleanup();
  
  // Cleanup every hour
  setInterval(() => {
    storage.cleanup();
  }, 60 * 60 * 1000);
}







































