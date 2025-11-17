// Make jsPDF accessible
window.jsPDF = window.jspdf.jsPDF;

// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {

  // When user clicks "Download PDF" button
  document.getElementById("downloadPDF").addEventListener("click", function () {

    // Get invoice section
    const invoice = document.getElementById("invoice");

    // Convert invoice section to canvas
    html2canvas(invoice, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");

      // Define page size (A4)
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add more pages if needed
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save the file
      pdf.save("invoice.pdf");
    });
  });
});
