import fs from 'fs';

// Data jadwal baru dari VERSI BARU.xlsx yang sudah disesuaikan dengan hari kerja 2027
const newSchedules = {
  'new-training-2026': {
    'Strategic Digital Learning & Development Using AI': ['21-22 Jan', '11-12 Feb', '15-16 Apr', '12-13 Jul', '4-5 Okt'],
    'AI-Powered LMS Optimization & People Analytics': ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Okt', '15-16 Des'],
    'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI': ['14-15 Jan', '3-4 Feb', '7-8 Apr', '7-8 Jun', '13-14 Sep', '6-7 Des'],
    'Data Driven Decision Making': ['4-4 Feb', '7-7 Apr', '7-7 Jun', '13-13 Sep', '6-6 Des'],
    'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro': ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'],
    'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools': ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agu', '25-26 Okt', '13-14 Des'],
    'Build Your Own Report-Summarizing Chatbot with GEN AI': ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Okt', '15-16 Des'],
    'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry': ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agu', '25-26 Okt', '13-14 Des'],
    'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals': ['14-15 Jan', '3-4 Feb', '10-11 Mei', '9-10 Agu', '4-5 Nov'],
    'Hybrid Coaching & Mentoring Skills in Digital Era': ['21-22 Jan', '11-12 Feb', '15-16 Apr', '12-13 Jul', '4-5 Okt'],
    'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit': ['14-15 Jan', '3-4 Feb', '12-13 Apr', '5-6 Jul', '15-16 Sep', '10-11 Nov'],
    'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan': ['14-15 Jan', '3-4 Feb', '12-13 Apr', '5-6 Jul', '15-16 Sep', '10-11 Nov'],
    'Cyber Security for Digital Banking & Fiintech in Indonesia': ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'],
    'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation': ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agu', '25-26 Okt', '13-14 Des'],
    'PDP (Perlindungan Data Pribadi) Dan Data Science': ['14-15 Jan', '3-4 Feb', '7-8 Apr', '7-8 Jun', '13-14 Sep', '6-7 Des'],
    'Flutter Expert: Building Enterprise-Grade Applications': ['21-22 Jan', '16-17 Feb', '13-14 Mei', '19-20 Jul', '21-22 Sep', '17-18 Nov'],
    'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques': ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'],
    'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS': ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Okt', '15-16 Des'],
    'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing': ['21-22 Jan', '11-12 Feb', '4-5 Mar', '14-15 Jun', '12-13 Agu', '13-14 Okt'],
    'Digital Marketing & E Commerce & Social Media Selling': ['21-22 Jan', '11-12 Feb', '4-5 Mar', '14-15 Jun', '12-13 Agu', '13-14 Okt']
  }
};

console.log('📝 Applying NEW schedules from VERSI BARU.xlsx (2027)...\n');

const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));
let updatedCount = 0;

Object.entries(newSchedules).forEach(([seriesKey, programs]) => {
  const series = dbData[seriesKey];
  if (!series || !series[0] || !series[0].data) return;
  
  console.log(`📂 Updating ${seriesKey}...`);
  
  Object.entries(programs).forEach(([programTitle, schedules]) => {
    const dbProgIndex = series[0].data.findIndex(dbProg => {
      const title = Object.keys(dbProg).find(k => k !== 'id');
      return title && title === programTitle;
    });
    
    if (dbProgIndex !== -1) {
      const dbProg = series[0].data[dbProgIndex];
      const title = Object.keys(dbProg).find(k => k !== 'id');
      
      if (title) {
        const newSchedules = schedules.map((date, idx) => ({
          id: idx + 1,
          data: date
        }));
        
        dbProg[title] = newSchedules;
        updatedCount++;
        console.log(`  ✓ ${title.substring(0, 70)}...`);
      }
    }
  });
  console.log('');
});

// Save
fs.writeFileSync('src/DB/db.json', JSON.stringify(dbData, null, 2));

console.log(`✅ Updated ${updatedCount} programs with NEW 2027 schedules!`);
console.log('📄 Database saved: src/DB/db.json');
console.log('\n🎉 All schedules now match VERSI BARU.xlsx!');
