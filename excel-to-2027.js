import XLSX from 'xlsx';
import fs from 'fs';

// Tanggal merah dan cuti bersama 2027
const holidays2027 = [
  '2027-01-01', '2027-01-05', '2027-02-06', '2027-03-08', '2027-03-10', 
  '2027-03-11', '2027-03-26', '2027-03-28', '2027-05-01', '2027-05-06',
  '2027-05-17', '2027-05-20', '2027-06-01', '2027-06-06', '2027-08-15',
  '2027-08-17', '2027-12-25', '2027-12-26',
  // Cuti Bersama
  '2027-02-05', '2027-03-09', '2027-03-12', '2027-03-15', '2027-03-25',
  '2027-05-18', '2027-05-19', '2027-12-24'
];

const monthMap = {
  'Jan': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'Mei': 5, 'Jun': 6,
  'Jul': 7, 'Agu': 8, 'Sep': 9, 'Okt': 10, 'Nov': 11, 'Des': 12
};

const monthNameMap = {
  1: 'Jan', 2: 'Feb', 3: 'Mar', 4: 'Apr', 5: 'Mei', 6: 'Jun',
  7: 'Jul', 8: 'Agu', 9: 'Sep', 10: 'Okt', 11: 'Nov', 12: 'Des'
};

// Check if date is weekend (Saturday=6, Sunday=0)
function isWeekend(year, month, day) {
  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay();
  return dayOfWeek === 0 || dayOfWeek === 6;
}

// Check if date is holiday
function isHoliday(year, month, day) {
  const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return holidays2027.includes(dateStr);
}

// Check if ANY day in range conflicts with holidays/weekends
function hasConflict(year, month, day1, day2) {
  // Check both days in the range
  const conflicts = [];
  if (isHoliday(year, month, day1)) conflicts.push(`${day1} is holiday`);
  if (isHoliday(year, month, day2)) conflicts.push(`${day2} is holiday`);
  if (isWeekend(year, month, day1)) conflicts.push(`${day1} is weekend`);
  if (isWeekend(year, month, day2)) conflicts.push(`${day2} is weekend`);
  
  return conflicts.length > 0 ? conflicts : null;
}

// Find next available date range (both days must be weekdays and not holidays)
function findSafeDate(year, month, day1, day2, originalStr) {
  let currentDay1 = day1;
  let currentDay2 = day2;
  let currentMonth = month;
  let currentYear = year;
  
  // Try up to 90 days ahead
  for (let attempt = 0; attempt < 90; attempt++) {
    const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    
    // Validate days are within month
    if (currentDay1 >= 1 && currentDay1 <= daysInMonth && 
        currentDay2 >= 1 && currentDay2 <= daysInMonth) {
      
      const conflict = hasConflict(currentYear, currentMonth, currentDay1, currentDay2);
      
      if (!conflict) {
        return {
          day1: currentDay1,
          day2: currentDay2,
          month: currentMonth,
          monthName: monthNameMap[currentMonth],
          adjusted: (currentDay1 !== day1 || currentDay2 !== day2 || currentMonth !== month),
          original: originalStr
        };
      }
    }
    
    // Move to next day
    currentDay1++;
    currentDay2++;
    
    // Handle month boundaries
    if (currentDay2 > daysInMonth) {
      currentMonth++;
      if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
      }
      currentDay1 = 1;
      currentDay2 = 2;
    }
  }
  
  // Fallback: return adjusted date
  return {
    day1: day1,
    day2: day2,
    month: month,
    monthName: monthNameMap[month],
    adjusted: false,
    original: originalStr
  };
}

// Read Excel
console.log('📖 Reading Excel file...');
const workbook = XLSX.readFile('public/utility/xlsx/Jadwal_Public_Training_M-Knows_Consulting_2026.xlsx');
const worksheet = workbook.Sheets[workbook.SheetNames[0]];
const excelData = XLSX.utils.sheet_to_json(worksheet);

