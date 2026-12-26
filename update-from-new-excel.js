import XLSX from 'xlsx';
import fs from 'fs';

console.log('📖 Reading NEW Excel file (VERSI BARU)...');
const workbook = XLSX.readFile('public/utility/xlsx/VERSI BARU.xlsx');
const worksheet = workbook.Sheets[workbook.SheetNames[0]];
const excelData = XLSX.utils.sheet_to_json(worksheet);

const monthMap = {
  '__EMPTY_2': 'Jan', '__EMPTY_3': 'Feb', '__EMPTY_4': 'Mar', '__EMPTY_5': 'Apr',
  '__EMPTY_6': 'Mei', '__EMPTY_7': 'Jun', '__EMPTY_8': 'Jul', '__EMPTY_9': 'Agu',
  '__EMPTY_10': 'Sep', '__EMPTY_11': 'Okt', '__EMPTY_12': 'Nov', '__EMPTY_13': 'Des'
};

// Parse Excel
const programs = [];
let currentSection = '';

for (let i = 2; i < excelData.length; i++) {
  const row = excelData[i];
  
  if (row.__EMPTY && !row['Tabel Public Training M-Knows Consulting 2027']) {
    currentSection = row.__EMPTY;
    continue;
  }
  
  if (row.__EMPTY && row['Tabel Public Training M-Knows Consulting 2027']) {
    const program = {
      no: row['Tabel Public Training M-Knows Consulting 2027'],
      judul: row.__EMPTY,
      section: currentSection,
      jadwal: []
    };
    
    Object.keys(monthMap).forEach(key => {
      if (row[key]) {
        let dateValue = String(row[key]).trim();
        // Handle single day format (e.g., "4" or "12")
        if (dateValue && !dateValue.includes('-')) {
          // Single day, make it same day (e.g., "4" becomes "4-4")
          dateValue = `${dateValue}-${dateValue}`;
        }
        if (dateValue && dateValue !== '') {
          program.jadwal.push(`${dateValue} ${monthMap[key]}`);
        }
      }
    });
    
    programs.push(program);
  }
}

console.log(`✓ Found ${programs.length} programs in NEW Excel\n`);

// Read db.json
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

// Series mapping
const sectionToSeriesKey = {
  'New Training 2027': 'new-training-2026',
  'Sales & Marketing Series 2027': 'sales-marketing-series',
  'Credit & Collection Series 2027': 'credit-collection-series',
  'HC and Training Series 2027': 'hc-training-series',
  'Finance Series 2027': 'finance-series',
  'Office & Administration Series 2027': 'office-adm-series',
  'Leadership & Managerial Series 2027': 'leadership-series',
  'Sertifikasi BNSP Series 2027': 'bnsp-series',
  'Environmental, Social, and Governance Series 2027': 'esg-series'
};

let updatedCount = 0;
const updateLog = [];

Object.entries(sectionToSeriesKey).forEach(([section, seriesKey]) => {
  const sectionPrograms = programs.filter(p => p.section === section);
  const series = dbData[seriesKey];
  
  if (!series || !series[0] || !series[0].data) {
    console.log(`⚠️  Series not found: ${seriesKey}`);
    return;
  }
  
  console.log(`\n📂 Updating ${section}...`);
  
  sectionPrograms.forEach(excelProg => {
    // Find matching program in db.json
    const dbProgIndex = series[0].data.findIndex(dbProg => {
      const title = Object.keys(dbProg).find(k => k !== 'id');
      if (!title) return false;
      
      // Normalize for comparison
      const normalize = (str) => str.toLowerCase().replace(/[^\w\s]/g, '').trim();
      return normalize(title).includes(normalize(excelProg.judul.substring(0, 30))) ||
             normalize(excelProg.judul).includes(normalize(title.substring(0, 30)));
    });
    
    if (dbProgIndex !== -1) {
      const dbProg = series[0].data[dbProgIndex];
      const title = Object.keys(dbProg).find(k => k !== 'id');
      
      if (title) {
        const oldSchedules = dbProg[title].map(s => s.data).join(', ');
        const newSchedules = excelProg.jadwal.map((date, idx) => ({
          id: idx + 1,
          data: date
        }));
        
        dbProg[title] = newSchedules;
        updatedCount++;
        
        updateLog.push({
          program: title,
          old: oldSchedules,
          new: excelProg.jadwal.join(', ')
        });
        
        console.log(`  ✓ ${title.substring(0, 60)}...`);
      }
    } else {
      console.log(`  ⚠️  Not found in DB: ${excelProg.judul.substring(0, 60)}...`);
    }
  });
});

// Save updated db.json
fs.writeFileSync('src/DB/db.json', JSON.stringify(dbData, null, 2));

console.log(`\n✅ Successfully updated ${updatedCount} programs!`);
console.log('📄 Saved to src/DB/db.json');

// Save update log
fs.writeFileSync('update-log-new-excel.json', JSON.stringify(updateLog, null, 2));
console.log('📝 Update log saved to update-log-new-excel.json');

console.log(`\n📊 Summary:`);
console.log(`   Total programs in Excel: ${programs.length}`);
console.log(`   Successfully updated: ${updatedCount}`);
console.log(`   Not found: ${programs.length - updatedCount}`);
