const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

console.log('🔄 Adding year 2027 to all dates...\n');

let totalUpdated = 0;
let totalSchedules = 0;

// Process each series
Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title && prog[title]) {
        prog[title].forEach(schedule => {
          totalSchedules++;
          if (schedule.data) {
            const originalDate = schedule.data;
            
            // Check if already has year
            if (!originalDate.includes('2027') && !originalDate.includes('2026')) {
              // Add 2027 to the end
              schedule.data = originalDate.trim() + ' 2027';
              totalUpdated++;
            } else if (originalDate.includes('2026')) {
              // Replace 2026 with 2027
              schedule.data = originalDate.replace('2026', '2027');
              totalUpdated++;
            }
          }
        });
      }
    });
  }
});

// Save updated database
fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');

console.log('✅ Update complete!');
console.log(`   Total schedules: ${totalSchedules}`);
console.log(`   Updated: ${totalUpdated}`);
console.log(`   Format: "27-28 Jan" → "27-28 Jan 2027"`);
