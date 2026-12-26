const fs = require('fs');

// Read current database
const db = JSON.parse(fs.readFileSync('./src/DB/db.json', 'utf8'));

console.log('=== UPDATING ALL SCHEDULES FROM VERSI BARU.xlsx ===\n');

let totalUpdated = 0;

// Complete schedule data from VERSI BARU.xlsx
const scheduleData = {
  'new-training-2026': [
    { title: 'Strategic Digital Learning & Development Using AI', schedules: ['21-22 Jan', '11-12 Feb', '15-16 Apr', '12-13 Agt', '4-5 Okt'] },
    { title: 'AI-Powered LMS Optimization & People Analytics', schedules: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Sep', '15-16 Nov'] },
    { title: 'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI', schedules: ['14-15 Jan', '3-4 Feb', '7-8 Apr', '7-8 Jun', '13-14 Sep', '6-7 Des'] },
    { title: 'Data Driven Decision Making', schedules: ['4 Feb', '7 Apr', '7 Jun', '13 Sep', '6 Des'] },
    { title: 'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro', schedules: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
    { title: 'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools', schedules: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agt', '25-26 Okt', '13-14 Des'] },
    { title: 'Build Your Own Report-Summarizing Chatbot with GEN AI', schedules: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Sep', '15-16 Nov'] },
    { title: 'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry', schedules: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agt', '25-26 Okt', '13-14 Des'] },
    { title: 'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals', schedules: ['14-15 Jan', '3-4 Feb', '10-11 Mei', '9-10 Agt', '4-5 Nov'] },
    { title: 'Hybrid Coaching & Mentoring Skills in Digital Era', schedules: ['21-22 Jan', '11-12 Feb', '15-16 Apr', '12-13 Agt', '4-5 Okt'] },
    { title: 'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit', schedules: ['14-15 Jan', '3-4 Feb', '12-13 Apr', '5-6 Jul', '15-16 Sep', '10-11 Nov'] },
    { title: 'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan', schedules: ['14-15 Jan', '3-4 Feb', '12-13 Apr', '5-6 Jul', '15-16 Sep', '10-11 Nov'] },
    { title: 'Cyber Security for Digital Banking & Fiintech in Indonesia: Pendalaman Ancaman Siber Dan Strategi Pertahanan Bank Digital & Konvensional Dengan AI Security Stack', schedules: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
    { title: 'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation', schedules: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agt', '25-26 Okt', '13-14 Des'] },
    { title: 'PDP (Perlindungan Data Pribadi)', schedules: ['14-15 Jan', '3-4 Feb', '7-8 Apr', '7-8 Jun', '13-14 Sep', '6-7 Des'] },
    { title: 'Flutter Expert: Building Enterprise-Grade Applications', schedules: ['21-22 Jan', '16-17 Feb', '13-14 Mei', '19-20 Jun', '21-22 Sep', '17-18 Nov'] },
    { title: 'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques', schedules: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
    { title: 'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS', schedules: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Sep', '15-16 Nov'] },
    { title: 'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing', schedules: ['21-22 Jan', '11-12 Feb', '4-5 Mar', '14-15 Jun', '12-13 Agt', '13-14 Sep'] },
    { title: 'Digital Marketing & E Commerce & Social Media Selling', schedules: ['21-22 Jan', '11-12 Feb', '4-5 Mar', '14-15 Jun', '12-13 Agt', '13-14 Sep'] }
  ],
  'sales-marketing-series': [
    { title: 'Advanced Digital Marketing & Foundation for Growth Hacking', schedules: ['11-12 Feb', '11-12 Mei', '13-14 Jul', '12-13 Sep'] },
    { title: 'How to Utilize People & Technology to Win The Market', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '13-14 Sep'] },
    { title: 'Creative Content Design: Membuat Konten Edukatif yang Menarik di Social Media dengan Menggunakan Tools AI', schedules: ['14-15 Jan', '14-15 Apr', '21-22 Jun', '13-14 Sep'] },
    { title: 'Design Thinking: Creating Innovative Product, Excellent Services and Powerful Selling', schedules: ['13-15 Jan', '14-16 Apr', '14-16 Jun', '13-15 Sep'] },
    { title: 'Optimizing in Growing Your Business with E-commerce', schedules: ['14-15 Apr', '12-13 Agt', '10-11 Okt'] },
    { title: 'Social Selling: Optimizing Engagement and Sentiment Creation for Business Interest and Revenue Optimization', schedules: ['17-18 Feb', '4-5 Mei', '12-13 Agt', '10-11 Okt'] },
    { title: 'Teknik Analisa Big Data untuk Memaksimalkan Marketing', schedules: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '14-15 Sep'] },
    { title: 'Teknik Penjualan Online yang Efektif', schedules: ['13-14 Jan', '21-22 Apr', '15-16 Jun', '14-15 Sep'] },
    { title: 'Enterprise Solution Selling', schedules: ['10-11 Feb', '12-13 Mei', '11-12 Agt', '16-17 Okt'] },
    { title: 'Improving Sales Team Performance, Energy & Motivation', schedules: ['17-18 Mar', '16-17 Jun', '15-16 Sep', '9-10 Nov'] },
    { title: 'Leaders as a Coach & Team Developer in Sales: Drill for Skills and Competency Assessment with Individual Reports', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
    { title: 'Marketing & Sales Planning : Strategic Allignment for Effective Result', schedules: ['14-15 Jan', '17-18 Mar', '14-15 Jun', '15-16 Nov'] },
    { title: 'Presentation & Selling Skills Using Story-Telling', schedules: ['17-18 Feb', '24-25 Mei', '18-19 Agt', '11-12 Okt'] },
    { title: 'Professional Selling Skills', schedules: ['18-19 Mar', '15-16 Jun', '15-16 Sep', '15-16 Nov'] },
    { title: 'Sales & Marketing Management', schedules: ['12 Feb', '17 Jun', '16 Agt', '14 Okt'] },
    { title: 'Sales Performance Improvement For Extraordinary Result', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '9-10 Sep', '9-10 Nov'] },
    { title: 'Creative Promotion & Campaign Management', schedules: ['16-17 Mar', '15-16 Jun', '14-15 Sep', '9-10 Nov'] },
    { title: 'Digital Marketing Untuk Bisnis B2B', schedules: ['12 Feb', '16 Apr', '18 Jun', '16 Agt', '18 Sep', '15 Nov'] },
    { title: 'Marketing Research For Business Using SPSS (Workshop with Business Case Studies)', schedules: ['16-17 Mar', '16-17 Jun', '15-16 Sep', '8-9 Nov'] },
    { title: 'Optimalisasi Social Media Branding Menggunakan Storytelling', schedules: ['13 Jan', '5 Mar', '14 Mei', '16 Jul', '16 Agt', '11 Okt'] },
    { title: 'Pipe Line, New Prospect & Lead Management', schedules: ['13-14 Jan', '21-22 Apr', '21-22 Jun', '20-21 Okt'] },
    { title: 'Sales Oriented - Customer Service', schedules: ['11-12 Feb', '13-14 Mei', '20-21 Jun', '12-13 Sep'] },
    { title: 'Area & Territory Management : Territorial, Time & Activity Management for Sales Manager & Supervisor', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '15-16 Sep', '14-15 Nov'] },
    { title: 'Developing & Writing: Corporate Credit Proposal', schedules: ['14-15 Jan', '21-22 Apr', '14-15 Jun', '20-21 Sep'] },
    { title: 'Experiential Marketing Strategy & Tactics', schedules: ['16-17 Feb', '11-12 Mei', '12-13 Agt', '16-17 Okt'] },
    { title: 'Marketing Support & Sales Admin Development Program', schedules: ['11-12 Feb', '12-13 Mei', '18-19 Agt', '20-21 Sep', '15-16 Nov'] },
    { title: 'Practical Marketing Strategy, Implementation for Banking & Multifinance', schedules: ['16-17 Feb', '11-12 Mei', '11-12 Agt', '10-11 Okt'] },
    { title: 'Professional Digital Marketing', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '13-14 Sep'] },
    { title: 'Professional Telesales & Telemarketing', schedules: ['14-15 Jan', '14-15 Apr', '21-22 Jun', '13-14 Sep'] },
    { title: 'Sales Forecasting : A Small Step for Getting A Giant Sales Target Results', schedules: ['13-14 Jan', '16-17 Mar', '14-15 Jun', '15-16 Nov'] },
    { title: 'Selling With NLP', schedules: ['10-11 Feb', '12-13 Mei', '10-11 Agt', '11-12 Okt'] },
    { title: 'Visual Merchandising for Effective Result', schedules: ['16-17 Mar', '21-22 Jun', '15-16 Sep', '16-17 Okt'] }
  ]
  // ... continuing with other series
};

// Credit & Collection Series
scheduleData['credit-collection-series'] = [
  { title: 'How to Detect & Prevent Application Fraud in Digital Era for Banking & Fintech', schedules: ['18-19 Mar', '15-16 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Debt Collection Strategy & Tactics for Fintech Business', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '14-15 Sep'] },
  { title: 'Mengelola NPL dengan Early Warning System (EWS)', schedules: ['16-17 Mar', '16-17 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Analisa Kredit Sindikasi: Pembuatan Struktur Fasilitas, Kredit, Pembagian Tugas Arranger, Manajemen, dan Aspek Hukumnya', schedules: ['17-18 Feb', '4-5 Mei', '12-13 Agt', '10-11 Okt'] },
  { title: 'Applied Debt Collection Strategy & Tactics', schedules: ['11-12 Feb', '12-13 Mei', '11-12 Agt', '11-12 Okt'] },
  { title: 'Antisipasi Pemalsuan Dokumen, Tanda Tangan, dan Mafia Fraud', schedules: ['16-17 Mar', '21-22 Jun', '16-17 Agt', '17-18 Okt'] },
  { title: 'Manajemen Resiko APU & PPT bagi Staff Perbankan, Multifinance, Sekuritas dan Asuransi', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Restrukturisasi Kredit for SME Lending', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Sekuritisasi Asset: Pengembangan Produk, Analisa Resiko, Aspek Legal, Perpajakan dan Strukturisasinya', schedules: ['14-15 Apr', '12-13 Agt', '10-11 Okt'] },
  { title: 'Teknik Interview & Investigasi Terselubung Bagi Internal Audit', schedules: ['11-12 Feb', '24-25 Mei', '21-22 Jun', '13-14 Sep'] },
  { title: 'Collection Analytical Tools & MIS', schedules: ['17-18 Feb', '4-5 Mei', '12-13 Agt', '10-11 Okt'] },
  { title: 'Advance Credit Analyst for Corporate Commercial', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Analisa Kredit Berbasis Laporan Keuangan', schedules: ['11-12 Feb', '12-13 Mei', '11-12 Agt', '11-12 Okt'] },
  { title: 'Financial Credit Rating & Scoring', schedules: ['14-15 Apr', '12-13 Agt', '10-11 Okt'] },
  { title: 'Leaders as a Coach & Team Developer in Collection', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Manajemen Emosi Diri, Temperamen & Kontrol Customer dalam Penagihan', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Restrukturisasi Kredit untuk Kartu Kredit & Negosiasinya untuk Kartu Kredit, KTA & Mikro', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Teknik Penagihan Melibatkan Aspek Hukum (Perdata, Pidana, Pailit, Litigasi, Kepolisian, Menghadapi Pengacara, Penyitaan & Penarikan)', schedules: ['14-15 Jan', '21-22 Apr', '21-22 Jun', '20-21 Sep'] },
  { title: 'Teknik Penjualan Aset Kredit Bermasalah', schedules: ['16-17 Feb', '12-13 Mei', '11-12 Agt', '11-12 Okt'] },
  { title: 'Antisipasi & Pencegahan Transaksi Pencucian Uang', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] },
  { title: 'Aspek Legal Pembiayaan & Penagihan Kartu Kredit', schedules: ['13 Jan', '5 Mar', '14 Mei', '16 Jul', '16 Agt', '11 Okt'] },
  { title: 'Audit Treasury Management for Banking', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '9-10 Sep', '9-10 Nov'] },
  { title: 'Corporate Credit Analyst for Multi Finance', schedules: ['14-15 Jan', '14-15 Apr', '21-22 Jun', '14-15 Sep'] },
  { title: 'Hukum Perkreditan Tingkat Lanjut', schedules: ['14-15 Jan', '14-15 Apr', '21-22 Jun', '14-15 Sep'] },
  { title: 'Mortgage Credit Analysis Training', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '14-15 Sep'] },
  { title: 'Secondary Mortgage Facility', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] },
  { title: 'Teknik Penagihan sesuai dengan PJOK 11 (3/2020)', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Analisa Kredit Transaksi Luar Negeri', schedules: ['14-15 Jan', '21-22 Apr', '21-22 Jun', '20-21 Sep'] },
  { title: 'Appraisal Tingkat Lanjut Sesuai Standar Penilaian Indonesia (SPI)', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Collection for Corporate & Commercial Credit', schedules: ['16-17 Mar', '21-22 Jun', '16-17 Agt', '17-18 Okt'] },
  { title: 'Collection Negotiation Intermediate Skills', schedules: ['16-17 Mar', '16-17 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Collection Recovery Section Head Development Program', schedules: ['14-15 Jan', '22-23 Apr', '14-15 Jun', '20-21 Sep'] },
  { title: 'Collection Target Fixing & Motivation Charge Up', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Daily, Weekly & Monthly Analytics for Collection Leaders', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Graphonomy & Graphology: Pencegahan Pemalsuan Tanda Tangan & Penipuan Dokumen di Era New Normal', schedules: ['12 Feb', '17 Jun', '16 Agt', '15 Okt'] },
  { title: 'Managing Corporate Collection', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Mengelola Team Collection bagi Manager,Supervisor & Team Leader: Collector Skills Transformation & Team Motivation Charge Up', schedules: ['11-12 Feb', '12-13 Mei', '11-12 Agt', '11-12 Okt'] },
  { title: 'Pembuatan Struktur Fasilitas Kredit dan Mitigasi Resikonya', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Professional Debt Collection Skills', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] },
  { title: 'Soft Skills For Credit Analyst & Credit Surveyor', schedules: ['14-15 Jan', '17-18 Mar', '15-16 Jun', '15-16 Nov'] },
  { title: 'Teknik Penyelesaian Kredit & Pemasaran AYDA yang Efektif', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '9-10 Sep', '9-10 Nov'] }
];

// HC and Training Series
scheduleData['hc-training-series'] = [
  { title: 'Bagaimana Melakukan PHK Dengan Aman Tanpa Gejolak', schedules: ['11-12 Feb', '24-25 Mei', '21-22 Jun', '20-21 Sep'] },
  { title: 'Beautiful Life in Retirement', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '9-10 Nov'] },
  { title: 'Build a Great and Strong Corporate Culture', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '9-10 Sep', '16-17 Okt'] },
  { title: 'Business Acumen: Think, Sense & Act like CEO', schedules: ['11-12 Feb', '12-13 Mei', '11-12 Agt', '12-13 Sep'] },
  { title: 'Compensation & Benefit Analysis Training', schedules: ['21-22 Jan', '17-18 Feb', '4-5 Mei', '12-13 Agt', '15-16 Okt'] },
  { title: 'Competency Based Human Resource Management', schedules: ['14-15 Jan', '16-17 Mar', '21-22 Jun', '16-17 Agt', '9-10 Nov'] },
  { title: 'Comprehensive HC Management for Millenials - A Smart way to improve your understanding in managing HC Practies', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '13-14 Okt'] },
  { title: 'Comprehensive Train The Trainers', schedules: ['22-23 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Digital Mindset & capability Development Based on Industry 4.0', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '15-16 Nov'] },
  { title: 'Drill For Trainers : Mastering 10 Core Trainer\'s Tools', schedules: ['13-14 Jan', '16-17 Feb', '12-13 Mei', '12-13 Agt', '13-14 Sep'] },
  { title: 'Emotional Communication Skill & Team Spirit For Luxury Experience', schedules: ['21-22 Apr', '15-16 Jun', '15-16 Okt'] },
  { title: 'How to Conduct Social Campaign (for the Benefit of HR and Corporate Reputation)', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '13-14 Okt'] },
  { title: 'How To Conduct TNA, Creating Training Material & Measuring Training Effectivity *', schedules: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '9-10 Nov'] },
  { title: 'How To Make an Effective Fair Performance Appraisal & Evaluation', schedules: ['17-18 Mar', '14-15 Jun', '13-14 Sep'] },
  { title: 'How to Recruit, Interview, Select & Place the Right Employee *', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'HR consulting skills for HR Professional: Core skills to ensure excellent strategies to implementation', schedules: ['13-14 Jan', '16-17 Mar', '10-11 Jun', '9-10 Sep', '9-10 Nov'] },
  { title: 'Human Capital Role & Practice in Merger & Acquisition', schedules: ['15 Apr', '12 Agt', '15 Nov'] },
  { title: 'Leadership & Followership for Millenials (in VUCA area)', schedules: ['14-15 Jan', '21-22 Apr', '21-22 Jun', '10-11 Okt'] },
  { title: 'Managing People and Managing Talent in Generation YZ *', schedules: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '14-15 Sep'] },
  { title: 'Menyusun Kurikulum Pelatihan Berbasis Kompetensi *', schedules: ['13-14 Jan', '21-22 Apr', '15-16 Jun', '14-15 Sep'] },
  { title: 'On Boarding & Knowledge Transfer', schedules: ['11-12 Feb', '12-13 Mei', '14-15 Jun', '13-14 Sep'] },
  { title: 'People (HR) Analytics: For HR & Non HR Professional', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Planning and Organizing for Stellar Performance', schedules: ['14-15 Jan', '22-23 Apr', '14-15 Jun', '20-21 Sep'] },
  { title: 'Professional Capability Development Towards Industry 4.0', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Transformasi Budaya Organisasi dan Menciptakan Agen Perubahan', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Understanding Millenials - Managing for High Performance and Engagement', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '13-14 Sep'] }
];

// Finance Series
scheduleData['finance-series'] = [
  { title: 'Actuarial - Calculation of The Risk Value', schedules: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '9-10 Nov'] },
  { title: 'Akutansi Keuangan Syariah', schedules: ['17-18 Mar', '14-15 Jun', '13-14 Sep'] },
  { title: 'Cash Flow & Credit Management', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Cost Reduction Strategy', schedules: ['13-14 Jan', '16-17 Mar', '10-11 Jun', '9-10 Sep', '9-10 Nov'] },
  { title: 'Cost Tracking vs Scheduling Analysis Model in Project Management', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Create A Simple Integrating Payroll System for Salary Efficiently and Effectively', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '9-10 Nov'] },
  { title: 'Effective Transactional Banking for Back Office', schedules: ['14-15 Jan', '22-23 Apr', '14-15 Jun', '20-21 Sep'] },
  { title: 'Finance For Non Finance Executive', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Industry Forecasting & Bussiness Valuation Workshop: Start Up & Conventional Business', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '13-14 Sep'] },
  { title: 'International Banking Facility', schedules: ['13-14 Jan', '21-22 Apr', '15-16 Jun', '14-15 Sep'] },
  { title: 'Perencanaan, Audit & Analisa Kebutuhan Keuangan Perusahaan', schedules: ['11-12 Feb', '12-13 Mei', '14-15 Jun', '13-14 Sep'] },
  { title: 'Simple Methode of Corporate Tax Calculation PPN - PPH', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Tax Amnesty Bagi Karyawan & Profesional', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '9-10 Nov'] }
];

// Office & Administration Series  
scheduleData['office-adm-series'] = [
  { title: 'Best Practice for Supply Chain Management', schedules: ['21-22 Jan', '17-18 Feb', '4-5 Mei', '12-13 Agt', '15-16 Okt'] },
  { title: 'Corporate Event Management', schedules: ['14-15 Jan', '16-17 Mar', '21-22 Jun', '16-17 Agt', '9-10 Nov'] },
  { title: 'Distribution Management', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '13-14 Okt'] },
  { title: 'Document Management 4.0 (Advance E-Filing preparing for BlockChain, IOT & Artificial Intelligence Era) comply to UU ITE', schedules: ['22-23 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Electronic Filing & Document Management System', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '15-16 Nov'] },
  { title: 'Excel & PowerPoint for Powerful Business Application', schedules: ['13-14 Jan', '16-17 Mar', '10-11 Jun', '9-10 Sep', '9-10 Nov'] },
  { title: 'Integrated Production Management', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Interactive Dashboard with Microsoft Excel', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '9-10 Nov'] },
  { title: 'Legal Drafting to Prevent and Anticipate Business Conflict & Dispute', schedules: ['14-15 Jan', '22-23 Apr', '14-15 Jun', '20-21 Sep'] },
  { title: 'Managing General Affairs Excellence', schedules: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '9-10 Nov'] },
  { title: 'Manajemen Filing & Tata Kelola Kantor', schedules: ['17-18 Mar', '14-15 Jun', '13-14 Sep'] },
  { title: 'Manajemen Pembelian, PPIC, Pergudangan & Negosiasi Pengadaan', schedules: ['14-15 Jan', '16-17 Mar', '16-17 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Microsoft Excel VBA (Macros) Complete Beginner', schedules: ['13-14 Jan', '16-17 Mar', '10-11 Jun', '9-10 Sep', '9-10 Nov'] },
  { title: 'Modern Warehouse Management in Digital Era', schedules: ['13 Jan', '5 Mar', '14 Mei', '16 Jul', '16 Agt', '11 Okt'] },
  { title: 'Powerful Database Analysis & Dashbord Reporting with Excel', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Professional Tenant & Property Management', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '13-14 Okt'] },
  { title: 'Purchasing & Procurement era Digital Industry 4.0 & New Normal', schedules: ['12 Feb', '16 Apr', '18 Jun', '13 Agt', '15 Sep', '16 Nov'] },
  { title: 'Purchasing Excellence Administration', schedules: ['14-15 Jan', '16-17 Mar', '21-22 Jun', '16-17 Agt', '9-10 Nov'] },
  { title: 'Secretary Development Program', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '15-16 Nov'] },
  { title: 'Warehouse Administration for Better Efficiency & Productivity', schedules: ['17-18 Mar', '14-15 Jun', '13-14 Sep'] }
];

// Leadership & Managerial Series
scheduleData['leadership-series'] = [
  { title: 'Agile Leadership: What Leaders Have To Do in Enabling Agile Transformation', schedules: ['21-22 Jan', '17-18 Feb', '4-5 Mei', '12-13 Agt', '15-16 Okt'] },
  { title: 'Analisa Data dan Penampilannya bagi Presentasi Manajemen', schedules: ['14-15 Jan', '16-17 Mar', '21-22 Jun', '16-17 Agt', '9-10 Nov'] },
  { title: 'Analytical Skills For Leaders', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '13-14 Okt'] },
  { title: 'Business Leadership through Excellence Execution', schedules: ['13 Jan', '5 Mar', '14 Mei', '16 Jul', '16 Agt', '11 Okt'] },
  { title: 'Communication Skills in Project Management', schedules: ['22-23 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Creative & Agile Tools of Management Problem Solving & Decision Making in Digital Era', schedules: ['13-14 Jan', '16-17 Mar', '10-11 Jun', '9-10 Sep', '9-10 Nov'] },
  { title: 'Creative Leadership & Management for Better Result', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Creative Problem Solving & Decision Making', schedules: ['13-14 Jan', '16-17 Feb', '12-13 Mei', '12-13 Agt', '13-14 Sep'] },
  { title: 'Effective Communication & Interpersonal Skills', schedules: ['21-22 Apr', '15-16 Jun', '15-16 Okt'] },
  { title: 'Effective Negotiation Skills in New Normal Era', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '13-14 Okt'] },
  { title: 'Effective Supervision & Coaching for Higher Productivity', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '13-14 Okt'] },
  { title: 'Effective Time & Activity Management', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Etos Kerja Unggulan Di Era Business Improvement', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Facilitative & Emphatic Leadership', schedules: ['14-15 Jan', '17-18 Mar', '14-15 Jun', '15-16 Nov'] },
  { title: 'Five Core Leadership Skills Translated to POCE (For Managers & Senior SPV)', schedules: ['16-17 Mar', '16-17 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Infografis & pembuatan materi presentasi bagi level manajemen', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] },
  { title: 'Innovative Business Thinking & Productive Creativity With IDEO & XQ Principles', schedules: ['14-15 Apr', '12-13 Agt', '10-11 Okt'] },
  { title: 'Innovative, Sistematic & Lateral Thinking Skills for Leader', schedules: ['13-14 Jan', '21-22 Apr', '21-22 Jun', '20-21 Sep'] },
  { title: 'Insight Fundamentals of Investor Relations: Industry - Vendor - Supplier', schedules: ['16-17 Feb', '12-13 Mei', '11-12 Agt', '11-12 Okt'] },
  { title: 'Keterampilan Komunikasi dalam Rapat & Diskusi', schedules: ['17-18 Feb', '24-25 Mei', '18-19 Agt', '11-12 Okt'] },
  { title: 'Komunikasi Bisnis Bagi Para Millenia', schedules: ['14-15 Jan', '21-22 Apr', '14-15 Jun', '12-13 Sep'] },
  { title: 'Life Coach: Achieving Work-Life Balance', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '15-16 Nov'] },
  { title: 'Manajemen Emosi, Tempramen & Kontrol Diri untuk Service Excellent', schedules: ['11-12 Feb', '12-13 Mei', '14-15 Jun', '13-14 Sep'] },
  { title: 'Mengubah Bawahan Bermasalah dan Berkonflik menjadi Produktif dan Supportif', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Modern Leadership Skills: How Leaders Managing Team by Data in the Era of Analytics', schedules: ['16-17 Mar', '16-17 Jun', '14-15 Sep', '9-10 Nov'] },
  { title: 'Modern Project Management: Combining Scrum & Sprint', schedules: ['14-15 Jan', '22-23 Apr', '14-15 Jun', '20-21 Sep'] },
  { title: 'Practical Business Presentation Skills', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Shopfloor Leadership & Management : Leading By Gemba Kaizen', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Smart Way To Improve Your Negotiation Skills for Leaders', schedules: ['14-15 Jan', '21-22 Apr', '15-16 Jun', '13-14 Sep'] },
  { title: 'Sytemic Design Thinking: To foster Creativity & Increase Team Innovation For Leaders', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Visualizing Data into Business Presentation', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] }
];

// BNSP Series
scheduleData['bnsp-series'] = [
  { title: 'Pelatihan & Sertifikasi Public Speaking', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Pelatihan & Sertifikasi Pelayanan Prima', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] },
  { title: 'Pelatihan & Sertifikasi Public Relation Officer', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] },
  { title: 'Pelatihan & Sertifikasi Digital Marketing', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '13-14 Okt'] },
  { title: 'Pelatihan & Sertifikasi Content Creator', schedules: ['14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Pelatihan & Sertifikasi Operator Komputer Madya (Ms Office Pendukung Perkantoran)', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '13-14 Okt'] },
  { title: 'Pelatihan & Sertifikasi BNSP Training of Trainer Level 4', schedules: ['13-15 Jan', '14-16 Apr', '14-16 Jun', '13-15 Sep'] },
  { title: 'Pelatihan & Sertifikasi Training of Trainer Level 3', schedules: ['17-18 Feb', '22-23 Apr', '12-13 Agt'] },
  { title: 'Pelatihan & Sertifikasi BNSP Supply Chain Management', schedules: ['17-19 Feb', '3-5 Mei', '11-13 Agt', '15-17 Nov'] },
  { title: 'Pelatihan & Sertifikasi Warehouse Supervisor', schedules: ['12-13 Mei', '12-13 Agt'] },
  { title: 'Pelatihan & Sertifikasi Freight Forwarder', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep'] },
  { title: 'Pelatihan & Sertifikasi Warehouse Operator', schedules: ['16-17 Feb', '12-13 Agt', '17-18 Okt'] },
  { title: 'Pelatihan & Sertifikasi Logistics Administration Officer', schedules: ['16-17 Mar', '15-16 Sep'] },
  { title: 'Pelatihan & Sertifikasi Procurement Staff', schedules: ['16-17 Feb', '12-13 Mei', '12-13 Agt', '13-14 Okt'] },
  { title: 'Pelatihan & Sertifikasi Procurement Supervisor', schedules: ['11-12 Feb', '12-13 Mei', '14-15 Jun', '13-14 Sep'] },
  { title: 'Pelatihan & Sertifikasi Procurement Manager', schedules: ['14-16 Apr', '14-16 Jun', '13-15 Sep'] },
  { title: 'Pelatihan & Sertifikasi Human Resource Management - Staff SDM', schedules: ['21-22 Apr', '15-16 Jun', '13-14 Sep'] },
  { title: 'Pelatihan & Sertifikasi Human Resource Management - Supervisor SDM', schedules: ['17-18 Mar', '17-18 Jun', '15-16 Sep', '9-10 Nov'] },
  { title: 'Pelatihan & Sertifikasi Human Resource Management - Manager SDM', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep', '15-16 Nov'] }
];

// ESG Series
scheduleData['esg-series'] = [
  { title: 'Pemahaman Fundamental ESG: Mengintegrasikan Faktor Lingkungan, Sosial, dan Tata Kelola dalam Bisnis', schedules: ['14-15 Jan', '16-17 Mar', '17-18 Jun', '15-16 Sep', '15-16 Nov'] },
  { title: 'Daur Ulang dan Pengelolaan Sampah: Solusi Berkelanjutan untuk Industri dan Masyarakat', schedules: ['8-9 Apr', '15-16 Jun', '11-12 Okt'] },
  { title: 'Karbon Kredit dan Ekonomi Berkelanjutan: Membangun Nilai Tambah untuk Perusahaan', schedules: ['17-18 Feb', '24-25 Mei', '18-19 Agt', '9-10 Okt'] },
  { title: 'Konservasi Sumber Daya Air sebagai Strategi Bisnis Berkelanjutan: Meningkatkan Efisiensi dan Nilai Tambah Perusahaan', schedules: ['16-17 Mar', '10-11 Jun', '9-10 Sep'] },
  { title: 'Transformasi Bisnis Melalui Energi Terbarukan: Strategi Keberlanjutan untuk Pertumbuhan dan Daya Saing', schedules: ['13-14 Jan', '21-22 Apr', '21-22 Jun', '20-21 Sep'] },
  { title: 'Mengelola Risiko dan Peluang Bisnis di Tengah Krisis Perubahan Iklim: Strategi Adaptasi dan Keberlanjutan', schedules: ['11-12 Feb', '13-14 Mei', '12-13 Agt', '17-18 Okt'] },
  { title: 'Mendorong Kesetaraan Gender di Tempat Kerja untuk Meningkatkan Inklusi dan Kinerja Bisnis', schedules: ['16-17 Feb', '15-16 Jun', '17-18 Okt'] },
  { title: 'Inovasi Bisnis melalui Kolaborasi dan Pemberdayaan Komunitas Lokal', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Kesehatan dan Keselamatan Kerja dalam konteks ESG', schedules: ['17-18 Feb', '24-25 Mei', '18-19 Agt', '11-12 Okt'] },
  { title: 'Meningkatkan Kesadaran Hak Asasi dan Keberlanjutan Sosial dalam Bisnis Modern', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'Pendidikan sebagai Katalisator Bisnis Keberlanjutan dalam Kebijakan ESG', schedules: ['13 Jan', '14 Mei', '11 Okt'] },
  { title: 'Meningkatkan Tata Kelola Perusahaan melalui Transparansi dan Akuntabilitas yang Efektif', schedules: ['12 Feb', '18 Jun', '15 Sep', '16 Nov'] },
  { title: 'Meningkatkan Keberlanjutan Bisnis melalui Etika dan Transparansi', schedules: ['21-22 Jan', '14-15 Apr', '14-15 Jun', '13-14 Sep'] },
  { title: 'ESG Framework: Merancang Kebijakan untuk Masa Depan Bisnis yang Berkelanjutan', schedules: ['17-18 Feb', '24-25 Mei', '18-19 Agt', '11-12 Okt'] },
  { title: 'Audit Lingkungan dan Sosial', schedules: ['14-15 Jan', '14-15 Apr', '14-15 Jun', '14-15 Sep'] }
];

// Tech Series (duplicate items dari New Training sudah akan di-dedupe di frontend)
scheduleData['tech-series'] = [
  { title: 'Build Your Own Report-Summarizing Chatbot with GEN AI', schedules: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Sep', '15-16 Nov'] },
  { title: 'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques', schedules: ['28-29 Jan', '18-19 Feb', '16-17 Mar', '24-25 Mei', '26-27 Jul', '27-28 Sep', '25-26 Nov'] },
  { title: 'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry', schedules: ['28-29 Jan', '18-19 Feb', '22-23 Apr', '21-22 Jun', '23-24 Agt', '25-26 Okt', '13-14 Des'] },
  { title: 'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS', schedules: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Sep', '15-16 Nov'] },
  { title: 'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals', schedules: ['14-15 Jan', '3-4 Feb', '10-11 Mei', '9-10 Agt', '4-5 Nov'] },
  { title: 'Flutter Expert: Building Enterprise-Grade Applications', schedules: ['21-22 Jan', '16-17 Feb', '13-14 Mei', '19-20 Jun', '21-22 Sep', '17-18 Nov'] },
  { title: 'Mobile App Development with React Native', schedules: ['28-29 Jan', '23-24 Feb', '27-28 Mei', '1-2 Jul', '28-29 Sep', '15-16 Nov'] },
  { title: 'Backend Development: Node.js & Express Mastery', schedules: ['14-15 Jan', '11-12 Feb', '21-22 Apr', '12-13 Agt', '4-5 Okt'] },
  { title: 'Cloud Computing with AWS: From Basics to Advanced', schedules: ['21-22 Jan', '16-17 Feb', '13-14 Mei', '19-20 Jun', '21-22 Sep', '17-18 Nov'] }
];

// Update function
function updateSchedules(seriesKey, programs) {
  if (!db[seriesKey] || !Array.isArray(db[seriesKey]) || db[seriesKey].length === 0) {
    console.log(`⚠️ Series ${seriesKey} not found or empty`);
    return;
  }
  
  const series = db[seriesKey][0];
  if (!series.data || !Array.isArray(series.data)) return;
  
  programs.forEach(programUpdate => {
    const found = series.data.find(programData => {
      const title = Object.keys(programData).find(k => k !== 'id');
      return title === programUpdate.title;
    });
    
    if (found) {
      const title = Object.keys(found).find(k => k !== 'id');
      if (title) {
        // Update schedules
        found[title] = programUpdate.schedules.map((schedule, idx) => ({
          id: idx + 1,
          data: schedule
        }));
        
        console.log(`✅ Updated: ${title} (${programUpdate.schedules.length} schedules)`);
        totalUpdated++;
      }
    } else {
      console.log(`⚠️ Not found: ${programUpdate.title}`);
    }
  });
}

// Update all series
Object.keys(scheduleData).forEach(seriesKey => {
  console.log(`\n📂 Updating ${seriesKey}...`);
  updateSchedules(seriesKey, scheduleData[seriesKey]);
});

// Write updated database
fs.writeFileSync('./src/DB/db.json', JSON.stringify(db, null, 2), 'utf8');

console.log(`\n\n🎉 UPDATE COMPLETE!`);
console.log(`📊 Total programs updated: ${totalUpdated}`);
console.log(`✅ Database saved to db.json\n`);
