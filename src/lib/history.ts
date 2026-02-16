/**
 * History management for undo/redo functionality
 * Maintains a stack of states for navigation
 */

export interface HistoryState<T> {
  data: T;
  timestamp: number;
  description?: string;
}

export interface HistoryOptions<T> {
  maxSize?: number;
  maxSizeMobile?: number; // Smaller history for mobile
  onStateChange?: (canUndo: boolean, canRedo: boolean) => void;
  serializer?: (data: T) => string;
  deserializer?: (serialized: string) => T;
}

/**
 * History manager class for undo/redo operations
 */
export class HistoryManager<T> {
  private past: HistoryState<T>[] = [];
  private present: HistoryState<T> | null = null;
  private future: HistoryState<T>[] = [];
  private maxSize: number;
  private onStateChange?: (canUndo: boolean, canRedo: boolean) => void;
  private serializer?: (data: T) => string;
  private deserializer?: (serialized: string) => T;

  constructor(options: HistoryOptions<T> = {}) {
    this.maxSize = this.determineMaxSize(options);
    this.onStateChange = options.onStateChange;
    this.serializer = options.serializer;
    this.deserializer = options.deserializer;
  }

  /**
   * Determine max history size based on device type
   */
  private determineMaxSize(options: HistoryOptions<T>): number {
    // Detect mobile device
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    if (isMobile && options.maxSizeMobile) {
      return options.maxSizeMobile;
    }

    return options.maxSize || 50; // Default to 50 states
  }

  /**
   * Initialize history with initial state
   */
  initialize(initialState: T, description?: string): void {
    this.present = {
      data: this.cloneData(initialState),
      timestamp: Date.now(),
      description,
    };
    this.past = [];
    this.future = [];
    this.notifyStateChange();
  }

  /**
   * Push new state to history
   */
  push(newState: T, description?: string): void {
    if (!this.present) {
      this.initialize(newState, description);
      return;
    }

    // Add current state to past
    this.past.push(this.present);

    // Limit past size
    if (this.past.length > this.maxSize) {
      this.past.shift();
    }

    // Set new present state
    this.present = {
      data: this.cloneData(newState),
      timestamp: Date.now(),
      description,
    };

    // Clear future when new action is taken
    this.future = [];

    this.notifyStateChange();
  }

  /**
   * Undo to previous state
   */
  undo(): T | null {
    if (!this.canUndo()) {
      return null;
    }

    // Move present to future
    if (this.present) {
      this.future.unshift(this.present);
    }

    // Get last state from past
    const previous = this.past.pop();
    if (previous) {
      this.present = previous;
      this.notifyStateChange();
      return this.cloneData(previous.data);
    }

    return null;
  }

  /**
   * Redo to next state
   */
  redo(): T | null {
    if (!this.canRedo()) {
      return null;
    }

    // Move present to past
    if (this.present) {
      this.past.push(this.present);
    }

    // Get first state from future
    const next = this.future.shift();
    if (next) {
      this.present = next;
      this.notifyStateChange();
      return this.cloneData(next.data);
    }

    return null;
  }

  /**
   * Get current state
   */
  getCurrentState(): T | null {
    return this.present ? this.cloneData(this.present.data) : null;
  }

  /**
   * Check if undo is available
   */
  canUndo(): boolean {
    return this.past.length > 0;
  }

  /**
   * Check if redo is available
   */
  canRedo(): boolean {
    return this.future.length > 0;
  }

  /**
   * Get history length
   */
  getHistoryLength(): { past: number; future: number } {
    return {
      past: this.past.length,
      future: this.future.length,
    };
  }

  /**
   * Get all history states
   */
  getHistory(): HistoryState<T>[] {
    return [...this.past, this.present, ...this.future].filter(
      (state): state is HistoryState<T> => state !== null
    );
  }

  /**
   * Clear all history
   */
  clear(): void {
    this.past = [];
    this.present = null;
    this.future = [];
    this.notifyStateChange();
  }

  /**
   * Jump to specific state in history
   */
  jumpToState(index: number): T | null {
    const allStates = this.getHistory();

    if (index < 0 || index >= allStates.length) {
      return null;
    }

    const targetState = allStates[index];
    const targetIndex = this.past.indexOf(targetState);

    if (targetIndex !== -1) {
      // Jumping back in history
      const statesToMove = this.past.slice(targetIndex + 1);
      if (this.present) {
        statesToMove.push(this.present);
      }
      this.future = [...statesToMove, ...this.future];
      this.past = this.past.slice(0, targetIndex + 1);
    } else {
      // Jumping forward in history
      const futureIndex = this.future.indexOf(targetState);
      if (futureIndex !== -1) {
        const statesToMove = this.future.slice(0, futureIndex);
        if (this.present) {
          this.past.push(this.present);
        }
        this.past.push(...statesToMove);
        this.future = this.future.slice(futureIndex + 1);
      }
    }

    this.present = targetState;
    this.notifyStateChange();
    return this.cloneData(targetState.data);
  }

  /**
   * Clone data to prevent reference issues
   */
  private cloneData(data: T): T {
    // If custom serializer/deserializer is provided, use it
    if (this.serializer && this.deserializer) {
      try {
        const serialized = this.serializer(data);
        return this.deserializer(serialized);
      } catch (error) {
        console.error('Error using custom serializer:', error);
      }
    }

    // Default deep clone
    return JSON.parse(JSON.stringify(data));
  }

  /**
   * Notify state change listeners
   */
  private notifyStateChange(): void {
    if (this.onStateChange) {
      this.onStateChange(this.canUndo(), this.canRedo());
    }
  }

  /**
   * Serialize history to JSON
   */
  serialize(): string {
    const history = {
      past: this.past,
      present: this.present,
      future: this.future,
    };

    return JSON.stringify(history);
  }

  /**
   * Deserialize history from JSON
   */
  deserialize(serialized: string): void {
    try {
      const history = JSON.parse(serialized);
      this.past = history.past || [];
      this.present = history.present;
      this.future = history.future || [];
      this.notifyStateChange();
    } catch (error) {
      console.error('Error deserializing history:', error);
    }
  }

  /**
   * Get statistics about history usage
   */
  getStatistics(): {
    totalStates: number;
    oldestState: number | null;
    newestState: number | null;
    memoryUsageEstimate: string;
  } {
    const allStates = this.getHistory();
    const timestamps = allStates.map((s) => s.timestamp);
    const totalBytes = JSON.stringify(allStates).length;

    return {
      totalStates: allStates.length,
      oldestState: timestamps.length > 0 ? Math.min(...timestamps) : null,
      newestState: timestamps.length > 0 ? Math.max(...timestamps) : null,
      memoryUsageEstimate: this.formatBytes(totalBytes),
    };
  }

  /**
   * Format bytes to human-readable size
   */
  private formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${Math.round(bytes / (1024 * 1024))} MB`;
  }
}

/**
 * React hook for history management
 */
export function useHistoryManager<T>(
  initialState: T,
  options?: HistoryOptions<T>
) {
  const historyManager = new HistoryManager<T>(options);

  // Initialize with initial state
  if (initialState !== undefined) {
    historyManager.initialize(initialState, 'Initial state');
  }

  return historyManager;
}

/**
 * Create a history manager for trend list state
 */
export function createTrendHistoryManager() {
  return new HistoryManager<any[]>({
    maxSize: 50,
    maxSizeMobile: 20,
    serializer: (data) => JSON.stringify(data),
    deserializer: (serialized) => JSON.parse(serialized),
  });
}
