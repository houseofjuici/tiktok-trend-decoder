'use client';

import { useState, useEffect, useRef } from 'react';

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: string;
  action: () => void;
  category?: 'navigation' | 'actions' | 'settings';
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (destination: string) => void;
  onRefresh: () => void;
  onExport: () => void;
  onOpenSettings: () => void;
  onFocusSearch: () => void;
  onShowHelp: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onRefresh,
  onExport,
  onOpenSettings,
  onFocusSearch,
  onShowHelp,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Command[] = [
    {
      id: 'search',
      label: 'Search Trends',
      description: 'Jump to search bar',
      icon: '🔍',
      action: () => {
        onFocusSearch();
        onClose();
      },
      category: 'navigation',
    },
    {
      id: 'refresh',
      label: 'Refresh Data',
      description: 'Reload trend data',
      icon: '🔄',
      action: () => {
        onRefresh();
        onClose();
      },
      category: 'actions',
    },
    {
      id: 'export',
      label: 'Export CSV',
      description: 'Download trends as CSV',
      icon: '📥',
      action: () => {
        onExport();
        onClose();
      },
      category: 'actions',
    },
    {
      id: 'settings',
      label: 'Settings',
      description: 'Manage preferences',
      icon: '⚙️',
      action: () => {
        onOpenSettings();
        onClose();
      },
      category: 'settings',
    },
    {
      id: 'help',
      label: 'Keyboard Shortcuts',
      description: 'View all shortcuts',
      icon: '⌨️',
      action: () => {
        onShowHelp();
        onClose();
      },
      category: 'navigation',
    },
    {
      id: 'home',
      label: 'Go to Home',
      description: 'Back to trend feed',
      icon: '🏠',
      action: () => {
        onNavigate('home');
        onClose();
      },
      category: 'navigation',
    },
  ];

  const filteredCommands = query
    ? commands.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(query.toLowerCase()) ||
          cmd.description?.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center pt-[20vh] z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">
        {/* Input */}
        <div className="border-b border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-xl">⌘</span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command or search..."
              className="flex-1 text-lg outline-none text-gray-900 placeholder-gray-400"
            />
            <span className="text-gray-400 text-sm">ESC</span>
          </div>
        </div>

        {/* Commands List */}
        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No commands found</div>
          ) : (
            <div className="p-2">
              {filteredCommands.map((command, index) => (
                <button
                  key={command.id}
                  onClick={command.action}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-start gap-3 px-4 py-3 rounded-lg transition-colors ${
                    index === selectedIndex
                      ? 'bg-blue-50 text-blue-900'
                      : 'hover:bg-gray-50 text-gray-900'
                  }`}
                >
                  <span className="text-2xl">{command.icon}</span>
                  <div className="flex-1 text-left">
                    <div className="font-medium">{command.label}</div>
                    {command.description && (
                      <div className="text-sm opacity-70">{command.description}</div>
                    )}
                  </div>
                  {index === selectedIndex && (
                    <span className="text-xs text-gray-400">↵</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-4 py-3 bg-gray-50 flex items-center justify-between text-xs text-gray-500">
          <div className="flex gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
