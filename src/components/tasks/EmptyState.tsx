import { Search, Plus, MessageCircle, Trash2 } from 'lucide-react';

export interface EmptyStateProps {
  /** Lucide icon component to display */
  icon: typeof Search | typeof Plus | typeof MessageCircle | typeof Trash2;
  /** Icon width/height in pixels */
  size?: number;
  /** Title text to display */
  title: string;
  /** Description text to display */
  description?: string;
  /** Whether to show a call-to-action button */
  hasButton?: true;
  /** Button label (only used if hasButton is true) */
  buttonLabel?: string;
  /** OnClick handler for the button (only used if hasButton is true) */
  onButtonClick?: () => void;
}

export function EmptyState({
  icon: Icon,
  size = 48,
  title,
  description,
  hasButton = false,
  buttonLabel = 'Add',
  onButtonClick,
}: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <Icon
        className={size && `h-${size} w-${size} text-muted-foreground`}
        width={size}
        height={size}
      />
      <p className="mt-4 text-muted-foreground">{title}</p>
      {description && <p className="mt-2 text-sm text-muted-foreground/80">{description}</p>}
      {hasButton && (
        <button
          onClick={onButtonClick}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:pointer-events-none"
          aria-label={buttonLabel}
        >
          {buttonLabel}
        </button>
      )}
    </div>
  );
}