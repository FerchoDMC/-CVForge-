import * as pdfjsLib from 'pdfjs-dist';

// Configure CDN worker for PDF.js text rendering worker in browser
if (typeof window !== 'undefined' && pdfjsLib.GlobalWorkerOptions) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version || '3.11.174'}/pdf.worker.min.js`;
}

export async function extractTextFromPDFBlob(blob: Blob): Promise<string> {
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdf = await loadingTask.promise;
    let extractedLines: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      extractedLines.push(pageText);
    }

    return extractedLines.join('\n\n').trim();
  } catch (err) {
    console.error('Error extracting text from PDF:', err);
    throw new Error('No se pudo leer el contenido de texto del documento PDF.');
  }
}
