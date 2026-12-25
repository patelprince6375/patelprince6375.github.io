import { Download } from 'lucide-react';
import { assetPath } from '~/utils/url';

/** Renders nothing until a CV has been added to public/documents. */
export function DownloadCvLink({ file = __CV_FILE__ }: { file?: string | null }) {
  if (!file) return null;
  return (
    <a href={assetPath(file)} download="Prince-Patel-CV.pdf" className="btn">
      <Download className="size-4" aria-hidden />
      Download CV
    </a>
  );
}
