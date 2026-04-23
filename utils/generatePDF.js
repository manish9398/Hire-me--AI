import jsPDF from "jspdf";

export const generatePDF = (report) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Interview Report", 20, 20);

  doc.setFontSize(12);
  doc.text(`Score: ${report.score}`, 20, 30);

  let y = 40;

  report.answers.forEach((item, i) => {
    doc.text(`Q${i + 1}: ${item.question}`, 20, y);
    y += 8;

    doc.text(`Answer: ${item.answer}`, 20, y);
    y += 8;

    doc.text(`Time: ${item.timeTaken}s`, 20, y);
    y += 10;
  });

  doc.save("Interview_Report.pdf");
};
