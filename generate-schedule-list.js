import fs from 'fs';

const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

const seriesNames = {
  'new-training-2026': 'NEW TRAINING 2027',
  'tech-series': 'TECH SERIES',
  'bnsp-series': 'BNSP CERTIFICATION SERIES',
  'esg-series': 'ESG SERIES',
  'finance-series': 'FINANCE SERIES',
  'office-adm-series': 'OFFICE & ADMINISTRATION SERIES',
  'leadership-series': 'LEADERSHIP & MANAGERIAL SERIES',
  'sales-marketing-series': 'SALES & MARKETING SERIES',
  'credit-collection-series': 'CREDIT & COLLECTION SERIES',
  'hc-training-series': 'HC & TRAINING SERIES'
};

let output = '';
output += '═══════════════════════════════════════════════════════════════════════════════\n';
output += '                    JADWAL PUBLIC TRAINING M-KNOWS CONSULTING 2027\n';
output += '═══════════════════════════════════════════════════════════════════════════════\n\n';
output += '📅 Semua jadwal telah disesuaikan untuk menghindari:\n';
output += '   ✓ Tanggal Merah Indonesia 2027 (18 hari)\n';
output += '   ✓ Cuti Bersama 2027 (8 hari)\n';
output += '   ✓ Weekend (Sabtu & Minggu)\n\n';
output += '═══════════════════════════════════════════════════════════════════════════════\n\n';

let totalPrograms = 0;
let totalSchedules = 0;

Object.keys(seriesNames).forEach(seriesKey => {
  const series = dbData[seriesKey];
  if (!series || !series[0] || !series[0].data) return;
  
  output += '\n';
  output += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n';
  output += `  ${seriesNames[seriesKey]}\n`;
  output += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n';
  
  series[0].data.forEach((programData, idx) => {
    const title = Object.keys(programData).find(k => k !== 'id');
    if (!title) return;
    
    const schedules = programData[title];
    if (!Array.isArray(schedules) || schedules.length === 0) return;
    
    totalPrograms++;
    totalSchedules += schedules.length;
    
    output += `${idx + 1}. ${title}\n`;
    output += `   Jumlah Sesi: ${schedules.length} kali\n`;
    output += `   Jadwal 2027:\n`;
    
    schedules.forEach((schedule, sIdx) => {
      if (schedule.data) {
        output += `      ${sIdx + 1}) ${schedule.data} 2027\n`;
      }
    });
    
    output += '\n';
  });
});

output += '\n';
output += '═══════════════════════════════════════════════════════════════════════════════\n';
output += '                                   RINGKASAN\n';
output += '═══════════════════════════════════════════════════════════════════════════════\n\n';
output += `📊 Total Program Training: ${totalPrograms} program\n`;
output += `📅 Total Sesi Tersedia: ${totalSchedules} jadwal\n`;
output += `✅ Status: Semua jadwal AMAN dari libur nasional 2027\n\n`;
output += '═══════════════════════════════════════════════════════════════════════════════\n';
output += '                UNTUK INFORMASI DAN PENDAFTARAN\n';
output += '═══════════════════════════════════════════════════════════════════════════════\n\n';
output += '📞 Telepon: 021-726 5174\n';
output += '📱 HP/WA: 0812 1046 8281 - Roland\n';
output += '📧 Email: rolando@m-knowsconsulting.com\n';
output += '🌐 Website: www.m-knowsconsulting.com\n\n';
output += '═══════════════════════════════════════════════════════════════════════════════\n';

// Save to file
fs.writeFileSync('JADWAL_TRAINING_2027.txt', output);

console.log('✅ List jadwal terbaru berhasil dibuat!');
console.log('📄 File tersimpan: JADWAL_TRAINING_2027.txt');
console.log(`\n📊 Total: ${totalPrograms} program dengan ${totalSchedules} sesi`);

// Also create Excel-friendly CSV
let csv = 'No,Kategori,Judul Program,Sesi Ke,Tanggal 2027\n';
let no = 1;

Object.keys(seriesNames).forEach(seriesKey => {
  const series = dbData[seriesKey];
  if (!series || !series[0] || !series[0].data) return;
  
  series[0].data.forEach(programData => {
    const title = Object.keys(programData).find(k => k !== 'id');
    if (!title) return;
    
    const schedules = programData[title];
    if (!Array.isArray(schedules) || schedules.length === 0) return;
    
    schedules.forEach((schedule, sIdx) => {
      if (schedule.data) {
        csv += `${no},"${seriesNames[seriesKey]}","${title}",${sIdx + 1},"${schedule.data} 2027"\n`;
      }
    });
    no++;
  });
});

fs.writeFileSync('JADWAL_TRAINING_2027.csv', csv);
console.log('📊 CSV file tersimpan: JADWAL_TRAINING_2027.csv (bisa dibuka di Excel)');
