'use client';

export type Operation = 'addition' | 'subtraction';

const operations: { value: Operation; label: string }[] = [
  { value: 'addition', label: 'Add (+)' },
  { value: 'subtraction', label: 'Subtract (−)' },
];

export function OperationSelector({
  value,
  onChange,
}: {
  value: Operation;
  onChange: (value: Operation) => void;
}) {
  return (
    <div aria-label="Operation" className="grid grid-cols-2 gap-3" role="group">
      {operations.map((operation) => (
        <button
          aria-pressed={value === operation.value}
          className="rounded-control border-border bg-background text-foreground hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:ring-ring min-h-12 border px-4 text-base transition-colors focus-visible:ring-2 focus-visible:outline-none"
          key={operation.value}
          onClick={() => onChange(operation.value)}
          type="button"
        >
          {operation.label}
        </button>
      ))}
    </div>
  );
}
