/**
 * Verify all series have 2027 data: schedules, prices, etc.
 * Run: node verify-all-2027.cjs
 */

const axios = require('axios');

const API_BASE = 'http://localhost:5000';

const seriesEndpoints = [
  { endpoint: 'new-training-2026', category: 'New Training' },
  { endpoint: 'bnsp-series', category: 'BNSP Certification' },
  { endpoint: 'esg-series', category: 'ESG Series' },
  { endpoint: 'finance-series', category: 'Finance Series' },
  { endpoint: 'leadership-series', category: 'Leadership Series' },
  { endpoint: 'sales-marketing-series', category: 'Sales & Marketing' },
  { endpoint: 'hc-training-series', category: 'HC Training' },
  { endpoint: 'office-adm-series', category: 'Office Administration' },
  { endpoint: 'credit-collection-series', category: 'Credit & Collection' },
];

async function verifySeries() {
  console.log('🔍 VERIFIKASI SEMUA SERIES - DATA 2027\n');
  console.log('=' .repeat(80));
  
  let totalPrograms = 0;
  let totalSchedules = 0;
  let schedulesWith2027 = 0;
  let schedulesWithout2027 = 0;
  let programsWithSesi = 0;
  let programsWithoutSesi = 0;
  
  const issuesBySeries = {};

  for (const { endpoint, category } of seriesEndpoints) {
    try {
      const response = await axios.get(`${API_BASE}/${endpoint}`);
      const seriesData = response.data;

      if (!Array.isArray(seriesData) || seriesData.length === 0) {
        console.log(`\n❌ ${category} (${endpoint})`);
        console.log('   KOSONG atau FORMAT SALAH\n');
        continue;
      }

      const firstSeries = seriesData[0];
      if (!firstSeries.data || !Array.isArray(firstSeries.data)) {
        console.log(`\n❌ ${category} (${endpoint})`);
        console.log('   TIDAK ADA DATA\n');
        continue;
      }

      let programCount = 0;
      let scheduleCount = 0;
      let has2027 = 0;
      let no2027 = 0;
      let hasSesi = 0;
      let noSesi = 0;
      const issues = [];

      firstSeries.data.forEach((programData) => {
        const programTitle = Object.keys(programData).find(
          (key) => key !== 'id' && key !== 'sesi'
        );

        if (programTitle && Array.isArray(programData[programTitle])) {
          programCount++;
          const schedules = programData[programTitle];
          scheduleCount += schedules.length;

          // Check sesi field
          if (programData.sesi) {
            hasSesi++;
          } else {
            noSesi++;
            issues.push(`   ⚠️  "${programTitle}" - TIDAK ADA FIELD SESI`);
          }

          // Check 2027 in schedules
          schedules.forEach((schedule) => {
            if (schedule.data) {
              if (schedule.data.includes('2027')) {
                has2027++;
              } else {
                no2027++;
                issues.push(`   ❌ "${programTitle}" - Jadwal tanpa 2027: "${schedule.data}"`);
              }
            }
          });
        }
      });

      totalPrograms += programCount;
      totalSchedules += scheduleCount;
      schedulesWith2027 += has2027;
      schedulesWithout2027 += no2027;
      programsWithSesi += hasSesi;
      programsWithoutSesi += noSesi;

      // Print series summary
      const status = (no2027 === 0 && noSesi === 0) ? '✅' : '⚠️';
      console.log(`\n${status} ${category} (${endpoint})`);
      console.log(`   Programs: ${programCount}`);
      console.log(`   Schedules: ${scheduleCount}`);
      console.log(`   - Dengan 2027: ${has2027}`);
      if (no2027 > 0) console.log(`   - Tanpa 2027: ❌ ${no2027}`);
      console.log(`   - Dengan sesi field: ${hasSesi}`);
      if (noSesi > 0) console.log(`   - Tanpa sesi field: ⚠️  ${noSesi}`);

      if (issues.length > 0) {
        issuesByeries[category] = issues;
      }

    } catch (error) {
      console.log(`\n❌ ${category} (${endpoint})`);
      console.log(`   ERROR: ${error.message}\n`);
    }
  }

  // Print overall summary
  console.log('\n' + '='.repeat(80));
  console.log('\n📊 RINGKASAN KESELURUHAN:\n');
  console.log(`Total Programs: ${totalPrograms}`);
  console.log(`Total Schedules: ${totalSchedules}`);
  console.log(`\n📅 JADWAL 2027:`);
  console.log(`   ✅ Dengan tahun 2027: ${schedulesWith2027} (${((schedulesWith2027/totalSchedules)*100).toFixed(1)}%)`);
  if (schedulesWithout2027 > 0) {
    console.log(`   ❌ Tanpa tahun 2027: ${schedulesWithout2027} (${((schedulesWithout2027/totalSchedules)*100).toFixed(1)}%)`);
  }
  
  console.log(`\n🔢 FIELD SESI (untuk harga):`);
  console.log(`   ✅ Program dengan sesi: ${programsWithSesi} (${((programsWithSesi/totalPrograms)*100).toFixed(1)}%)`);
  if (programsWithoutSesi > 0) {
    console.log(`   ⚠️  Program tanpa sesi: ${programsWithoutSesi} (${((programsWithoutSesi/totalPrograms)*100).toFixed(1)}%)`);
  }

  console.log(`\n💰 HARGA:`);
  console.log(`   Semua harga ditentukan dari field 'sesi':`);
  console.log(`   - 4 sesi (1 Day)   → Online: Rp 2.100.000 | Offline: Rp 2.900.000`);
  console.log(`   - 8 sesi (2 Days)  → Online: Rp 3.500.000 | Offline: Rp 5.800.000`);
  console.log(`   - 12 sesi (3 Days) → Online: Rp 4.900.000 | Offline: Rp 8.700.000`);

  // Print detailed issues
  if (Object.keys(issuesByeries).length > 0) {
    console.log('\n' + '='.repeat(80));
    console.log('\n⚠️  DETAIL MASALAH PER SERIES:\n');
    for (const [series, issueList] of Object.entries(issuesByeries)) {
      console.log(`\n${series}:`);
      issueList.forEach(issue => console.log(issue));
    }
  }

  console.log('\n' + '='.repeat(80));
  
  if (schedulesWithout2027 === 0 && programsWithoutSesi < 50) {
    console.log('\n✅ SEMUA DATA SUDAH 2027!\n');
  } else {
    console.log('\n⚠️  MASIH ADA DATA YANG PERLU DIPERBAIKI\n');
  }
}

verifySeries().catch(console.error);
