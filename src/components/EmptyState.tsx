interface EmptyStateProps {
  type: 'search' | 'error' | 'offline';
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function EmptyState({
  type,
  title,
  message,
  action,
}: EmptyStateProps) {
  const getTypeContent = () => {
    switch (type) {
      case 'search':
        return {
          icon: '🔍',
          defaultTitle: 'No trends found',
          defaultMessage:
            'We couldn\'t find any trends matching your search. Try adjusting your filters or search terms.',
        };
      case 'error':
        return {
          icon: '⚠️',
          defaultTitle: 'Something went wrong',
          defaultMessage:
            'We encountered an error while loading trends. Please try again later.',
        };
      case 'offline':
        return {
          icon: '📡',
          defaultTitle: 'You\'re offline',
          defaultMessage:
            'No internet connection detected. Showing cached data from your last visit.',
        };
    }
  };

  const content = getTypeContent();

  return (
    <div className="trend-card rounded-xl p-12 text-center">
      <div className="mb-6">
        <span 
          className="text-6xl"
          style={{ 
            filter: 'drop-shadow(0 0 15px rgba(42, 255, 0, 0.4))',
            animation: 'slimePulse 2s ease-in-out infinite'
          }}
        >
          {content.icon}
        </span>
      </div>

      <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-chrome-liquid)' }}>
        {title || content.defaultTitle}
      </h3>

      <p className="text-lg mb-6 max-w-md mx-auto" style={{ color: 'var(--color-chrome-dirty)' }}>
        {message || content.defaultMessage}
      </p>

      {action && (
        <button
          onClick={action.onClick}
          className="btn-meridian btn-primary px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2"
        >
          {action.label}
        </button>
      )}

      {type === 'offline' && (
        <div 
          className="mt-6 p-4 rounded-lg max-w-md mx-auto"
          style={{
            background: 'rgba(0, 240, 255, 0.1)',
            border: '1px solid rgba(0, 240, 255, 0.3)'
          }}
        >
          <p className="text-sm" style={{ color: 'var(--color-cyan)' }}>
            <strong>Tip:</strong> Changes you make while offline will sync when you reconnect.
          </p>
        </div>
      )}
    </div>
  );
}
