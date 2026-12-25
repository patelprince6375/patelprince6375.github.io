import { Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { toggleTheme } from '~/utils/theme';

export function ThemeToggle() {
  const [announcement, setAnnouncement] = useState('');
  return (
    <>
      <button
        type="button"
        onClick={() => setAnnouncement(`${toggleTheme() === 'dark' ? 'Dark' : 'Light'} theme on`)}
        aria-label="Switch between light and dark theme"
        className="grid size-11 place-items-center rounded-control text-muted transition-colors hover:text-accent"
      >
        <Sun className="icon-sun size-5" aria-hidden />
        <Moon className="icon-moon size-5" aria-hidden />
      </button>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
}
