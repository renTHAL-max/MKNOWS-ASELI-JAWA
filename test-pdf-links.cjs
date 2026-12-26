/**
 * Test script to verify PDF links are being generated correctly
 * Run: node test-pdf-links.cjs
 */

const path = require("path");

// Simulate a training program
const testProgram = {
  title: "AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI",
  series: "new-training-2026",
  pdfUrl: "/New Training 2026/AI Sales Tools Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI.pdf"
};

// Build the preview URL as the component does
const previewUrl = `/training/preview-jadwal?title=${encodeURIComponent(testProgram.title)}${testProgram.pdfUrl ? `&pdf=${encodeURIComponent(testProgram.pdfUrl)}` : ''}${testProgram.series ? `&series=${encodeURIComponent(testProgram.series)}` : ''}`;

console.log("\n🧪 Testing PDF Link Generation\n");
console.log("Program:", testProgram.title);
console.log("Series:", testProgram.series);
console.log("PDF URL:", testProgram.pdfUrl);
console.log("\n📝 Generated Preview URL:");
console.log(previewUrl);

// Test without PDF
const testProgramNoPdf = {
  title: "Test Program Without PDF",
  series: "bnsp-series",
  pdfUrl: undefined
};

const previewUrlNoPdf = `/training/preview-jadwal?title=${encodeURIComponent(testProgramNoPdf.title)}${testProgramNoPdf.pdfUrl ? `&pdf=${encodeURIComponent(testProgramNoPdf.pdfUrl)}` : ''}${testProgramNoPdf.series ? `&series=${encodeURIComponent(testProgramNoPdf.series)}` : ''}`;

console.log("\n\n🧪 Testing Program Without PDF\n");
console.log("Program:", testProgramNoPdf.title);
console.log("Series:", testProgramNoPdf.series);
console.log("PDF URL:", testProgramNoPdf.pdfUrl);
console.log("\n📝 Generated Preview URL:");
console.log(previewUrlNoPdf);

console.log("\n✅ Test Complete!\n");
console.log("Expected behavior:");
console.log("1. Programs WITH PDF: Display PDF in iframe");
console.log("2. Programs WITHOUT PDF: Display 'File PDF Tidak Tersedia' message");
console.log("\nTo test in browser:");
console.log("1. Navigate to http://localhost:3000/training/all-programs");
console.log("2. Click 'Download' button on any program card");
console.log("3. You should see the PDF viewer page (or 'PDF not available' if no PDF)");
