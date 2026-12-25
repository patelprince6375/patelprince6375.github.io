import { existsSync } from 'node:fs';

export const CV_FILE = 'documents/prince-patel-cv.pdf';

/** Returns the public path of the CV, or null so the UI can leave the button out. */
export function findCv(): string | null {
  return existsSync(new URL(`../public/${CV_FILE}`, import.meta.url)) ? CV_FILE : null;
}
