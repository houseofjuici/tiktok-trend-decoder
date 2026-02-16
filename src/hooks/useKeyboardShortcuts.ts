import { useEffect, useCallback } from 'react';

interface ShortcutCallbacks {
  onCommandPalette?: () => void;
  onHelp?: () => void;
  onFocusSearch?: () => void;
  onNavigateUp?: () => void;
  onNavigateDown?: () => void;
  onOpenSettings?: () => void;
  onExport?: () => void;
  onRefresh?: () => void;
  onCloseModal?: () => void;
}

export const useKeyboardShortcuts = (callbacks: ShortcutCallbacks, enabled = true) => {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Ignore if user is typing in an input
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        // Allow Escape to close modals even when typing
        if (event.key === 'Escape' && callbacks.onCloseModal) {
          callbacks.onCloseModal();
          event.preventDefault();
        }
        return;
      }

      // Cmd/Ctrl + K - Command Palette or Focus Search
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        if (callbacks.onCommandPalette) {
          callbacks.onCommandPalette();
        } else if (callbacks.onFocusSearch) {
          callbacks.onFocusSearch();
        }
      }

      // ? - Help/Shortcuts
      if (event.key === '?' && callbacks.onHelp) {
        event.preventDefault();
        callbacks.onHelp();
      }

      // / - Focus Search
      if (event.key === '/' && callbacks.onFocusSearch) {
        event.preventDefault();
        callbacks.onFocusSearch();
      }

      // Arrow keys for navigation
      if (event.key === 'ArrowUp' && callbacks.onNavigateUp) {
        event.preventDefault();
        callbacks.onNavigateUp();
      }

      if (event.key === 'ArrowDown' && callbacks.onNavigateDown) {
        event.preventDefault();
        callbacks.onNavigateDown();
      }

      // Escape - Close modal
      if (event.key === 'Escape' && callbacks.onCloseModal) {
        event.preventDefault();
        callbacks.onCloseModal();
      }

      // Cmd/Ctrl + , - Settings
      if ((event.metaKey || event.ctrlKey) && event.key === ',') {
        event.preventDefault();
        if (callbacks.onOpenSettings) {
          callbacks.onOpenSettings();
        }
      }

      // Cmd/Ctrl + E - Export
      if ((event.metaKey || event.ctrlKey) && event.key === 'e') {
        event.preventDefault();
        if (callbacks.onExport) {
          callbacks.onExport();
        }
      }

      // Cmd/Ctrl + R - Refresh (prevent default browser refresh)
      if ((event.metaKey || event.ctrlKey) && event.key === 'r') {
        event.preventDefault();
        if (callbacks.onRefresh) {
          callbacks.onRefresh();
        }
      }

      // Enter - Open selected trend (for keyboard navigation)
      if (event.key === 'Enter' && callbacks.onNavigateDown) {
        // This would typically open the focused trend card
        // For now, just log it
        console.log('Enter pressed - would open focused trend');
      }
    },
    [enabled, callbacks]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};

// Keyboard shortcut definitions for help display
export const KEYBOARD_SHORTCUTS = [
  { key: '⌘/Ctrl + K', description: 'Open command palette' },
  { key: '?', description: 'Show keyboard shortcuts' },
  { key: '/', description: 'Focus search' },
  { key: '↑ ↓', description: 'Navigate trends' },
  { key: 'Enter', description: 'Open selected trend' },
  { key: 'Esc', description: 'Close modal/popup' },
  { key: '⌘/Ctrl + ,', description: 'Open settings' },
  { key: '⌘/Ctrl + E', description: 'Export CSV' },
  { key: '⌘/Ctrl + R', description: 'Refresh data' },
];
