import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const exportToPDF = async (elementId: string, filename: string = 'ROSI_Report.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Export error: Element #${elementId} not found`);
    return;
  }

  try {
    // We create a clone or use the element directly.
    // For best results, we ensure the element is visible and scrolled to top.
    const originalScrollY = window.scrollY;
    window.scrollTo(0, 0);

    // Give a small timeout to ensure the UI is stable and any export-specific styles are applied
    await new Promise((resolve) => setTimeout(resolve, 100));

    const canvas = await html2canvas(element, {
      scale: 1.5, // Balanced resolution (reduced from 2 for smaller file size)
      useCORS: true,
      backgroundColor: '#FDFCF7',
      logging: false,
      allowTaint: true,
      // Ensure we capture the full height of the element
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
      onclone: (clonedDoc) => {
        // You can manipulate the cloned document here if needed
        const clonedElement = clonedDoc.getElementById(elementId);
        if (clonedElement) {
          clonedElement.style.padding = '40px';
          clonedElement.style.width = '1200px'; // Force a standard width for the report
        }
      },
    });

    window.scrollTo(0, originalScrollY);

    const imgData = canvas.toDataURL('image/jpeg', 0.85); // JPEG at 85% quality for better compression
    const pdfWidth = canvas.width / 2;
    const pdfHeight = canvas.height / 2;

    const pdf = new jsPDF({
      orientation: pdfWidth > pdfHeight ? 'l' : 'p',
      unit: 'px',
      format: [pdfWidth, pdfHeight],
      hotfixes: ['px_pt'],
    });

    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(filename);
  } catch (error) {
    console.error('PDF generation failed:', error);
    throw error;
  }
};
