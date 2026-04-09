import type { FilterType } from '@/hooks/useTasks';

interface FilterTabsProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function FilterTabs({ filter, onFilterChange, counts }: FilterTabsProps) {
  return (
    <div className="flex gap-1 p-1 bg-secondary/60 rounded-lg">
      {filters.map(f => {
        const isActive = filter === f.value;
        const count = counts[f.value];
        return (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
              isActive
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {f.label}
            <span
              className={`ml-1.5 text-xs ${
                isActive ? 'text-primary' : 'text-muted-foreground/60'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
