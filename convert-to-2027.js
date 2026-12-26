import fs from 'fs';

// Tanggal merah dan cuti bersama 2027
const holidays2027 = [
  // Tanggal Merah
  '2027-01-01', // Tahun Baru
  '2027-01-05', // Isra Miraj
  '2027-02-06', // Imlek
  '2027-03-08', // Nyepi
  '2027-03-10', // Lebaran
  '2027-03-11', // Lebaran
  '2027-03-26', // Jumat Agung
  '2027-03-28', // Paskah
  '2027-05-01', // Hari Buruh
  '2027-05-06', // Kenaikan Isa
  '2027-05-17', // Idul Adha
  '2027-05-20', // Waisak
  '2027-06-01', // Pancasila
  '2027-06-06', // Tahun Baru Islam
  '2027-08-15', // Maulid Nabi
  '2027-08-17', // Kemerdekaan
  '2027-12-25', // Natal
  '2027-12-26', // Isra Miraj
  // Cuti Bersama
  '2027-02-05',
  '2027-03-09',
  '2027-03-12',
  '2027-03-15',
  '2027-03-25',
  '2027-05-18',
  '2027-05-19',
  '2027-12-24'
];

const monthMap = {
  'Jan': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4,
  'Mei': 5, 'Jun': 6, 'Jul': 7, 'Agu': 8,
  'Sep': 9, 'Okt': 10, 'Nov': 11, 'Des': 12
};

const monthNameMap = {
  1: 'Jan', 2: 'Feb', 3: 'Mar', 4: 'Apr',
  5: 'Mei', 6: 'Jun', 7: 'Jul', 8: 'Agu',
  9: 'Sep', 10: 'Okt', 11: 'Nov', 12: 'Des'
};

// Parse date string "21-22 Jan" to Date objects
function parseDateRange(dateStr) {
  const match = dateStr.match(/(\d+)-(\d+)\s+(\w+)/);
  if (!match) return null;
  
  const [, day1, day2, month] = match;
  const monthNum = monthMap[month];
  
  return {
    day1: parseInt(day1),
    day2: parseInt(day2),
    month: monthNum,
    monthName: month
  };
}

// Check if date is weekend
function isWeekend(year, month, day) {
  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay();
  return dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
}

// Check if date is holiday
function isHoliday(year, month, day) {
  const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return holidays2027.includes(dateStr);
}

// Check if both days in range conflict with holidays/weekends
function hasConflict(year, month, day1, day2) {
  return isHoliday(year, month, day1) || isHoliday(year, month, day2) ||
         isWeekend(year, month, day1) || isWeekend(year, month, day2);
}

// Find next available date range
function findAvailableDate(year, month, day1, day2) {
  let currentDay1 = day1;
  let currentDay2 = day2;
  let currentMonth = month;
  let currentYear = year;
  
  // Try to find available date within reasonable range (max 60 days ahead)
  for (let offset = 0; offset < 60; offset++) {
    const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    
    // Check if current dates are valid and don't conflict
    if (currentDay1 <= daysInMonth && currentDay2 <= daysInMonth) {
      if (!hasConflict(currentYear, currentMonth, currentDay1, currentDay2)) {
        return {
          day1: currentDay1,
          day2: currentDay2,
          month: currentMonth,
          year: currentYear,
          monthName: monthNameMap[currentMonth]
        };
      }
    }
    
    // Move to next day
    currentDay1++;
    currentDay2++;
    
    // Handle month overflow - recalculate after incrementing
    const newDaysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    if (currentDay1 > newDaysInMonth) {
      currentMonth++;
      if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
      }
      currentDay1 = 1;
      currentDay2 = 2;
    } else if (currentDay2 > newDaysInMonth) {
      currentMonth++;
      if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
      }
      currentDay1 = 1;
      currentDay2 = 2;
    }
  }
  
  // If no available date found, return original
  return {
    day1: day1,
    day2: day2,
    month: month,
    year: year,
    monthName: monthNameMap[month]
  };
}

// Convert date string from 2026 to 2027
function convertTo2027(dateStr) {
  const parsed = parseDateRange(dateStr);
  if (!parsed) return dateStr;
  
  const { day1, day2, month } = parsed;
  
  // Find available date in 2027
  const available = findAvailableDate(2027, month, day1, day2);
  
  return `${available.day1}-${available.day2} ${available.monthName}`;
}

// Read db.json
console.log('Reading db.json...');
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

// Track conversions
const conversions = [];

// Convert all training programs
const seriesToConvert = [
  'new-training-2026',
  'tech-series',
  'bnsp-series',
  'esg-series',
  'finance-series',
  'office-adm-series',
  'leadership-series',
  'sales-marketing-series',
  'credit-collection-series',
  'hc-training-series'
];

let totalConverted = 0;

seriesToConvert.forEach(seriesKey => {
  const series = dbData[seriesKey];
  if (!series || !Array.isArray(series) || series.length === 0) return;
  
  const firstSeries = series[0];
  if (!firstSeries.data || !Array.isArray(firstSeries.data)) return;
  
  console.log(`\nConverting ${seriesKey}...`);
  
  firstSeries.data.forEach(program => {
    const programTitle = Object.keys(program).find(key => key !== 'id');
    if (!programTitle) return;
    
    const schedules = program[programTitle];
    if (!Array.isArray(schedules)) return;
    
    const originalSchedules = schedules.map(s => s.data);
    
    // Convert each schedule
    schedules.forEach(schedule => {
      if (schedule.data) {
        const originalDate = schedule.data;
        const convertedDate = convertTo2027(originalDate);
        schedule.data = convertedDate;
        
        if (originalDate !== convertedDate) {
          conversions.push({
            title: programTitle,
            original: originalDate,
            converted: convertedDate
          });
        }
      }
    });
    
    totalConverted++;
    console.log(`✓ ${programTitle}`);
  });
});

// Save updated db.json
fs.writeFileSync('src/DB/db.json', JSON.stringify(dbData, null, 2));
console.log(`\n✅ Successfully converted ${totalConverted} programs to 2027`);
console.log(`📅 Total date adjustments made: ${conversions.length}`);

// Save conversion log
fs.writeFileSync('conversion-log-2027.json', JSON.stringify(conversions, null, 2));
console.log('📝 Conversion log saved to conversion-log-2027.json');

// Show sample conversions
console.log('\n📋 Sample conversions (first 10):');
conversions.slice(0, 10).forEach((conv, idx) => {
  console.log(`${idx + 1}. ${conv.title}`);
  console.log(`   ${conv.original} → ${conv.converted}`);
});
