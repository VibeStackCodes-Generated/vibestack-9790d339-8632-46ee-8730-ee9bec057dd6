import { CheckSquare, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { TaskInput } from '@/components/TaskInput';
import { TaskItem } from '@/components/TaskItem';
import { FilterTabs } from '@/components/FilterTabs';
import { TaskSummary } from '@/components/TaskSummary';
import { useTasks } from '@/hooks/useTasks';

export default function Index() {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTasks();

  return (
    <div className="min-h-screen bg-background flex items-start justify-center px-4 py-12 sm:py-20">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
            <CheckSquare className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            TaskFlow
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Stay organized, one task at a time
          </p>
        </div>

        {/* Main Card */}
        <Card className="shadow-lg shadow-black/[0.03] border-border/60">
          <CardContent className="p-5 sm:p-6 space-y-5">
            {/* Add Task */}
            <TaskInput onAdd={addTask} />

            {/* Filter Tabs */}
            <FilterTabs
              filter={filter}
              onFilterChange={setFilter}
              counts={{
                all: totalCount,
                active: activeCount,
                completed: completedCount,
              }}
            />

            {/* Task List */}
            <div className="min-h-[120px]">
              {tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-10 h-10 rounded-full bg-secondary/80 flex items-center justify-center mb-3">
                    <Sparkles className="w-5 h-5 text-muted-foreground/50" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {filter === 'all'
                      ? 'No tasks yet. Add one above!'
                      : filter === 'active'
                      ? 'All caught up! No active tasks.'
                      : 'No completed tasks yet.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <AnimatePresence mode="popLayout">
                    {tasks.map(task => (
                      <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Summary */}
            <TaskSummary
              activeCount={activeCount}
              completedCount={completedCount}
              totalCount={totalCount}
              onClearCompleted={clearCompleted}
            />
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground/50 mt-6">
          Tasks are saved locally in your browser
        </p>
      </div>
    </div>
  );
}
