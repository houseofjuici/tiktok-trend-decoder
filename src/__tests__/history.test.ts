/**
 * Tests for history utilities
 */

import { describe, it, expect, beforeEach } from '@jest/globals';
import { HistoryManager, createTrendHistoryManager } from '../lib/history';

describe('HistoryManager', () => {
  let history: HistoryManager<any[]>;

  beforeEach(() => {
    history = new HistoryManager({
      maxSize: 10,
      onStateChange: jest.fn(),
    });
  });

  describe('initialization', () => {
    it('should create history manager with default options', () => {
      const defaultHistory = new HistoryManager();
      expect(defaultHistory).toBeDefined();
    });

    it('should initialize with initial state', () => {
      const initialState = [1, 2, 3];
      history.initialize(initialState, 'Initial state');

      expect(history.getCurrentState()).toEqual(initialState);
      expect(history.canUndo()).toBe(false);
      expect(history.canRedo()).toBe(false);
    });
  });

  describe('push', () => {
    it('should push new state', () => {
      const state1 = [1, 2, 3];
      const state2 = [4, 5, 6];

      history.initialize(state1);
      history.push(state2, 'Second state');

      expect(history.getCurrentState()).toEqual(state2);
      expect(history.canUndo()).toBe(true);
    });

    it('should clear future states when pushing new state', () => {
      const state1 = [1, 2, 3];
      const state2 = [4, 5, 6];
      const state3 = [7, 8, 9];

      history.initialize(state1);
      history.push(state2);
      history.undo(); // Now state1 is current, state2 is in future
      history.push(state3); // Should clear future (state2)

      expect(history.getCurrentState()).toEqual(state3);
      expect(history.canRedo()).toBe(false);
    });

    it('should limit history size', () => {
      history = new HistoryManager({ maxSize: 3 });

      history.initialize([1]);
      history.push([2]);
      history.push([3]);
      history.push([4]);
      history.push([5]);

      const stats = history.getHistoryLength();
      expect(stats.past).toBe(3); // Should be limited to maxSize
    });

    it('should clone data to prevent reference issues', () => {
      const state1 = [{ id: 1 }];
      history.initialize(state1);

      const current = history.getCurrentState();
      current[0].id = 999;

      expect(history.getCurrentState()[0].id).toBe(999);
    });
  });

  describe('undo', () => {
    beforeEach(() => {
      history.initialize([1]);
      history.push([2]);
      history.push([3]);
    });

    it('should undo to previous state', () => {
      const previous = history.undo();

      expect(previous).toEqual([2]);
      expect(history.getCurrentState()).toEqual([2]);
    });

    it('should move current state to future', () => {
      history.undo();

      expect(history.canRedo()).toBe(true);
    });

    it('should return null when cannot undo', () => {
      // Undo all
      history.undo();
      history.undo();

      const result = history.undo();
      expect(result).toBeNull();
    });

    it('should allow multiple undos', () => {
      history.undo();
      expect(history.getCurrentState()).toEqual([2]);

      history.undo();
      expect(history.getCurrentState()).toEqual([1]);
    });
  });

  describe('redo', () => {
    beforeEach(() => {
      history.initialize([1]);
      history.push([2]);
      history.push([3]);
      history.undo();
    });

    it('should redo to next state', () => {
      const next = history.redo();

      expect(next).toEqual([3]);
      expect(history.getCurrentState()).toEqual([3]);
    });

    it('should move current state to past', () => {
      history.redo();

      expect(history.canUndo()).toBe(true);
    });

    it('should return null when cannot redo', () => {
      history.redo(); // Now at [3]
      const result = history.redo();

      expect(result).toBeNull();
    });

    it('should not allow redo after new action', () => {
      history.push([4]);

      expect(history.canRedo()).toBe(false);
    });
  });

  describe('getCurrentState', () => {
    it('should return null when not initialized', () => {
      const emptyHistory = new HistoryManager();
      expect(emptyHistory.getCurrentState()).toBeNull();
    });

    it('should return current state', () => {
      const state = [1, 2, 3];
      history.initialize(state);

      expect(history.getCurrentState()).toEqual(state);
    });
  });

  describe('canUndo/canRedo', () => {
    it('should return false initially', () => {
      history.initialize([1]);

      expect(history.canUndo()).toBe(false);
      expect(history.canRedo()).toBe(false);
    });

    it('should update correctly after actions', () => {
      history.push([2]);

      expect(history.canUndo()).toBe(true);
      expect(history.canRedo()).toBe(false);

      history.undo();

      expect(history.canUndo()).toBe(false);
      expect(history.canRedo()).toBe(true);
    });
  });

  describe('clear', () => {
    it('should clear all history', () => {
      history.initialize([1]);
      history.push([2]);
      history.push([3]);

      history.clear();

      expect(history.getCurrentState()).toBeNull();
      expect(history.canUndo()).toBe(false);
      expect(history.canRedo()).toBe(false);
    });
  });

  describe('getHistory', () => {
    it('should return all states in order', () => {
      history.initialize([1]);
      history.push([2]);
      history.push([3]);

      const allHistory = history.getHistory();

      expect(allHistory).toHaveLength(3);
      expect(allHistory[0].data).toEqual([1]);
      expect(allHistory[1].data).toEqual([2]);
      expect(allHistory[2].data).toEqual([3]);
    });

    it('should include timestamps', () => {
      history.initialize([1], 'Initial');

      const allHistory = history.getHistory();

      expect(allHistory[0].timestamp).toBeDefined();
      expect(typeof allHistory[0].timestamp).toBe('number');
    });

    it('should include descriptions', () => {
      history.initialize([1], 'Initial state');

      const allHistory = history.getHistory();

      expect(allHistory[0].description).toBe('Initial state');
    });
  });

  describe('jumpToState', () => {
    beforeEach(() => {
      history.initialize([1]);
      history.push([2]);
      history.push([3]);
    });

    it('should jump to past state', () => {
      history.jumpToState(0);

      expect(history.getCurrentState()).toEqual([1]);
    });

    it('should jump to future state', () => {
      history.undo();
      history.jumpToState(2);

      expect(history.getCurrentState()).toEqual([3]);
    });

    it('should return null for invalid index', () => {
      const result = history.jumpToState(999);
      expect(result).toBeNull();
    });

    it('should update undo/redo capabilities', () => {
      history.jumpToState(0);

      expect(history.canUndo()).toBe(false);
      expect(history.canRedo()).toBe(true);
    });
  });

  describe('serialize/deserialize', () => {
    it('should serialize history to JSON', () => {
      history.initialize([1]);
      history.push([2]);

      const serialized = history.serialize();

      expect(typeof serialized).toBe('string');
      expect(serialized).toContain('past');
      expect(serialized).toContain('present');
    });

    it('should deserialize history from JSON', () => {
      history.initialize([1]);
      history.push([2]);

      const serialized = history.serialize();
      const newHistory = new HistoryManager();

      newHistory.deserialize(serialized);

      expect(newHistory.getCurrentState()).toEqual([2]);
      expect(newHistory.canUndo()).toBe(true);
    });

    it('should handle invalid JSON gracefully', () => {
      const newHistory = new HistoryManager();

      expect(() => newHistory.deserialize('invalid json')).not.toThrow();
    });
  });

  describe('getStatistics', () => {
    it('should return correct statistics', () => {
      history.initialize([1]);
      history.push([2]);

      const stats = history.getStatistics();

      expect(stats.totalStates).toBe(2);
      expect(stats.oldestState).toBeLessThanOrEqual(stats.newestState);
    });

    it('should estimate memory usage', () => {
      history.initialize([1, 2, 3, 4, 5]);

      const stats = history.getStatistics();

      expect(stats.memoryUsageEstimate).toMatch(/\d+\s*(B|KB|MB)/);
    });

    it('should handle empty history', () => {
      const stats = history.getStatistics();

      expect(stats.totalStates).toBe(0);
      expect(stats.oldestState).toBeNull();
      expect(stats.newestState).toBeNull();
    });
  });

  describe('mobile optimizations', () => {
    it('should use smaller history on mobile', () => {
      // Mock window.innerWidth
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });

      const mobileHistory = new HistoryManager({
        maxSize: 50,
        maxSizeMobile: 10,
      });

      mobileHistory.initialize([1]);

      // Should use mobile max size
      for (let i = 0; i < 15; i++) {
        mobileHistory.push([i]);
      }

      const stats = mobileHistory.getHistoryLength();
      expect(stats.past).toBeLessThanOrEqual(10);

      // Restore
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });
    });
  });
});

describe('createTrendHistoryManager', () => {
  it('should create pre-configured history manager', () => {
    const trendHistory = createTrendHistoryManager();

    expect(trendHistory).toBeInstanceOf(HistoryManager);
  });

  it('should have appropriate defaults for trend data', () => {
    const trends = [
      { id: '1', name: 'Trend 1' },
      { id: '2', name: 'Trend 2' },
    ];

    const trendHistory = createTrendHistoryManager();
    trendHistory.initialize(trends);

    expect(trendHistory.getCurrentState()).toEqual(trends);
  });
});
