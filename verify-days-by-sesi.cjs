const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

console.log('='.repeat(70));
console.log('📊 VERIFIKASI PERHITUNGAN HARI BERDASARKAN SESI (VERSI BARU.xlsx)');
console.log('='.repeat(70));

console.log('\nRules dari Excel:');
console.log('  • 4 sesi   = 1 Day   (Rp 2.1jt / Rp 2.9jt)');
console.log('  • 8 sesi   = 2 Days  (Rp 3.5jt / Rp 5.8jt)');
console.log('  • 12 sesi  = 3 Days  (Rp 4.9jt / Rp 8.7jt)');
console.log('='.repeat(70));

let counts = {
  '1 Day': 0,
  '2 Days': 0,
  '3 Days': 0
};

let examples = {
  '1 Day': [],
  '2 Days': [],
  '3 Days': []
};

// Process each series
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id' && k !== 'sesi');
      if (title && prog[title]) {
        const sesiCount = prog.sesi || prog[title].length; // Use sesi field or fallback to schedule count
        
        let duration;
        if (sesiCount >= 12) {
          duration = '3 Days';
        } else if (sesiCount >= 8) {
          duration = '2 Days';
        } else {
          duration = '1 Day';
        }
        
        counts[duration]++;
        
        // Store examples (max 3 per category)
        if (examples[duration].length < 3) {
          examples[duration].push({
            title: title,
            sesi: sesiCount,
            series: series,
            hasSesiField: !!prog.sesi
          });
        }
      }
    });
  }
});

console.log('\n📈 HASIL PERHITUNGAN:\n');

Object.keys(counts).forEach(duration => {
  console.log(`${duration}:`);
  console.log(`  Total: ${counts[duration]} programs`);
  console.log(`  Contoh:`);
  examples[duration].forEach(ex => {
    const source = ex.hasSesiField ? '(dari Excel)' : '(dari jadwal count)';
    console.log(`    • "${ex.title}"`);
    console.log(`      Sesi: ${ex.sesi} ${source} → ${duration}`);
  });
  console.log('');
});

console.log('='.repeat(70));
console.log(`Total: ${counts['1 Day'] + counts['2 Days'] + counts['3 Days']} programs`);
console.log('='.repeat(70));
