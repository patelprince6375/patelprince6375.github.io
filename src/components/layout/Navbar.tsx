import { Menu, X } from 'lucide-react';
import { useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { ThemeToggle } from '~/components/common/ThemeToggle';
import { sectionIds, sections } from '~/data/navigation';
import { profile } from '~/data/profile';
import { useActiveSection } from '~/hooks/useActiveSection';

const iconButton =
  'grid size-11 place-items-center rounded-control text-muted transition-colors hover:text-accent';

export function Navbar() {
  const drawer = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const active = useActiveSection(sectionIds, pathname);
  const closeDrawer = () => drawer.current?.close();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link to="/" className="font-semibold whitespace-nowrap hover:text-accent">
          {profile.shortName}
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex gap-1">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <Link
                  to={`/#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="block px-3 py-2 text-[0.9375rem] text-muted transition-colors hover:text-text aria-[current]:text-accent"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => drawer.current?.showModal()}
            className={`${iconButton} -mr-3 lg:hidden`}
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden />

      <dialog
        ref={drawer}
        aria-label="Menu"
        className="drawer"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
      >
        <div className="flex min-h-full flex-col px-5 pb-8">
          <div className="flex h-16 items-center justify-end">
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeDrawer}
              className={`${iconButton} -mr-3`}
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul className="border-t border-line">
              {sections.map(({ id, label }) => (
                <li key={id} className="border-b border-line">
                  <Link
                    to={`/#${id}`}
                    onClick={closeDrawer}
                    className="block py-3.5 text-lg hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