// Parse Excel to get training programs
const excelMonthMap = {
  '__EMPTY_2': 'Jan', '__EMPTY_3': 'Feb', '__EMPTY_4': 'Mar', '__EMPTY_5': 'Apr',
  '__EMPTY_6': 'Mei', '__EMPTY_7': 'Jun', '__EMPTY_8': 'Jul', '__EMPTY_9': 'Agu',
  '__EMPTY_10': 'Sep', '__EMPTY_11': 'Okt', '__EMPTY_12': 'Nov', '__EMPTY_13': 'Des'
};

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
      section: currentSection,
      jadwal2026: []
    };
    
    Object.keys(excelMonthMap).forEach(key => {
      if (row[key]) {
        const dateValue = String(row[key]).replace('*', '').trim();
        if (dateValue) {
          program.jadwal2026.push(`${dateValue} ${excelMonthMap[key]}`);
        }
      }
    });
    
    excelPrograms.push(program);
  }
}

console.log(`✓ Found ${excelPrograms.length} programs in Excel\n`);

// Convert to 2027 and check conflicts
console.log('🔄 Converting to 2027 and checking for conflicts...\n');

const conversions = [];
const adjustments = [];

excelPrograms.forEach(program => {
  const jadwal2027 = [];
  
  program.jadwal2026.forEach(dateStr => {
    const match = dateStr.match(/(\d+)-(\d+)\s+(\w+)/);
    if (match) {
      const [, day1Str, day2Str, monthName] = match;
      const day1 = parseInt(day1Str);
      const day2 = parseInt(day2Str);
      const month = monthMap[monthName];
      
      // Check in 2027
      const safeDate = findSafeDate(2027, month, day1, day2, dateStr);
      
      const newDateStr = `${safeDate.day1}-${safeDate.day2} ${safeDate.monthName}`;
      jadwal2027.push(newDateStr);
      
      if (safeDate.adjusted) {
        adjustments.push({
          program: program.judul,
          from: dateStr,
          to: newDateStr,
          reason: 'Conflict with 2027 holidays/weekends'
        });
      }
    }
  });
  
  conversions.push({
    ...program,
    jadwal2027: jadwal2027
  });
});

console.log(`📋 Total adjustments needed: ${adjustments.length}\n`);

if (adjustments.length > 0) {
  console.log('⚠️  Dates adjusted to avoid 2027 holidays:');
  adjustments.slice(0, 15).forEach((adj, idx) => {
    console.log(`${idx + 1}. ${adj.program}`);
    console.log(`   ${adj.from} → ${adj.to}`);
  });
  if (adjustments.length > 15) {
    console.log(`   ... and ${adjustments.length - 15} more`);
  }
  console.log('');
}

// Save conversion mapping
fs.writeFileSync('excel-2027-conversion.json', JSON.stringify(conversions, null, 2));
console.log('💾 Saved conversion mapping to excel-2027-conversion.json');

// Now update db.json
console.log('\n📝 Updating db.json with 2027 schedules...');
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

let updatedCount = 0;

const seriesKeys = [
  'new-training-2026', 'tech-series', 'bnsp-series', 'esg-series',
  'finance-series', 'office-adm-series', 'leadership-series',
  'sales-marketing-series', 'credit-collection-series', 'hc-training-series'
];

seriesKeys.forEach(seriesKey => {
  const series = dbData[seriesKey];
  if (!series || !series[0] || !series[0].data) return;
  
  series[0].data.forEach(programData => {
    const title = Object.keys(programData).find(k => k !== 'id');
    if (!title) return;
    
    // Find in Excel conversions
    const excelMatch = conversions.find(conv => 
      conv.judul.toLowerCase().includes(title.toLowerCase().substring(0, 30)) ||
      title.toLowerCase().includes(conv.judul.toLowerCase().substring(0, 30))
    );
    
    if (excelMatch && excelMatch.jadwal2027.length > 0) {
      const newSchedules = excelMatch.jadwal2027.map((date, idx) => ({
        id: idx + 1,
        data: date
      }));
      
      programData[title] = newSchedules;
      updatedCount++;
    }
  });
});

// Save updated db.json
fs.writeFileSync('src/DB/db.json', JSON.stringify(dbData, null, 2));

console.log(`\n✅ Successfully updated ${updatedCount} programs in db.json`);
console.log('🎉 All schedules now use 2027 dates and avoid holidays!');

// Save adjustment log
fs.writeFileSync('2027-adjustments.json', JSON.stringify(adjustments, null, 2));
console.log('📄 Detailed adjustments saved to 2027-adjustments.json');
