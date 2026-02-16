/**
 * Tests for keyboard utilities
 */

import { describe, it, expect } from '@jest/globals';
import {
  matchesShortcut,
  formatShortcut,
  isTyping,
  parseShortcutString,
  getShortcutByKey,
  getShortcutsByCategory,
  shouldPreventDefault,
  KEYBOARD_SHORTCUTS,
} from '../lib/keyboard';

describe('Keyboard Utilities', () => {
  describe('matchesShortcut', () => {
    it('should match simple key shortcuts', () => {
      const event = new KeyboardEvent('keydown', { key: '?' });
      const shortcut = { key: '?', description: 'Test' };

      expect(matchesShortcut(event, shortcut)).toBe(true);
    });

    it('should match meta key shortcuts', () => {
      const event = new KeyboardEvent('keydown', { key: 'k', metaKey: true });
      const shortcut = { key: 'k', meta: true, description: 'Test' };

      expect(matchesShortcut(event, shortcut)).toBe(true);
    });

    it('should not match when meta key is missing', () => {
      const event = new KeyboardEvent('keydown', { key: 'k' });
      const shortcut = { key: 'k', meta: true, description: 'Test' };

      expect(matchesShortcut(event, shortcut)).toBe(false);
    });

    it('should match shift key shortcuts', () => {
      const event = new KeyboardEvent('keydown', { key: '?', shiftKey: true });
      const shortcut = { key: '?', shift: true, description: 'Test' };

      expect(matchesShortcut(event, shortcut)).toBe(true);
    });

    it('should be case insensitive', () => {
      const event = new KeyboardEvent('keydown', { key: 'K' });
      const shortcut = { key: 'k', description: 'Test' };

      expect(matchesShortcut(event, shortcut)).toBe(true);
    });
  });

  describe('formatShortcut', () => {
    it('should format simple shortcuts', () => {
      const shortcut = { key: '?', description: 'Test' };
      expect(formatShortcut(shortcut)).toBe('?');
    });

    it('should format meta key shortcuts on Mac', () => {
      const userAgent = navigator.userAgent;
      Object.defineProperty(navigator, 'userAgent', {
        value: 'Macintosh',
        configurable: true,
      });

      const shortcut = { key: 'k', meta: true, description: 'Test' };
      expect(formatShortcut(shortcut)).toContain('⌘');

      // Restore original user agent
      Object.defineProperty(navigator, 'userAgent', {
        value: userAgent,
        configurable: true,
      });
    });

    it('should format arrow key shortcuts', () => {
      const shortcut = { key: 'ArrowUp', description: 'Test' };
      expect(formatShortcut(shortcut)).toBe('↑');
    });

    it('should format Escape key', () => {
      const shortcut = { key: 'Escape', description: 'Test' };
      expect(formatShortcut(shortcut)).toBe('Esc');
    });

    it('should format Enter key', () => {
      const shortcut = { key: 'Enter', description: 'Test' };
      expect(formatShortcut(shortcut)).toBe('↵');
    });
  });

  describe('isTyping', () => {
    it('should return true for input elements', () => {
      const input = document.createElement('input');
      const event = new KeyboardEvent('keydown', { key: 'a' });
      Object.defineProperty(event, 'target', { value: input, writable: false });

      expect(isTyping(event)).toBe(true);
    });

    it('should return true for textarea elements', () => {
      const textarea = document.createElement('textarea');
      const event = new KeyboardEvent('keydown', { key: 'a' });
      Object.defineProperty(event, 'target', { value: textarea, writable: false });

      expect(isTyping(event)).toBe(true);
    });

    it('should return true for contenteditable elements', () => {
      const div = document.createElement('div');
      div.contentEditable = 'true';
      const event = new KeyboardEvent('keydown', { key: 'a' });
      Object.defineProperty(event, 'target', { value: div, writable: false });

      expect(isTyping(event)).toBe(true);
    });

    it('should return false for non-input elements', () => {
      const div = document.createElement('div');
      const event = new KeyboardEvent('keydown', { key: 'a' });
      Object.defineProperty(event, 'target', { value: div, writable: false });

      expect(isTyping(event)).toBe(false);
    });
  });

  describe('parseShortcutString', () => {
    it('should parse simple shortcuts', () => {
      const result = parseShortcutString('k');
      expect(result.key).toBe('k');
      expect(result.meta).toBeUndefined();
    });

    it('should parse Cmd+K shortcuts', () => {
      const result = parseShortcutString('cmd+k');
      expect(result.key).toBe('k');
      expect(result.meta).toBe(true);
    });

    it('should parse Ctrl+K shortcuts', () => {
      const result = parseShortcutString('ctrl+k');
      expect(result.key).toBe('k');
      expect(result.meta).toBe(true);
    });

    it('should parse Shift+K shortcuts', () => {
      const result = parseShortcutString('shift+k');
      expect(result.key).toBe('k');
      expect(result.shift).toBe(true);
    });

    it('should parse Cmd+Shift+K shortcuts', () => {
      const result = parseShortcutString('cmd+shift+k');
      expect(result.key).toBe('k');
      expect(result.meta).toBe(true);
      expect(result.shift).toBe(true);
    });
  });

  describe('getShortcutByKey', () => {
    it('should find shortcut by key', () => {
      const shortcut = getShortcutByKey('?');
      expect(shortcut).toBeDefined();
      expect(shortcut?.key).toBe('?');
    });

    it('should find shortcut with meta key', () => {
      const shortcut = getShortcutByKey('k', true);
      expect(shortcut).toBeDefined();
      expect(shortcut?.key).toBe('k');
      expect(shortcut?.meta).toBe(true);
    });

    it('should return undefined for non-existent shortcuts', () => {
      const shortcut = getShortcutByKey('z');
      expect(shortcut).toBeUndefined();
    });
  });

  describe('getShortcutsByCategory', () => {
    it('should categorize shortcuts', () => {
      const categorized = getShortcutsByCategory();

      expect(categorized).toHaveProperty('navigation');
      expect(categorized).toHaveProperty('actions');
      expect(categorized).toHaveProperty('settings');
      expect(categorized).toHaveProperty('global');

      expect(Array.isArray(categorized.navigation)).toBe(true);
      expect(Array.isArray(categorized.actions)).toBe(true);
    });

    it('should have shortcuts in correct categories', () => {
      const categorized = getShortcutsByCategory();

      const navigationShortcuts = categorized.navigation || [];
      const hasNavigationShortcut = navigationShortcuts.some(
        (s) => s.key === 'ArrowUp' || s.key === 'ArrowDown'
      );
      expect(hasNavigationShortcut).toBe(true);
    });
  });

  describe('shouldPreventDefault', () => {
    it('should prevent default for Cmd+K', () => {
      const event = new KeyboardEvent('keydown', { key: 'k', metaKey: true });
      expect(shouldPreventDefault(event)).toBe(true);
    });

    it('should prevent default for ? key', () => {
      const event = new KeyboardEvent('keydown', { key: '?' });
      expect(shouldPreventDefault(event)).toBe(true);
    });

    it('should prevent default for / key', () => {
      const event = new KeyboardEvent('keydown', { key: '/' });
      expect(shouldPreventDefault(event)).toBe(true);
    });

    it('should not prevent default for regular keys', () => {
      const event = new KeyboardEvent('keydown', { key: 'a' });
      expect(shouldPreventDefault(event)).toBe(false);
    });
  });

  describe('KEYBOARD_SHORTCUTS constant', () => {
    it('should have all required shortcuts', () => {
      expect(KEYBOARD_SHORTCUTS.length).toBeGreaterThan(0);

      // Check for essential shortcuts
      const hasCommandPalette = KEYBOARD_SHORTCUTS.some(s => s.key === 'k' && s.meta);
      const hasHelp = KEYBOARD_SHORTCUTS.some(s => s.key === '?');
      const hasSettings = KEYBOARD_SHORTCUTS.some(s => s.key === ',' && s.meta);

      expect(hasCommandPalette).toBe(true);
      expect(hasHelp).toBe(true);
      expect(hasSettings).toBe(true);
    });

    it('should have unique keys within meta context', () => {
      const seen = new Set<string>();

      KEYBOARD_SHORTCUTS.forEach(shortcut => {
        const key = `${shortcut.meta ? 'meta-' : ''}${shortcut.key}`;
        expect(seen.has(key)).toBe(false);
        seen.add(key);
      });
    });
  });
});
