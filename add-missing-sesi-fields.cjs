/**
 * Add missing 'sesi' fields to all programs based on VERSI BARU.xlsx
 * Run: node add-missing-sesi-fields.cjs
 */

const fs = require('fs');
const path = require('path');

// Read db.json
const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

console.log('🔧 MENAMBAHKAN FIELD SESI KE SEMUA PROGRAM\n');
console.log('Berdasarkan data Excel VERSI BARU.xlsx\n');
console.log('=' .repeat(80));

// Mapping dari Excel VERSI BARU.xlsx
// Format: { 'Program Title': sesi_count }
const sesiMapping = {
  // New Training 2027
  'Strategic Digital Learning & Development using AI': 8,
  'AI-Powered LMS Optimization & People Analytics': 8,
  'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI': 8,
  'Data Driven Decision Making': 4,
  'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro (Bagi BPD, BPR, Multifinance, Fintech dan Koperasi Simpan Pinjam)': 8,
  'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools': 8,
  'Build Your Own Report-Summarizing Chatbot with GEN AI': 8,
  'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry': 8,
  'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals': 8,
  'Hybrid Coaching & Mentoring Skills in Digital Era': 8,
  'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit': 8,
  'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan': 8,
  'Cyber Security for Digital Banking & Fiintech in Indonesia: Pendalaman Ancaman Siber Dan Strategi Pertahanan Bank Digital & Konvensional Dengan AI Security Stack': 8,
  'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation': 8,
  'PDP (Perlindungan Data Pribadi) Dan Data Science': 8,
  'Flutter Expert: Building Enterprise-Grade Applications': 8,
  'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques': 8,
  'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS': 8,
  'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing': 8,
  'Digital Marketing & E Commerce & Social Media Selling': 8,

  // BNSP Series
  'Pelatihan & Sertifikasi BNSP Public Speaking': 8,
  'Pelatihan & Sertifikasi BNSP Pelayanan Prima': 8,
  'Pelatihan & Sertifikasi BNSP Public Relation Officer': 8,
  'Pelatihan & Sertifikasi BNSP Digital Marketing': 8,
  'Pelatihan & Sertifikasi BNSP Content Creator': 8,
  'Pelatihan & Sertifikasi BNSP Operator Komputer Madya (Ms Office Pendukung Perkantoran)': 8,
  'Pelatihan & Sertifikasi BNSP Training of Trainer Level 4': 12,
  'Pelatihan & Sertifikasi BNSP Training of Trainer Level 3': 8,
  'Pelatihan & Sertifikasi BNSP Supply Chain Management': 12,
  'Pelatihan & Sertifikasi BNSP Warehouse Supervisor': 8,
  'Pelatihan & Sertifikasi BNSP Freight Forwarder': 8,
  'Pelatihan & Sertifikasi BNSP Warehouse Operator': 8,
  'Pelatihan & Sertifikasi BNSP Logistics Administrative Officer': 8,
  'Pelatihan & Sertifikasi BNSP Procurement Staff': 8,
  'Pelatihan & Sertifikasi BNSP Procurement Supervisor': 8,
  'Pelatihan & Sertifikasi BNSP Procurement Manager': 12,
  'Pelatihan & Sertifikasi BNSP Human Resource Management - Staff SDM': 8,
  'Pelatihan & Sertifikasi BNSP Human Resource Management - Supervisor SDM': 8,
  'Pelatihan & Sertifikasi BNSP Human Resource Management - Manager SDM': 8,
  'Pelatihan & Sertifikasi BNSP Data Analyst': 8,
  'Pelatihan & Sertifikasi BNSP Cyber Security Analyst': 8,

  // ESG Series
  'Pendidikan sebagai Katalisator Bisnis Keberlanjutan dalam Kebijakan ESG': 4,

  // Sales & Marketing Series
  'Sales & Marketing Management': 4,
  'Digital Marketing Untuk Bisnis B2B': 4,
  'Optimalisasi Social Media Branding Menggunakan Storytelling': 4,

  // HC Training Series
  'Human Capital Role & Practice in Merger & Acquisition': 4,

  // Office Administration Series
  'Modern Warehouse Management in Digital Era': 4,
  'Purchasing & Procurement era Digital Industry 4.0 & New Normal': 4,

  // Leadership Series
  'Business Leadership through Excellence Execution': 4,

  // Credit & Collection Series
  'Aspek Legal Pembiayaan & Penagihan Kartu Kredit': 4,
  'Graphonomy & Graphology: Pencegahan Pemalsuan Tanda Tangan & Penipuan Dokumen di Era New Normal': 4,
};

let totalUpdated = 0;
let alreadyHasSesi = 0;
let notFoundInMapping = 0;

// Update each series
for (const [seriesKey, seriesArray] of Object.entries(db)) {
  if (!Array.isArray(seriesArray) || seriesArray.length === 0) continue;

  const seriesData = seriesArray[0];
  if (!seriesData.data || !Array.isArray(seriesData.data)) continue;

  console.log(`\n📁 ${seriesKey}:`);
  let seriesUpdated = 0;

  seriesData.data.forEach((programData) => {
    const programTitle = Object.keys(programData).find(
      (key) => key !== 'id' && key !== 'sesi'
    );

    if (!programTitle) return;

    // Check if already has sesi
    if (programData.sesi) {
      alreadyHasSesi++;
      return;
    }

    // Look up in mapping
    const sesiValue = sesiMapping[programTitle];
    
    if (sesiValue) {
      programData.sesi = sesiValue;
      console.log(`   ✅ "${programTitle}" → sesi: ${sesiValue}`);
      totalUpdated++;
      seriesUpdated++;
    } else {
      // Try to infer from schedule count
      const schedules = programData[programTitle];
      if (Array.isArray(schedules)) {
        const scheduleCount = schedules.length;
        // Most programs: 4 schedules = 8 sesi (2 days each)
        const inferredSesi = scheduleCount * 2;
        programData.sesi = inferredSesi;
        console.log(`   ⚠️  "${programTitle}" → sesi: ${inferredSesi} (inferred from ${scheduleCount} schedules)`);
        totalUpdated++;
        seriesUpdated++;
      } else {
        console.log(`   ❌ "${programTitle}" → NOT FOUND in mapping and no schedules`);
        notFoundInMapping++;
      }
    }
  });

  if (seriesUpdated > 0) {
    console.log(`   Updated: ${seriesUpdated} programs`);
  }
}

// Save updated database
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');

console.log('\n' + '='.repeat(80));
console.log('\n✅ SELESAI!\n');
console.log(`📊 Statistik:`);
console.log(`   - Sudah ada field sesi: ${alreadyHasSesi} programs`);
console.log(`   - Ditambahkan field sesi: ${totalUpdated} programs`);
console.log(`   - Tidak ditemukan: ${notFoundInMapping} programs`);
console.log(`\n💾 Database updated: ${dbPath}\n`);
