import XLSX from 'xlsx';
import fs from 'fs';

// Read Excel file
const workbook = XLSX.readFile('public/utility/xlsx/Jadwal_Public_Training_M-Knows_Consulting_2026.xlsx');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const excelData = XLSX.utils.sheet_to_json(worksheet);

// Month mapping
const monthMap = {
  '__EMPTY_2': 'Jan',
  '__EMPTY_3': 'Feb',
  '__EMPTY_4': 'Mar',
  '__EMPTY_5': 'Apr',
  '__EMPTY_6': 'Mei',
  '__EMPTY_7': 'Jun',
  '__EMPTY_8': 'Jul',
  '__EMPTY_9': 'Agu',
  '__EMPTY_10': 'Sep',
  '__EMPTY_11': 'Okt',
  '__EMPTY_12': 'Nov',
  '__EMPTY_13': 'Des'
};

// Parse Excel data
const excelPrograms = [];
let currentSection = '';

for (let i = 2; i < excelData.length; i++) {
  const row = excelData[i];
  
  if (row.__EMPTY && !row['Tabel Public Training M-Knows Consulting 2026']) {
    currentSection = row.__EMPTY;
    continue;
  }
  
  if (row.__EMPTY && row['Tabel Public Training M-Knows Consulting 2026']) {
    const program = {
      no: row['Tabel Public Training M-Knows Consulting 2026'],
      judul: row.__EMPTY,
      sesi: row.__EMPTY_1,
      section: currentSection,
      jadwal: []
    };
    
    Object.keys(monthMap).forEach(key => {
      if (row[key]) {
        const dateValue = String(row[key]).replace('*', '').trim();
        if (dateValue && dateValue !== '') {
          program.jadwal.push(`${dateValue} ${monthMap[key]}`);
        }
      }
    });
    
    excelPrograms.push(program);
  }
}

// Read db.json
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

// Corrections mapping - exact title matches
const corrections = [
  {
    dbTitle: 'Strategic Digital Learning & Development Using AI',
    excelJudul: 'Strategic Digital Learning & Development using AI'
  },
  {
    dbTitle: 'AI-Powered LMS Optimization & People Analytics',
    excelJudul: 'AI-Powered LMS Optimization & People Analytics'
  },
  {
    dbTitle: 'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI',
    excelJudul: 'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI'
  },
  {
    dbTitle: 'Data Driven Decision Making',
    excelJudul: 'Data Driven Decision Making'
  },
  {
    dbTitle: 'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro',
    excelJudul: 'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro'
  },
  {
    dbTitle: 'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools',
    excelJudul: 'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools'
  },
  {
    dbTitle: 'Build Your Own Report-Summarizing Chatbot with GEN AI',
    excelJudul: 'Build Your Own Report-Summarizing Chatbot with GEN AI'
  },
  {
    dbTitle: 'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry',
    excelJudul: 'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry'
  },
  {
    dbTitle: 'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals',
    excelJudul: 'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals'
  },
  {
    dbTitle: 'Hybrid Coaching & Mentoring Skills in Digital Era',
    excelJudul: 'Hybrid Coaching & Mentoring Skills in Digital Era'
  },
  {
    dbTitle: 'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit',
    excelJudul: 'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit'
  },
  {
    dbTitle: 'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan',
    excelJudul: 'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan'
  },
  {
    dbTitle: 'Cyber Security for Digital Banking & Fiintech in Indonesia',
    excelJudul: 'Cyber Security for Digital Banking & Fiintech in Indonesia'
  },
  {
    dbTitle: 'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation',
    excelJudul: 'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation'
  },
  {
    dbTitle: 'PDP (Perlindungan Data Pribadi) Dan Data Science',
    excelJudul: 'PDP (Perlindungan Data Pribadi) Dan Data Science'
  },
  {
    dbTitle: 'Flutter Expert: Building Enterprise-Grade Applications',
    excelJudul: 'Flutter Expert: Building Enterprise-Grade Applications'
  },
  {
    dbTitle: 'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques',
    excelJudul: 'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques'
  },
  {
    dbTitle: 'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS',
    excelJudul: 'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS'
  },
  {
    dbTitle: 'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing',
    excelJudul: 'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing'
  },
  {
    dbTitle: 'Digital Marketing & E Commerce & Social Media Selling',
    excelJudul: 'Digital Marketing & E Commerce & Social Media Selling'
  }
];

// Apply corrections
let correctedCount = 0;
const newTraining = dbData['new-training-2026'];

if (newTraining && newTraining.length > 0 && newTraining[0].data) {
  corrections.forEach(correction => {
    // Find in db.json
    const dbProgramIndex = newTraining[0].data.findIndex(item => {
      const title = Object.keys(item)[1];
      return title === correction.dbTitle;
    });
    
    if (dbProgramIndex !== -1) {
      // Find in Excel
      const excelProgram = excelPrograms.find(p => p.judul === correction.excelJudul);
      
      if (excelProgram) {
        // Update schedules
        const dbProgram = newTraining[0].data[dbProgramIndex];
        const dbTitle = Object.keys(dbProgram)[1];
        
        // Create new schedule array
        const newSchedules = excelProgram.jadwal.map((jadwal, index) => ({
          id: index + 1,
          data: jadwal
        }));
        
        dbProgram[dbTitle] = newSchedules;
        correctedCount++;
        
        console.log(`✓ Fixed: ${dbTitle}`);
        console.log(`  New schedules: ${excelProgram.jadwal.join(', ')}`);
      }
    }
  });
}

// Save corrected db.json
fs.writeFileSync('src/DB/db.json', JSON.stringify(dbData, null, 2));
console.log(`\n✓ Successfully corrected ${correctedCount} programs in db.json`);
