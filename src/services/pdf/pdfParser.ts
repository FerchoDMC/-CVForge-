import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Configure local Vite worker bundle for 100% offline, local-first execution
if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;
}

export async function extractTextFromPDFBlob(blob: Blob): Promise<string> {
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      useSystemFonts: true,
    });

    const pdf = await loadingTask.promise;
    const extractedLines: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: { str?: string }) => item.str)
        .filter(Boolean)
        .join(' ');
      
      if (pageText.trim()) {
        extractedLines.push(pageText);
      }
    }

    const fullText = extractedLines.join('\n\n').trim();
    if (!fullText) {
      throw new Error(
        'El archivo PDF no contiene texto legible (posiblemente sea una imagen escaneada). Puedes ingresar los datos del certificado manualmente.'
      );
    }

    return fullText;
  } catch (err: unknown) {
    console.error('Error al extraer texto del PDF:', err);
    const msg = err instanceof Error ? err.message : 'Ocurrió un error al procesar el archivo PDF. Verifica que sea un documento válido.';
    throw new Error(msg, { cause: err });
  }
}
