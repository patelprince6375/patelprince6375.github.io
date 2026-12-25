interface Props {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}

export function ProjectFilter({ options, selected, onSelect }: Props) {
  return (
    <div role="group" aria-label="Filter projects by technology" className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
          className="min-h-11 rounded-control border border-line px-3.5 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:text-text aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-text"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
