/**
 * Keyboard shortcuts utilities
 * Manages keyboard shortcut registration, detection, and help
 */

export interface KeyboardShortcut {
  key: string;
  description: string;
  action?: () => void;
  category?: 'navigation' | 'actions' | 'settings' | 'global';
  meta?: boolean; // Cmd/Ctrl required
  shift?: boolean; // Shift required
  preventDefault?: boolean; // Prevent default browser behavior
}

export interface KeyboardEventLike {
  key: string;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  preventDefault?: () => void;
}

// Comprehensive keyboard shortcuts list
export const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  {
    key: 'k',
    meta: true,
    description: 'Open command palette',
    category: 'global',
    preventDefault: true,
  },
  {
    key: '?',
    description: 'Show keyboard shortcuts',
    category: 'global',
    preventDefault: true,
  },
  {
    key: '/',
    description: 'Focus search bar',
    category: 'navigation',
    preventDefault: true,
  },
  {
    key: 'ArrowUp',
    description: 'Navigate up through trends',
    category: 'navigation',
    preventDefault: true,
  },
  {
    key: 'ArrowDown',
    description: 'Navigate down through trends',
    category: 'navigation',
    preventDefault: true,
  },
  {
    key: 'Enter',
    description: 'Open selected trend',
    category: 'navigation',
  },
  {
    key: 'Escape',
    description: 'Close modal or popup',
    category: 'global',
  },
  {
    key: ',',
    meta: true,
    description: 'Open settings',
    category: 'settings',
    preventDefault: true,
  },
  {
    key: 'e',
    meta: true,
    description: 'Export trends as CSV',
    category: 'actions',
    preventDefault: true,
  },
  {
    key: 'r',
    meta: true,
    description: 'Refresh trend data',
    category: 'actions',
    preventDefault: true,
  },
  {
    key: 'n',
    description: 'Jump to next trend',
    category: 'navigation',
  },
  {
    key: 'p',
    description: 'Jump to previous trend',
    category: 'navigation',
  },
  {
    key: 's',
    description: 'Toggle sort order',
    category: 'actions',
  },
  {
    key: 'f',
    description: 'Open filters',
    category: 'actions',
  },
];

/**
 * Check if a keyboard event matches a shortcut
 */
export function matchesShortcut(
  event: KeyboardEventLike,
  shortcut: KeyboardShortcut
): boolean {
  // Check key match
  if (event.key.toLowerCase() !== shortcut.key.toLowerCase()) {
    return false;
  }

  // Check meta key (Cmd/Ctrl)
  if (shortcut.meta !== undefined) {
    const hasMeta = event.metaKey || event.ctrlKey;
    if (hasMeta !== shortcut.meta) {
      return false;
    }
  }

  // Check shift key
  if (shortcut.shift !== undefined) {
    if (event.shiftKey !== shortcut.shift) {
      return false;
    }
  }

  return true;
}

/**
 * Format keyboard shortcut for display
 */
export function formatShortcut(shortcut: KeyboardShortcut): string {
  const parts: string[] = [];

  if (shortcut.meta) {
    // Detect platform for correct modifier display
    parts.push(navigator.userAgent.includes('Mac') ? '⌘' : 'Ctrl');
  }

  if (shortcut.shift) {
    parts.push('Shift');
  }

  // Format special keys
  const keyDisplay: Record<string, string> = {
    ArrowUp: '↑',
    ArrowDown: '↓',
    ArrowLeft: '←',
    ArrowRight: '→',
    Escape: 'Esc',
    Enter: '↵',
    ' ': 'Space',
  };

  parts.push(keyDisplay[shortcut.key] || shortcut.key.toUpperCase());

  return parts.join('+');
}

/**
 * Check if user is currently typing in an input field
 */
export function isTyping(event: KeyboardEvent): boolean {
  const target = event.target as HTMLElement;
  const tagName = target.tagName;

  // Check if target is an input, textarea, or content editable
  if (
    tagName === 'INPUT' ||
    tagName === 'TEXTAREA' ||
    target.isContentEditable
  ) {
    return true;
  }

  // Check for specific input types that should allow shortcuts
  if (tagName === 'INPUT') {
    const inputType = (target as HTMLInputElement).type;
    const allowedTypes = ['text', 'search', 'email', 'url', 'tel'];
    if (allowedTypes.includes(inputType)) {
      return true;
    }
  }

  return false;
}

/**
 * Parse keyboard shortcut string to shortcut object
 * e.g., "Cmd+K" -> { key: 'k', meta: true }
 */
export function parseShortcutString(shortcutStr: string): KeyboardShortcut {
  const parts = shortcutStr.toLowerCase().split('+');
  const shortcut: KeyboardShortcut = {
    key: parts[parts.length - 1],
    description: '',
  };

  parts.slice(0, -1).forEach((part) => {
    switch (part) {
      case 'cmd':
      case 'ctrl':
        shortcut.meta = true;
        break;
      case 'shift':
        shortcut.shift = true;
        break;
    }
  });

  return shortcut;
}

/**
 * Get keyboard shortcut by key combination
 */
export function getShortcutByKey(
  key: string,
  meta?: boolean,
  shift?: boolean
): KeyboardShortcut | undefined {
  return KEYBOARD_SHORTCUTS.find((s) => {
    const keyMatch = s.key.toLowerCase() === key.toLowerCase();
    const metaMatch = s.meta === meta || (s.meta === undefined && !meta);
    const shiftMatch = s.shift === shift || (s.shift === undefined && !shift);
    return keyMatch && metaMatch && shiftMatch;
  });
}

/**
 * Convert keyboard shortcuts to help display format
 */
export function getShortcutsByCategory(): Record<
  string,
  KeyboardShortcut[]
> {
  const categorized: Record<string, KeyboardShortcut[]> = {};

  KEYBOARD_SHORTCUTS.forEach((shortcut) => {
    const category = shortcut.category || 'other';
    if (!categorized[category]) {
      categorized[category] = [];
    }
    categorized[category].push(shortcut);
  });

  return categorized;
}

/**
 * Prevent default browser behavior for specific shortcuts
 */
export function shouldPreventDefault(event: KeyboardEvent): boolean {
  const preventList = ['k', ',', 'e', 'r', '?', '/'];
  
  // Always prevent default for these shortcuts when combined with meta
  if ((event.metaKey || event.ctrlKey) && preventList.includes(event.key.toLowerCase())) {
    return true;
  }

  // Prevent default for standalone shortcuts that might conflict
  if (event.key === '?' || event.key === '/') {
    return true;
  }

  return false;
}
