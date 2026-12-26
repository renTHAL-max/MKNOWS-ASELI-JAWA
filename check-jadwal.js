import XLSX from 'xlsx';
import fs from 'fs';

// Read Excel file
const workbook = XLSX.readFile('public/utility/xlsx/Jadwal_Public_Training_M-Knows_Consulting_2026.xlsx');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const excelData = XLSX.utils.sheet_to_json(worksheet);

// Read db.json
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

console.log('=== EXCEL FILE INFO ===');
console.log('Sheet name:', sheetName);
console.log('Total rows:', excelData.length);
console.log('\n=== FIRST 5 ROWS FROM EXCEL ===');
console.log(JSON.stringify(excelData.slice(0, 5), null, 2));

console.log('\n=== SAMPLE DATA FROM db.json (New Training 2026) ===');
const newTraining = dbData['new-training-2026'];
if (newTraining && newTraining.length > 0) {
  console.log('Found new-training-2026 data');
  console.log('First 3 training programs:');
  console.log(JSON.stringify(newTraining[0].data.slice(0, 3), null, 2));
}
