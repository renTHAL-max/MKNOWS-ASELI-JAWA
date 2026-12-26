const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

console.log('🔧 Fixing sesi count based on VERSI BARU.xlsx...\n');

// Mapping dari Excel: title → sesi count
// Semua program dari Excel dengan kolom "Sesi"
const sesiMapping = {
  // New Training 2027 - Sesi: 8
  'Strategic Digital Learning & Development Using AI': 8,
  'AI-Powered LMS Optimization & People Analytics': 8,
  'AI Sales Tools: Meningkatkan Penjualan dan Profit Berlipat Ganda menggunakan 11 Tools AI': 8,
  'Data Driven Decision Making': 4,
  'Pembuatan AI Credit Scoring untuk Kredit Produktif, Usaha Kecil, Mikro dan Ultra Mikro': 8,
  'Transformasi Kinerja Tim Penagihan Menggunakan Artificial Intelligence 20 Tools': 8,
  'Build Your Own Report-Summarizing Chatbot with GEN AI': 8,
  'Create a 24/7 Customer Service Chatbot with GEN AI (LLM OpenAI) for Any Industry': 8,
  'Prompt Engineering Mastery: A Game-Changer for Sales, Entrepreneurs, and Professionals': 8,
  'Hybrid Coaching & Mentoring Skills in Digital Era': 8,
  'Teknologi Virtual Reality Untuk Transformasi Bisnis, Pengembangan Karyawan dan Peningkatan Profit': 8,
  'Transformasi dan Digitalisasi Bisnis Memanfaatkan AI, IoT & Blockchain Bagi Pimpinan Perusahaan': 8,
  'Cyber Security for Digital Banking & Fiintech in Indonesia: Pendalaman Ancaman Siber Dan Strategi Pertahanan Bank Digital & Konvensional Dengan AI Security Stack': 8,
  'Cyber Security: Policy Updates, Regulation Compliance, Future Requirement & Internal‑Team Preparation': 8,
  'PDP (Perlindungan Data Pribadi) Dan Data Science': 8,
  'Flutter Expert: Building Enterprise-Grade Applications': 8,
  'Mastering UI/UX Design: Figma Pro Workflows & Advanced Techniques': 8,
  'Menguasai Framework Front End Modern: React, Next.js, & Tailwind CSS': 8,
  'Komunikasi dan Negosiasi Tingkat Lanjut bagi Sales, Marketing & Purchasing': 8,
  'Digital Marketing & E Commerce & Social Media Selling': 8,
  
  // Sales & Marketing - Various sesi
  'Advanced Digital Marketing & Foundation for Growth Hacking': 8,
  'How to Utilize People & Technology to Win The Market': 8,
  'Creative Content Design: Membuat Konten Edukatif yang Menarik di Social Media dengan Menggunakan Tools AI': 8,
  'Design Thinking: Creating Innovative Product, Excellent Services and Powerful Selling': 12,
  'Optimizing in Growing Your Business with E-commerce': 8,
  'Social Selling: Optimizing Engagement and Sentiment Creation for Business Interest and Revenue Optimization': 8,
  'Teknik Analisa Big Data untuk Memaksimalkan Marketing': 8,
  'Teknik Penjualan Online yang Efektif': 8,
  'Enterprise Solution Selling': 8,
  'Improving Sales Team Performance, Energy & Motivation': 8,
  'Leaders as a Coach & Team Developer in Sales: Drill for Skills and Competency Assessment with Individual Reports': 8,
  'Marketing & Sales Planning : Strategic Allignment for Effective Result': 8,
  'Presentation & Selling Skills Using Story-Telling': 8,
  'Professional Selling Skills': 8,
  'Sales & Marketing Management': 4,
  'Sales Performance Improvement For Extraordinary Result': 8,
  'Creative Promotion & Campaign Management': 8,
  'Digital Marketing Untuk Bisnis B2B': 4,
  'Marketing Research For Business Using SPSS (Workshop with Business Case Studies)': 8,
  'Optimalisasi Social Media Branding Menggunakan Storytelling': 4,
  'Pipe Line, New Prospect & Lead Management': 8,
  'Sales Oriented - Customer Service': 8,
  'Area & Territory Management : Territorial, Time & Activity Management for Sales Manager & Supervisor': 8,
  'Developing & Writing: Corporate Credit Proposal': 8,
  'Experiential Marketing Strategy & Tactics': 8,
  'Marketing Support & Sales Admin Development Program': 8,
  'Practical Marketing Strategy, Implementation for Banking & Multifinance': 8,
  'Professional Digital Marketing': 8,
  'Professional Telesales & Telemarketing': 8,
  'Sales Forecasting : A Small Step for Getting A Giant Sales Target Results': 8,
  'Selling With NLP': 8,
  'Visual Merchandising for Effective Result': 8,
  
  // Credit & Collection - Various sesi
  'How to Detect & Prevent Application Fraud in Digital Era for Banking & Fintech': 8,
  'Debt Collection Strategy & Tactics for Fintech Business': 8,
  'Mengelola NPL dengan Early Warning System (EWS)': 8,
  'Analisa Kredit Sindikasi: Pembuatan Struktur Fasilitas, Kredit, Pembagian Tugas Arranger, Manajemen, dan Aspek Hukumnya': 8,
  'Applied Debt Collection Strategy & Tactics': 8,
  'Antisipasi Pemalsuan Dokumen, Tanda Tangan, dan Mafia Fraud': 8,
  'Manajemen Resiko APU & PPT bagi Staff Perbankan, Multifinance, Sekuritas dan Asuransi': 8,
  'Restrukturisasi Kredit for SME Lending': 8,
  'Sekuritisasi Asset: Pengembangan Produk, Analisa Resiko, Aspek Legal, Perpajakan dan Strukturisasinya': 8,
  'Teknik Interview & Investigasi Terselubung Bagi Internal Audit': 8,
  'Collection Analytical Tools & MIS': 8,
  'Advance Credit Analyst for Corporate Commercial': 8,
  'Analisa Kredit Berbasis Laporan Keuangan': 8,
  'Financial Credit Rating & Scoring': 8,
  'Leaders as a Coach & Team Developer in Collection': 8,
  'Manajemen Emosi Diri, Temperamen & Kontrol Customer dalam Penagihan': 8,
  'Restrukturisasi Kredit untuk Kartu Kredit & Negosiasinya untuk Kartu Kredit, KTA & Mikro': 8,
  'Teknik Penagihan Melibatkan Aspek Hukum (Perdata, Pidana, Pailit, Litigasi, Kepolisian, Menghadapi Pengacara, Penyitaan & Penarikan)': 8,
  'Teknik Penjualan Aset Kredit Bermasalah': 8,
  'Antisipasi & Pencegahan Transaksi Pencucian Uang': 8,
  'Aspek Legal Pembiayaan & Penagihan Kartu Kredit': 4,
  'Audit Treasury Management for Banking': 8,
  'Corporate Credit Analyst for Multi Finance': 8,
  'Hukum Perkreditan Tingkat Lanjut': 8,
  'Mortgage Credit Analysis Training': 8,
  'Secondary Mortgage Facility': 8,
  'Teknik Penagihan sesuai dengan PJOK 11 (3/2020)': 8,
  'Analisa Kredit Transaksi Luar Negeri': 8,
  'Appraisal Tingkat Lanjut Sesuai Standar Penilaian Indonesia (SPI)': 8,
  'Collection for Corporate & Commercial Credit': 8,
  'Collection Negotiation Intermediate Skills': 8,
  'Collection Recovery Section Head Development Program': 8,
  'Collection Target Fixing & Motivation Charge Up': 8,
  'Daily, Weekly & Monthly Analytics for Collection Leaders': 8,
  'Graphonomy & Graphology: Pencegahan Pemalsuan Tanda Tangan & Penipuan Dokumen di Era New Normal': 4,
  'Managing Corporate Collection': 8,
  'Mengelola Team Collection bagi Manager,Supervisor & Team Leader: Collector Skills Transformation & Team Motivation Charge Up': 8,
  'Pembuatan Struktur Fasilitas Kredit dan Mitigasi Resikonya': 8,
  'Professional Debt Collection Skills': 8,
  'Soft Skills For Credit Analyst & Credit Surveyor': 8,
  'Teknik Penyelesaian Kredit & Pemasaran AYDA yang Efektif': 8,
  
  // HC and Training - Various sesi
  'Bagaimana Melakukan PHK Dengan Aman Tanpa Gejolak': 8,
  'Beautiful Life in Retirement': 8,
  'Build a Great and Strong Corporate Culture': 8,
  'Business Acumen: Think, Sense & Act like CEO': 8,
  'Compensation & Benefit Analysis Training': 8,
  'Competency Based Human Resource Management': 8,
  'Comprehensive HC Management for Millenials - A Smart way to improve your understanding in managing HC Practies': 8,
  'Comprehensive Train The Trainers': 8,
  'Digital Mindset & capability Development Based on Industry 4.0': 8,
  'Drill For Trainers : Mastering 10 Core Trainer\'s Tools': 8,
  'Emotional Communication Skill & Team Spirit For Luxury Experience': 8,
  'How to Conduct Social Campaign (for the Benefit of HR and Corporate Reputation)': 8,
  'How To Conduct TNA, Creating Training Material & Measuring Training Effectivity *': 8,
  'How To Make an Effective Fair Performance Appraisal & Evaluation': 8,
  'How to Recruit, Interview, Select & Place the Right Employee *': 8,
  'HR consulting skills for HR Professional: Core skills to ensure excellent strategies to implementation': 8,
  'Human Capital Role & Practice in Merger & Acquisition': 4,
  'Leadership & Followership for Millenials (in VUCA area)': 8,
  'Managing People and Managing Talent in Generation YZ *': 8,
  'Menyusun Kurikulum Pelatihan Berbasis Kompetensi *': 8,
  'On Boarding & Knowledge Transfer': 8,
  'People (HR) Analytics: For HR & Non HR Professional': 8,
  'Planning and Organizing for Stellar Performance': 8,
  'Professional Capability Development Towards Industry 4.0': 8,
  'Transformasi Budaya Organisasi dan Menciptakan Agen Perubahan': 8,
  'Understanding Millenials - Managing for High Performance and Engagement': 8,
  
  // Finance - Various sesi  
  'Actuarial - Calculation of The Risk Value': 8,
  'Akutansi Keuangan Syariah': 8,
  'Cash Flow & Credit Management': 8,
  'Cost Reduction Strategy': 8,
  'Cost Tracking vs Scheduling Analysis Model in Project Management': 8,
  'Create A Simple Integrating Payroll System for Salary Efficiently and Effectively': 8,
  'Effective Transactional Banking for Back Office': 8,
  'Finance For Non Finance Executive': 8,
  'Industry Forecasting & Bussiness Valuation Workshop: Start Up & Conventional Business': 8,
  'International Banking Facility': 8,
  'Perencanaan, Audit & Analisa Kebutuhan Keuangan Perusahaan': 8,
  'Simple Methode of Corporate Tax Calculation PPN - PPH': 8,
  'Tax Amnesty Bagi Karyawan & Profesional': 8,
  
  // Office & Administration - Various sesi
  'Best Practice for Supply Chain Management': 8,
  'Corporate Event Management': 8,
  'Distribution Management': 8,
  'Document Management 4.0 (Advance E-Filing preparing for BlockChain, IOT & Artificial Intelligence Era) comply to UU ITE': 8,
  'Electronic Filing & Document Management System': 8,
  'Excel & PowerPoint for Powerful Business Application': 8,
  'Integrated Production Management': 8,
  'Interactive Dashboard with Microsoft Excel': 8,
  'Legal Drafting to Prevent and Anticipate Business Conflict & Dispute': 8,
  'Managing General Affairs Excellence': 8,
  'Manajemen Filing & Tata Kelola Kantor': 8,
  'Manajemen Pembelian, PPIC, Pergudangan & Negosiasi Pengadaan': 8,
  'Microsoft Excel VBA (Macros) Complete Beginner': 8,
  'Modern Warehouse Management in Digital Era': 4,
  'Powerful Database Analysis & Dashbord Reporting with Excel': 8,
  'Professional Tenant & Property Management': 8,
  'Purchasing & Procurement era Digital Industry 4.0 & New Normal': 4,
  'Purchasing Excellence Administration': 8,
  'Secretary Development Program': 8,
  'Warehouse Administration for Better Efficiency & Productivity': 8,
  
  // Leadership & Managerial - Various sesi
  'Agile Leadership: What Leaders Have To Do in Enabling Agile Transformation': 8,
  'Analisa Data dan Penampilannya bagi Presentasi Manajemen': 8,
  'Analytical Skills For Leaders': 8,
  'Business Leadership through Excellence Execution': 4,
  'Communication Skills in Project Management': 8,
  'Creative & Agile Tools of Management Problem Solving & Decision Making in Digital Era': 8,
  'Creative Leadership & Management for Better Result': 8,
  'Creative Problem Solving & Decision Making': 8,
  'Effective Communication & Interpersonal Skills': 8,
  'Effective Negotiation Skills in New Normal Era': 8,
  'Effective Supervision & Coaching for Higher Productivity': 8,
  'Effective Time & Activity Management': 8,
  'Etos Kerja Unggulan Di Era Business Improvement': 8,
  'Facilitative & Emphatic Leadership': 8,
  'Five Core Leadership Skills Translated to POCE (For Managers & Senior SPV)': 8,
  'Infografis & pembuatan materi presentasi bagi level manajemen': 8,
  'Innovative Business Thinking & Productive Creativity With IDEO & XQ Principles': 8,
  'Innovative, Sistematic & Lateral Thinking Skills for Leader': 8,
  'Insight Fundamentals of Investor Relations: Industry - Vendor - Supplier': 8,
  'Keterampilan Komunikasi dalam Rapat & Diskusi': 8,
  'Komunikasi Bisnis Bagi Para Millenia': 8,
  'Life Coach: Achieving Work-Life Balance': 8,
  'Manajemen Emosi, Tempramen & Kontrol Diri untuk Service Excellent': 8,
  'Mengubah Bawahan Bermasalah dan Berkonflik menjadi Produktif dan Supportif': 8,
  'Modern Leadership Skills: How Leaders Managing Team by Data in the Era of Analytics': 8,
  'Modern Project Management: Combining Scrum & Sprint': 8,
  'Practical Business Presentation Skills': 8,
  'Shopfloor Leadership & Management : Leading By Gemba Kaizen': 8,
  'Smart Way To Improve Your Negotiation Skills for Leaders': 8,
  'Sytemic Design Thinking: To foster Creativity & Increase Team Innovation For Leaders': 8,
  'Visualizing Data into Business Presentation': 8,
  
  // BNSP Series - Various sesi
  'Pelatihan & Sertifikasi Public Speaking': 8,
  'Pelatihan & Sertifikasi Pelayanan Prima': 8,
  'Pelatihan & Sertifikasi Public Relation Officer': 8,
  'Pelatihan & Sertifikasi Digital Marketing': 8,
  'Pelatihan & Sertifikasi Content Creator': 8,
  'Pelatihan & Sertifikasi Operator Komputer Madya (Ms Office Pendukung Perkantoran)': 8,
  'Pelatihan & Sertifikasi Training of Trainer Level 4': 12,
  'Pelatihan & Sertifikasi Training of Trainer Level 3': 8,
  'Pelatihan & Sertifikasi Supply Chain Management': 12,
  'Pelatihan & Sertifikasi Warehouse Supervisor': 8,
  'Pelatihan & Sertifikasi Freight Forwarder': 8,
  'Pelatihan & Sertifikasi Warehouse Operator': 8,
  'Pelatihan & Sertifikasi Logistics Administration Officer': 8,
  'Pelatihan & Sertifikasi Procurement Staff': 8,
  'Pelatihan & Sertifikasi Procurement Supervisor': 8,
  'Pelatihan & Sertifikasi Procurement Manager': 12,
  'Pelatihan & Sertifikasi Human Resource Management - Staff SDM': 8,
  'Pelatihan & Sertifikasi Human Resource Management - Supervisor SDM': 8,
  'Pelatihan & Sertifikasi Human Resource Management - Manager SDM': 8,
  
  // ESG Series - Various sesi
  'Pemahaman Fundamental ESG: Mengintegrasikan Faktor Lingkungan, Sosial, dan Tata Kelola dalam Bisnis': 8,
  'Daur Ulang dan Pengelolaan Sampah: Solusi Berkelanjutan untuk Industri dan Masyarakat': 8,
  'Karbon Kredit dan Ekonomi Berkelanjutan: Membangun Nilai Tambah untuk Perusahaan': 8,
  'Konservasi Sumber Daya Air sebagai Strategi Bisnis Berkelanjutan: Meningkatkan Efisiensi dan Nilai Tambah Perusahaan': 8,
  'Transformasi Bisnis Melalui Energi Terbarukan: Strategi Keberlanjutan untuk Pertumbuhan dan Daya Saing': 8,
  'Mengelola Risiko dan Peluang Bisnis di Tengah Krisis Perubahan Iklim: Strategi Adaptasi dan Keberlanjutan': 8,
  'Mendorong Kesetaraan Gender di Tempat Kerja untuk Meningkatkan Inklusi dan Kinerja Bisnis': 8,
  'Inovasi Bisnis melalui Kolaborasi dan Pemberdayaan Komunitas Lokal': 8,
  'Kesehatan dan Keselamatan Kerja dalam konteks ESG': 8,
  'Meningkatkan Kesadaran Hak Asasi dan Keberlanjutan Sosial dalam Bisnis Modern': 8,
  'Pendidikan sebagai Katalisator Bisnis Keberlanjutan dalam Kebijakan ESG': 4,
  'Meningkatkan Tata Kelola Perusahaan melalui Transparansi dan Akuntabilitas yang Efektif': 4,
  'Meningkatkan Keberlanjutan Bisnis melalui Etika dan Transparansi': 8,
  'ESG Framework: Merancang Kebijakan untuk Masa Depan Bisnis yang Berkelanjutan': 8,
  'Audit Lingkungan dan Sosial': 8
};

