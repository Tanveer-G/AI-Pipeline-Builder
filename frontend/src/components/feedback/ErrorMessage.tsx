interface ErrorMessageProps {
  error: string | null;
  title?: string;
  dismissable?: boolean;
  onDismiss?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  error,
  title = 'Error',
  dismissable = true,
  onDismiss,
  className = '',
}) => {
  if (!error) return null;

  return (
    <div className={`bg-rose-50 border border-rose-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <svg 
            className="h-5 w-5 text-rose-400 mt-0.5 mr-3 flex-shrink-0" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
            />
          </svg>
          <div>
            <h3 className="text-sm font-medium text-rose-800">{title}</h3>
            <div className="mt-1 text-sm text-rose-700">{error}</div>
          </div>
        </div>
        {dismissable && (
          <button
            onClick={onDismiss}
            className="text-rose-400 hover:text-rose-500 ml-3"
            aria-label="Dismiss error"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};