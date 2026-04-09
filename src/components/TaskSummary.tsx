import { Button } from '@/components/ui/button';

interface TaskSummaryProps {
  activeCount: number;
  completedCount: number;
  totalCount: number;
  onClearCompleted: () => void;
}

export function TaskSummary({
  activeCount,
  completedCount,
  totalCount,
  onClearCompleted,
}: TaskSummaryProps) {
  if (totalCount === 0) return null;

  return (
    <div className="flex items-center justify-between pt-4 border-t border-border/60">
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{activeCount}</span>
        {' '}{activeCount === 1 ? 'task' : 'tasks'} remaining
        {completedCount > 0 && (
          <span className="text-muted-foreground/60">
            {' · '}{completedCount} done
          </span>
        )}
      </p>
      {completedCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearCompleted}
          className="text-xs text-muted-foreground hover:text-destructive h-7"
        >
          Clear completed
        </Button>
      )}
    </div>
  );
}
