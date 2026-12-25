import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="container-page py-24 sm:py-32">
      <h1 className="text-display">Page not found</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        This address does not match any page on the site. It may have moved, or the link may be
        incomplete.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link to="/#case-studies" className="btn">
          Read the case studies
        </Link>
      </div>
    </div>
  );
}
