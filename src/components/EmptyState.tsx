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
    <div className="bg-white rounded-xl shadow-md p-12 text-center">
      <div className="mb-6">
        <span className="text-6xl">{content.icon}</span>
      </div>

      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {title || content.defaultTitle}
      </h3>

      <p className="text-gray-600 text-lg mb-6 max-w-md mx-auto">
        {message || content.defaultMessage}
      </p>

      {action && (
        <button
          onClick={action.onClick}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium inline-flex items-center gap-2"
        >
          {action.label}
        </button>
      )}

      {type === 'offline' && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-md mx-auto">
          <p className="text-sm text-blue-800">
            <strong>Tip:</strong> Changes you make while offline will sync when you reconnect.
          </p>
        </div>
      )}
    </div>
  );
}
