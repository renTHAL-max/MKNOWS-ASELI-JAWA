import XLSX from 'xlsx';
import fs from 'fs';

// Read Excel file
const workbook = XLSX.readFile('public/utility/xlsx/Jadwal_Public_Training_M-Knows_Consulting_2026.xlsx');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const excelData = XLSX.utils.sheet_to_json(worksheet);

// Read db.json
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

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

// Parse Excel data into structured format
const excelPrograms = [];
let currentSection = '';

for (let i = 2; i < excelData.length; i++) {
  const row = excelData[i];
  
  // Check if it's a section header
  if (row.__EMPTY && !row['Tabel Public Training M-Knows Consulting 2026']) {
    currentSection = row.__EMPTY;
    continue;
  }
  
  // Check if it's a training program
  if (row.__EMPTY && row['Tabel Public Training M-Knows Consulting 2026']) {
    const program = {
      no: row['Tabel Public Training M-Knows Consulting 2026'],
      judul: row.__EMPTY,
      sesi: row.__EMPTY_1,
      section: currentSection,
      jadwal: []
    };
    
    // Extract schedules from each month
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

console.log('=== TOTAL PROGRAMS IN EXCEL ===');
console.log('Total programs:', excelPrograms.length);

// Find programs in db.json
const newTraining = dbData['new-training-2026'];
let mismatches = [];

if (newTraining && newTraining.length > 0 && newTraining[0].data) {
  console.log('\n=== CHECKING NEW TRAINING 2026 ===');
  
  newTraining[0].data.forEach((dbProgram) => {
    const dbTitle = Object.keys(dbProgram)[1]; // Get the title (skip 'id')
    const dbSchedules = dbProgram[dbTitle];
    
    // Find matching program in Excel
    const excelProgram = excelPrograms.find(p => 
      p.judul.toLowerCase().includes(dbTitle.toLowerCase().substring(0, 20)) ||
      dbTitle.toLowerCase().includes(p.judul.toLowerCase().substring(0, 20))
    );
    
    if (excelProgram) {
      const excelJadwal = excelProgram.jadwal;
      const dbJadwal = dbSchedules.map(s => s.data);
      
      // Compare schedules
      const isMatch = JSON.stringify(excelJadwal.sort()) === JSON.stringify(dbJadwal.sort());
      
      if (!isMatch) {
        mismatches.push({
          title: dbTitle,
          excel: excelJadwal,
          db: dbJadwal,
          excelCount: excelJadwal.length,
          dbCount: dbJadwal.length
        });
      }
    }
  });
}

console.log(`\n=== FOUND ${mismatches.length} MISMATCHES ===\n`);

mismatches.forEach((mismatch, index) => {
  console.log(`${index + 1}. ${mismatch.title}`);
  console.log(`   Excel (${mismatch.excelCount}): ${mismatch.excel.join(', ')}`);
  console.log(`   DB (${mismatch.dbCount}):    ${mismatch.db.join(', ')}`);
  console.log('');
});

// Save to file for reference
fs.writeFileSync('jadwal-mismatches.json', JSON.stringify(mismatches, null, 2));
console.log('Saved detailed mismatches to jadwal-mismatches.json');
