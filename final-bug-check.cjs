const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

console.log('='.repeat(70));
console.log('🔍 FINAL BUG CHECK - M-Knows Training Platform');
console.log('='.repeat(70));

let stats = {
  total: 0,
  withSesi: 0,
  withoutSesi: 0,
  '1Day': 0,
  '2Days': 0,
  '3Days': 0,
  invalidDates: 0,
  missingDates: 0
};

console.log('\n📊 Analyzing database...\n');

Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id' && k !== 'sesi');
      if (title && prog[title]) {
        stats.total++;
        
        // Check sesi field
        if (prog.sesi) {
          stats.withSesi++;
          
          // Classify by days
          if (prog.sesi >= 12) stats['3Days']++;
          else if (prog.sesi >= 8) stats['2Days']++;
          else stats['1Day']++;
        } else {
          stats.withoutSesi++;
          
          // Fallback to schedule count
          const scheduleCount = prog[title].length;
          if (scheduleCount >= 12) stats['3Days']++;
          else if (scheduleCount >= 8) stats['2Days']++;
          else stats['1Day']++;
        }
        
        // Check dates
        prog[title].forEach(schedule => {
          if (!schedule.data || schedule.data.trim() === '') {
            stats.missingDates++;
          } else if (!schedule.data.includes('2027')) {
            stats.invalidDates++;
          }
        });
      }
    });
  }
});

console.log('✅ Database Statistics:');
console.log(`   Total programs: ${stats.total}`);
console.log(`   With sesi field: ${stats.withSesi} (${((stats.withSesi/stats.total)*100).toFixed(1)}%)`);
console.log(`   Without sesi field: ${stats.withoutSesi} (${((stats.withoutSesi/stats.total)*100).toFixed(1)}%)`);
console.log('');
console.log('📈 Program Distribution:');
console.log(`   1 Day programs: ${stats['1Day']}`);
console.log(`   2 Days programs: ${stats['2Days']}`);
console.log(`   3 Days programs: ${stats['3Days']}`);
console.log('');
console.log('📅 Date Quality:');
console.log(`   Invalid dates (no 2027): ${stats.invalidDates}`);
console.log(`   Missing dates: ${stats.missingDates}`);
console.log('');

if (stats.invalidDates === 0 && stats.missingDates === 0 && stats.withSesi > 180) {
  console.log('✅ PLATFORM READY! No critical bugs found.');
} else {
  console.log('⚠️  Issues detected:');
  if (stats.invalidDates > 0) console.log(`   - ${stats.invalidDates} dates without year 2027`);
  if (stats.missingDates > 0) console.log(`   - ${stats.missingDates} schedules missing date data`);
  if (stats.withSesi < 180) console.log(`   - Only ${stats.withSesi} programs have sesi field (should be ~200+)`);
}

console.log('='.repeat(70));
