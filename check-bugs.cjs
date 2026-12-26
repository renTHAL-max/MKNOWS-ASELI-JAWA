const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

console.log('='.repeat(60));
console.log('🔍 BUG CHECKER - M-Knows Training Platform');
console.log('='.repeat(60));

let totalIssues = 0;

// 1. Check duplicate dates format (e.g., "4-4 Feb")
console.log('\n1️⃣ Checking for duplicate date formats (e.g., "4-4 Feb")...');
let duplicateDates = [];
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title && prog[title]) {
        prog[title].forEach(schedule => {
          if (schedule.data) {
            const match = schedule.data.match(/(\d+)-\1\s/);
            if (match) {
              duplicateDates.push({
                series,
                title,
                date: schedule.data
              });
            }
          }
        });
      }
    });
  }
});

if (duplicateDates.length > 0) {
  console.log(`   ❌ Found ${duplicateDates.length} duplicate date format(s):`);
  duplicateDates.slice(0, 5).forEach(d => {
    console.log(`      - "${d.title}" in ${d.series}: ${d.date}`);
  });
  totalIssues += duplicateDates.length;
} else {
  console.log('   ✅ No duplicate date formats found');
}

// 2. Check for programs without dates
console.log('\n2️⃣ Checking for programs without dates...');
let programsWithoutDates = [];
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title && prog[title]) {
        const schedules = prog[title].filter(s => s.data);
        if (schedules.length === 0) {
          programsWithoutDates.push({ series, title });
        }
      }
    });
  }
});

if (programsWithoutDates.length > 0) {
  console.log(`   ❌ Found ${programsWithoutDates.length} program(s) without dates:`);
  programsWithoutDates.slice(0, 5).forEach(p => {
    console.log(`      - "${p.title}" in ${p.series}`);
  });
  totalIssues += programsWithoutDates.length;
} else {
  console.log('   ✅ All programs have dates');
}

// 3. Check for duplicate program titles
console.log('\n3️⃣ Checking for duplicate program titles...');
let allTitles = [];
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title) {
        allTitles.push({ series, title });
      }
    });
  }
});

let titleCounts = {};
allTitles.forEach(item => {
  titleCounts[item.title] = (titleCounts[item.title] || 0) + 1;
});

let duplicates = Object.entries(titleCounts).filter(([_, count]) => count > 1);
if (duplicates.length > 0) {
  console.log(`   ⚠️  Found ${duplicates.length} duplicate title(s):`);
  duplicates.slice(0, 5).forEach(([title, count]) => {
    console.log(`      - "${title}" appears ${count} times`);
  });
  console.log('   ℹ️  Note: This is handled by deduplication in allPrograms.tsx');
} else {
  console.log('   ✅ No duplicate titles found');
}

// 4. Check for 2026 dates (should be 2027)
console.log('\n4️⃣ Checking for 2026 dates (should be 2027)...');
let dates2026 = [];
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title && prog[title]) {
        prog[title].forEach(schedule => {
          if (schedule.data && schedule.data.includes('2026')) {
            dates2026.push({
              series,
              title,
              date: schedule.data
            });
          }
        });
      }
    });
  }
});

if (dates2026.length > 0) {
  console.log(`   ⚠️  Found ${dates2026.length} date(s) with year 2026:`);
  dates2026.slice(0, 5).forEach(d => {
    console.log(`      - "${d.title}" in ${d.series}: ${d.date}`);
  });
  console.log('   ℹ️  Note: This is handled automatically in allPrograms.tsx (2026 → 2027)');
} else {
  console.log('   ✅ All dates use 2027');
}

// 5. Check for invalid date formats
console.log('\n5️⃣ Checking for invalid date formats...');
let invalidDates = [];
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title && prog[title]) {
        prog[title].forEach(schedule => {
          if (schedule.data) {
            // Expected format: "27-28 Jan 2027" or "4 Feb 2027"
            const validFormat = /^\d{1,2}(-\d{1,2})?\s+[A-Z][a-z]{2}\s+\d{4}$/;
            if (!validFormat.test(schedule.data)) {
              invalidDates.push({
                series,
                title,
                date: schedule.data
              });
            }
          }
        });
      }
    });
  }
});

if (invalidDates.length > 0) {
  console.log(`   ❌ Found ${invalidDates.length} invalid date format(s):`);
  invalidDates.slice(0, 5).forEach(d => {
    console.log(`      - "${d.title}" in ${d.series}: ${d.date}`);
  });
  totalIssues += invalidDates.length;
} else {
  console.log('   ✅ All dates follow valid format');
}

// 6. Check for missing schedule data
console.log('\n6️⃣ Checking for missing schedule data...');
let missingScheduleData = [];
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title && prog[title]) {
        prog[title].forEach((schedule, idx) => {
          if (!schedule.data || schedule.data.trim() === '') {
            missingScheduleData.push({
              series,
              title,
              scheduleIndex: idx
            });
          }
        });
      }
    });
  }
});

if (missingScheduleData.length > 0) {
  console.log(`   ❌ Found ${missingScheduleData.length} schedule(s) with missing data:`);
  missingScheduleData.slice(0, 5).forEach(s => {
    console.log(`      - "${s.title}" in ${s.series}, schedule #${s.scheduleIndex}`);
  });
  totalIssues += missingScheduleData.length;
} else {
  console.log('   ✅ All schedules have data');
}

// Summary
console.log('\n' + '='.repeat(60));
console.log('📊 SUMMARY');
console.log('='.repeat(60));
console.log(`Total programs: ${allTitles.length}`);
console.log(`Total schedules: ${allTitles.reduce((sum, item) => {
  const prog = data[item.series][0].data.find(p => Object.keys(p).includes(item.title));
  const title = Object.keys(prog).find(k => k !== 'id');
  return sum + (prog[title]?.filter(s => s.data).length || 0);
}, 0)}`);
console.log(`Unique programs after dedup: ${Object.keys(titleCounts).length}`);
console.log(`\nCritical issues: ${totalIssues}`);

if (totalIssues === 0) {
  console.log('\n✅ NO CRITICAL BUGS FOUND! Platform is ready.');
} else {
  console.log(`\n⚠️  ${totalIssues} issue(s) found that need attention.`);
}

console.log('='.repeat(60));
