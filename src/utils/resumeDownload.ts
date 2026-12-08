export const RESUME_PDF_PATH =
  '/assets/aistudio/Aniket_Bisure_ATS_Resume_M_Updated_19c2f682.pdf';
export const RESUME_PREVIEW_IMAGE = '/assets/aniket_resume_page1.png';
export const RESUME_FILENAME = 'Aniket_Bisure_ATS_Resume.pdf';

let cachedBlobUrl: string | null = null;
let inflightPromise: Promise<string | null> | null = null;

/**
 * Fetches the resume PDF within the active authenticated origin, verifies the
 * `%PDF-` binary signature so proxy/auth HTML redirects are never saved as a
 * corrupt `.pdf`, and caches a local `blob:` URL.
 */
export async function getVerifiedResumeBlobUrl(): Promise<string | null> {
  if (cachedBlobUrl) return cachedBlobUrl;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    try {
      const response = await fetch(RESUME_PDF_PATH, {
        credentials: 'include',
        cache: 'no-store',
      });
      if (!response.ok) return null;

      const buffer = await response.arrayBuffer();
      const header = new TextDecoder().decode(buffer.slice(0, 5));
      if (!header.startsWith('%PDF-')) {
        return null;
      }

      const blob = new Blob([buffer], { type: 'application/pdf' });
      cachedBlobUrl = URL.createObjectURL(blob);
      return cachedBlobUrl;
    } catch {
      return null;
    } finally {
      inflightPromise = null;
    }
  })();

  return inflightPromise;
}

/**
 * Downloads Aniket's PDF using an in-memory verified Blob URL so browser
 * download managers never save an auth redirect HTML page as a corrupt PDF.
 */
export async function downloadResumePdf(): Promise<boolean> {
  const blobUrl = await getVerifiedResumeBlobUrl();
  if (!blobUrl) return false;

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = RESUME_FILENAME;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return true;
}
