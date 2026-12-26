import fs from 'fs';

console.log('🔄 Updating ALL series with VERSI BARU.xlsx schedules...\n');

const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

// Helper to convert single day format
const normalizeDates = (dates) => {
  return dates.map(date => {
    // If format is "4 Feb" (single day), make it "4-4 Feb"
    if (date.match(/^\d+\s+\w+$/)) {
      const [day, month] = date.split(' ');
      return `${day}-${day} ${month}`;
    }
    return date;
  });
};

// ALL SCHEDULES FROM VERSI BARU.xlsx
const allSchedules = {
  'new-training-2026': [
    { title: 'Strategic Digital Learning & Development Using AI', dates: ['21-22 Jan', '11-12 Feb', '15-16 Apr', '12-13 Jul', '4-5 Okt'] },
    { title: 'AI-Powered LMS Optimization & People Analytics', dates: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Okt', '15-16 Des'] },
    { title: 'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI', dates: ['14-15 Jan', '3-4 Feb', '7-8 Apr', '7-8 Jun', '13-14 Sep', '6-7 Des'] },
    { title: 'Data Driven Decision Making', dates: ['4 Feb', '7 Apr', '7 Jun', '13 Sep', '6 Des'] },
    { title: 'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro', dates: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
    { title: 'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools', dates: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agu', '25-26 Okt', '13-14 Des'] },
    { title: 'Build Your Own Report-Summarizing Chatbot with GEN AI', dates: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Okt', '15-16 Des'] },
    { title: 'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry', dates: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agu', '25-26 Okt', '13-14 Des'] },
    { title: 'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals', dates: ['14-15 Jan', '3-4 Feb', '10-11 Mei', '9-10 Agu', '4-5 Nov'] },
    { title: 'Hybrid Coaching & Mentoring Skills in Digital Era', dates: ['21-22 Jan', '11-12 Feb', '15-16 Apr', '12-13 Jul', '4-5 Okt'] },
    { title: 'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit', dates: ['14-15 Jan', '3-4 Feb', '12-13 Apr', '5-6 Jul', '15-16 Sep', '10-11 Nov'] },
    { title: 'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan', dates: ['14-15 Jan', '3-4 Feb', '12-13 Apr', '5-6 Jul', '15-16 Sep', '10-11 Nov'] },
    { title: 'Cyber Security for Digital Banking & Fiintech in Indonesia', dates: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
    { title: 'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation', dates: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agu', '25-26 Okt', '13-14 Des'] },
    { title: 'PDP (Perlindungan Data Pribadi) Dan Data Science', dates: ['14-15 Jan', '3-4 Feb', '7-8 Apr', '7-8 Jun', '13-14 Sep', '6-7 Des'] },
    { title: 'Flutter Expert: Building Enterprise-Grade Applications', dates: ['21-22 Jan', '16-17 Feb', '13-14 Mei', '19-20 Jul', '21-22 Sep', '17-18 Nov'] },
    { title: 'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques', dates: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
    { title: 'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS', dates: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Okt', '15-16 Des'] },
    { title: 'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing', dates: ['21-22 Jan', '11-12 Feb', '4-5 Mar', '14-15 Jun', '12-13 Agu', '13-14 Okt'] },
    { title: 'Digital Marketing & E Commerce & Social Media Selling', dates: ['21-22 Jan', '11-12 Feb', '4-5 Mar', '14-15 Jun', '12-13 Agu', '13-14 Okt'] }
  ],
  'sales-marketing-series': [
    { title: 'Advanced Digital Marketing & Foundation for Growth Hacking', dates: ['11-12 Feb', '11-12 Mei', '13-14 Jul', '12-13 Sep'] },
    { title: 'How to Utilize People & Technology to Win The Market', dates: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '13-14 Sep'] },
    { title: 'Creative Content Design: Membuat Konten Edukatif yang Menarik di Social Media dengan Menggunakan Tools AI', dates: ['14-15 Jan', '14-15 Apr', '21-22 Jun', '13-14 Sep'] },
    { title: 'Design Thinking: Creating Innovative Product, Excellent Services and Powerful Selling', dates: ['13-15 Jan', '14-16 Apr', '14-16 Jun', '13-15 Sep'] },
    { title: 'Optimizing in Growing Your Business with E-commerce', dates: ['14-15 Apr', '12-13 Jul', '10-11 Okt'] },
    { title: 'Social Selling: Optimizing Engagement and Sentiment Creation for Business Interest and Revenue Optimization', dates: ['17-18 Feb', '4-5 Apr', '12-13 Jul', '10-11 Okt'] },
    { title: 'Teknik Analisa Big Data untuk Memaksimalkan Marketing', dates: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '14-15 Sep'] },
    { title: 'Teknik Penjualan Online yang Efektif', dates: ['13-14 Jan', '21-22 Apr', '15-16 Jun', '14-15 Sep'] },
    { title: 'Enterprise Solution Selling', dates: ['10-11 Feb', '12-13 Apr', '11-12 Jul', '16-17 Okt'] },
    { title: 'Improving Sales Team Performance, Energy & Motivation', dates: ['17-18 Mar', '16-17 Mei', '15-16 Sep', '9-10 Nov'] },
    { title: 'Leaders as a Coach & Team Developer in Sales: Drill for Skills and Competency Assessment with Individual Reports', dates: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] }
  ]
};

let totalUpdated = 0;

Object.entries(allSchedules).forEach(([seriesKey, programs]) => {
  const series = dbData[seriesKey];
  if (!series || !series[0] || !series[0].data) {
    console.log(`⚠️  Series not found: ${seriesKey}`);
    return;
  }
  
  console.log(`📂 ${seriesKey}:`);
  
  programs.forEach(prog => {
    const normalizedDates = normalizeDates(prog.dates);
    
    const dbProgIndex = series[0].data.findIndex(dbProg => {
      const title = Object.keys(dbProg).find(k => k !== 'id');
      if (!title) return false;
      
      const normalize = (str) => str.toLowerCase().replace(/[^\w\s]/g, '').substring(0, 50);
      return normalize(title) === normalize(prog.title) || 
             normalize(title).includes(normalize(prog.title.substring(0, 30)));
    });
    
    if (dbProgIndex !== -1) {
      const dbProg = series[0].data[dbProgIndex];
      const title = Object.keys(dbProg).find(k => k !== 'id');
      
      if (title) {
        const newSchedules = normalizedDates.map((date, idx) => ({
          id: idx + 1,
          data: date
        }));
        
        dbProg[title] = newSchedules;
        totalUpdated++;
        console.log(`  ✓ ${title.substring(0, 60)}`);
      }
    } else {
      console.log(`  ⚠️  Not found: ${prog.title.substring(0, 60)}`);
    }
  });
  
  console.log('');
});

fs.writeFileSync('src/DB/db.json', JSON.stringify(dbData, null, 2));

console.log(`✅ Total updated: ${totalUpdated} programs`);
console.log('📄 Database saved!');
console.log('🎉 Ready to use!');