// Add sesi field to each program
let totalProcessed = 0;
let totalMatched = 0;

Object.keys(data).forEach(series => {
  if (data[series][0]?.data) {
    data[series][0].data.forEach(prog => {
      const title = Object.keys(prog).find(k => k !== 'id');
      if (title) {
        totalProcessed++;
        
        // Check if we have sesi count for this title
        if (sesiMapping[title]) {
          // Add sesi field to program
          prog.sesi = sesiMapping[title];
          totalMatched++;
        } else {
          // Try fuzzy match (without special characters)
          const cleanTitle = title.replace(/[^a-zA-Z0-9\s]/g, '').toLowerCase();
          const matchedKey = Object.keys(sesiMapping).find(key => {
            const cleanKey = key.replace(/[^a-zA-Z0-9\s]/g, '').toLowerCase();
            return cleanKey === cleanTitle;
          });
          
          if (matchedKey) {
            prog.sesi = sesiMapping[matchedKey];
            totalMatched++;
            console.log(`  Fuzzy matched: "${title}" → ${sesiMapping[matchedKey]} sesi`);
          }
        }
      }
    });
  }
});

// Save updated database
fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');

console.log(`\n✅ Update complete!`);
console.log(`   Total programs: ${totalProcessed}`);
console.log(`   Matched with sesi count: ${totalMatched}`);
console.log(`   Not matched: ${totalProcessed - totalMatched}`);
