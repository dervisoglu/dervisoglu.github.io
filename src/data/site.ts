export type Lang = 'en' | 'tr';

export const PROFILE = {
  name: 'Ahmet Dervişoğlu',
  titleEn: 'Prof. Dr. Ahmet Dervişoğlu',
  titleTr: 'Prof. Dr. Ahmet Dervişoğlu',
  portraitUrl: '/images/prof-ahmet-dervisoglu.jpg',
  domain: 'dervisoglu.tr',
  orcid: '0000-0003-1593-1724',
  orcidUrl: 'https://orcid.org/0000-0003-1593-1724',
  githubUrl: 'https://github.com/dervisoglu',
  atauniUrl: 'https://avesis.atauni.edu.tr/ahmet.dervisoglu',
  adsUrl: 'https://ui.adsabs.harvard.edu/search/q=orcid%3A0000-0003-1593-1724',
  openalexUrl: 'https://openalex.org/authors/A5087495633',
  emailPublic: 'ahmet@dervisoglu.tr',
};

/** Route pairs for seamless EN <-> TR switching */
export const ROUTE_MAP: Record<string, string> = {
  '/': '/tr/',
  '/research/': '/tr/arastirma/',
  '/publications/': '/tr/yayinlar/',
  '/software/': '/tr/yazilimlar/',
  '/teaching/': '/tr/dersler/',
  '/outreach/': '/tr/bilim-toplum/',
  '/cv/': '/tr/ozgecmis/',
};

export function alternatePath(currentPath: string, lang: Lang): string {
  const norm = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;
  if (lang === 'en') {
    if (ROUTE_MAP[norm]) return ROUTE_MAP[norm];
    if (norm.startsWith('/outreach/')) return '/tr/bilim-toplum/';
    return '/tr/';
  } else {
    const rev = Object.entries(ROUTE_MAP).find(([, tr]) => tr === norm);
    if (rev) return rev[0];
    if (norm.startsWith('/tr/bilim-toplum/')) return '/outreach/';
    return '/';
  }
}

export const NAV_ITEMS: Record<Lang, { label: string; href: string }[]> = {
  en: [
    { label: 'Research', href: '/research/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Software', href: '/software/' },
    { label: 'Teaching', href: '/teaching/' },
    { label: 'Outreach', href: '/outreach/' },
    { label: 'CV', href: '/cv/' },
  ],
  tr: [
    { label: 'Araştırma', href: '/tr/arastirma/' },
    { label: 'Yayınlar', href: '/tr/yayinlar/' },
    { label: 'Yazılımlar', href: '/tr/yazilimlar/' },
    { label: 'Dersler', href: '/tr/dersler/' },
    { label: 'Bilim & Toplum', href: '/tr/bilim-toplum/' },
    { label: 'Özgeçmiş', href: '/tr/ozgecmis/' },
  ],
};

/** Only explicitly public GitHub repositories under github.com/dervisoglu */
export const PUBLIC_SOFTWARE = [
  {
    name: 'astropen',
    taglineEn: 'Classic pen-plotter & A. V. Hershey vector-stroke typography for Matplotlib.',
    taglineTr: 'Matplotlib için klasik çizici ve A. V. Hershey vektör yazı tipi kütüphanesi.',
    descriptionEn:
      'Brings the crisp vector aesthetics of SuperMongo and classic astrophysical journals directly to Matplotlib — complete with Hershey fonts, 4-sided inward ticks, touching panels, and publication-grade presets.',
    descriptionTr:
      'SuperMongo ve klasik astrofizik dergilerinin temiz vektör çizim estetiğini Matplotlib ekosistemine taşır; Hershey yazı tipleri, dört kenarlı içe dönük eksen çentikleri ve yayın kalitesinde stiller sunar.',
    repoUrl: 'https://github.com/dervisoglu/astropen',
    docsUrl: 'https://dervisoglu.tr/astropen/',
    ghPagesFallback: 'https://dervisoglu.github.io/astropen/',
    stack: ['Python', 'Matplotlib', 'Hershey Fonts'],
    figure: '/images/figures/fig03_sb2_rv_and_lc_binary.png',
    statusEn: 'Public · Live Docs',
    statusTr: 'Açık Kaynak · Canlı Dokümantasyon',
  },
  {
    name: 'DERVIS',
    taglineEn: 'Disentangling Engine for Radial Velocity Influenced Spectroscopy.',
    taglineTr: 'Dikine Hız Değişimli Tayflar için Tayfsal Ayırma (Disentangling) Motoru.',
    descriptionEn:
      'Spectral disentangling engine for binary and multiple stellar systems, separating composite time-series spectra into individual component spectra alongside orbital radial-velocity parameters.',
    descriptionTr:
      'Çift ve çoklu yıldız sistemlerinin bileşik zaman-serisi tayflarını tekil bileşen tayflarına ve yörünge dikine hız parametrelerine ayıran tayfsal ayırma yazılımı.',
    repoUrl: 'https://github.com/dervisoglu/dervis',
    docsUrl: '',
    ghPagesFallback: '',
    stack: ['Python', 'Spectroscopy', 'MCMC'],
    figure: '/images/figures/fig04_spectral_disentangling.png',
    statusEn: 'Public Repository',
    statusTr: 'Açık Kaynak Depo',
  },
  {
    name: 'PEGASUS',
    taglineEn: 'Parametric Echelle Graphical Assistant for Spectroscopic Unification and Spline-fitting.',
    taglineTr: 'Echelle Tayfları için Etkileşimli Süreklilik Normalizasyonu ve Mertebe Birleştirme Aracı.',
    descriptionEn:
      'Interactive graphical assistant for echelle blaze removal, continuum spline-fitting, cosmic-ray trimming, and multi-order spectrum merging in high-resolution stellar spectroscopy.',
    descriptionTr:
      'Yüksek çözünürlüklü yıldız tayfbiliminde echelle süreklilik normalizasyonu, spline uydurma, kozmik ışın temizleme ve mertebe birleştirme işlemleri için görsel analiz aracı.',
    repoUrl: 'https://github.com/dervisoglu/pegasus',
    docsUrl: '',
    ghPagesFallback: '',
    stack: ['Python', 'Echelle', 'Continuum Fitting'],
    figure: '/images/figures/fig18_waterfall_ridgeline_nrp.png',
    statusEn: 'Public Repository',
    statusTr: 'Açık Kaynak Depo',
  },
];

export const RESEARCH_THEMES = [
  {
    id: 'binaries',
    titleEn: 'Eclipsing & Multiple Binary Stars',
    titleTr: 'Örten Çift ve Çoklu Yıldız Sistemleri',
    summaryEn:
      'Simultaneous light-curve and radial-velocity modeling of detached, semi-detached (Algol-type), and hierarchical multiple systems using space photometry (TESS, Kepler) and high-resolution ground-based spectroscopy.',
    summaryTr:
      'Uzay ışıkölçümü (TESS, Kepler) ve yüksek çözünürlüklü yer konuşlu tayf ölçümleriyle ayrık, yarı-ayrık (Algol türü) ve hiyerarşik çoklu yıldız sistemlerinin eşzamanlı ışık eğrisi ve dikine hız modellemesi.',
    figure: '/images/figures/fig03_sb2_rv_and_lc_binary.png',
    captionEn: 'Joint SB2 radial-velocity orbit and eclipsing light-curve diagnostic rendered with astropen.',
    captionTr: 'astropen ile çizilmiş eşzamanlı SB2 dikine hız yörüngesi ve örten ışık eğrisi modeli.',
    tags: ['SB2 / SB3', 'TESS & Kepler', 'Bayesian MCMC'],
  },
  {
    id: 'disentangling',
    titleEn: 'Spectral Disentangling & Surface Abundances',
    titleTr: 'Tayfsal Ayırma ve Yüzey Kimyasal Bollukları',
    summaryEn:
      'Fourier- and wavelength-domain spectral separation combined with LTE/NLTE atmospheric modeling to trace CNO-processed material and non-conservative mass transfer in interacting binaries.',
    summaryTr:
      'Fourier ve dalgaboyu uzayında tayfsal ayırma yöntemlerini LTE/NLTE atmosfer modellemesiyle birleştirerek etkileşen çift yıldızlarda CNO çevrimi ürünlerini ve korunumlu olmayan kütle aktarımını inceleme.',
    figure: '/images/figures/fig04_spectral_disentangling.png',
    captionEn: 'Multi-epoch composite spectra disentangled into primary and secondary component profiles.',
    captionTr: 'Çok dönemli bileşik tayfların baş ve yoldaş bileşen profillerine ayrıştırılması.',
    tags: ['Spectral Disentangling', 'NLTE Abundances', 'CNO Cycle'],
  },
  {
    id: 'pulsations',
    titleEn: 'Non-Radial Pulsations & Line-Profile Variations',
    titleTr: 'Radyal Olmayan Zonklamalar ve Çizgi Profili Değişimleri',
    summaryEn:
      'Least-Squares Deconvolution (LSD) and high-cadence time-series spectroscopy of δ Scuti, γ Doradus, and rapidly rotating stars in eclipsing binaries to map oscillation modes and surface rotation.',
    summaryTr:
      'Örten çift yıldızlardaki δ Scuti, γ Doradus ve hızlı dönen yıldızlarda LSD (Least-Squares Deconvolution) ve yüksek zaman çözünürlüklü tayf gözlemleriyle zonklama kiplerinin ve yüzey dönmesinin incelenmesi.',
    figure: '/images/figures/fig18_waterfall_ridgeline_nrp.png',
    captionEn: 'Time-series line-profile variation (LPV) ridgeline diagnostic for non-radial pulsation modes.',
    captionTr: 'Radyal olmayan zonklama kipleri için zaman-serisi çizgi profili değişimi (LPV) grafiği.',
    tags: ['LSD', 'Asteroseismology', 'LPV'],
  },
  {
    id: 'evolution',
    titleEn: 'Binary Evolution & Observatory Networks',
    titleTr: 'Çift Yıldız Evrimi ve Gözlemevi Ağları',
    summaryEn:
      'Testing angular-momentum loss prescriptions and mass-transfer physics against fundamental stellar parameters, alongside regional spectroscopic observatory collaborations across Eurasia.',
    summaryTr:
      'Açısal momentum kaybı ve kütle aktarımı fiziğinin temel yıldız parametreleriyle sınanması; Avrasya genelinde bölgesel tayf gözlemi işbirlikleri ve ulusal gözlem koordinasyonu.',
    figure: '/images/figures/fig05_hrd_evolutionary_tracks.png',
    captionEn: 'Hertzsprung–Russell diagram evolutionary tracks comparing binary components against models.',
    captionTr: 'Çift yıldız bileşenlerinin evrimsel modellerle karşılaştırıldığı Hertzsprung–Russell diyagramı.',
    tags: ['Binary Evolution', 'TRGÖZ / DAG400', 'Under the Same Sky'],
  },
];

export const EMPLOYMENTS = [
  {
    period: '2025 – present',
    periodTr: '2025 – günümüz',
    roleEn: 'Senior Researcher & Observation Coordinator (Spectroscopy)',
    roleTr: 'Başuzman Araştırmacı & Gözlem Koordinatörlüğü (Tayfbilim)',
    orgEn: 'Türkiye National Observatories (TRGÖZ)',
    orgTr: 'Türkiye Ulusal Gözlemevleri (TRGÖZ)',
  },
  {
    period: '2026 – present',
    periodTr: '2026 – günümüz',
    roleEn: 'Professor',
    roleTr: 'Profesör Doktor',
    orgEn: 'Atatürk University, Dept. of Astronomy and Space Sciences',
    orgTr: 'Atatürk Üniversitesi, Astronomi ve Uzay Bilimleri Bölümü',
  },
  {
    period: '2022 – 2026',
    periodTr: '2022 – 2026',
    roleEn: 'Associate Professor',
    roleTr: 'Doçent Doktor',
    orgEn: 'Atatürk University, Dept. of Astronomy and Space Sciences',
    orgTr: 'Atatürk Üniversitesi, Astronomi ve Uzay Bilimleri Bölümü',
  },
  {
    period: '2017 – 2019',
    periodTr: '2017 – 2019',
    roleEn: 'Postdoctoral Researcher',
    roleTr: 'Doktora Sonrası Araştırmacı',
    orgEn: 'University of Zagreb, Department of Physics',
    orgTr: 'Zagreb Üniversitesi, Fizik Bölümü',
  },
  {
    period: '2012 – 2022',
    periodTr: '2012 – 2022',
    roleEn: 'Faculty Member / Associate Professor',
    roleTr: 'Öğretim Üyesi / Doçent Doktor',
    orgEn: 'Erciyes University, Dept. of Astronomy and Space Sciences',
    orgTr: 'Erciyes Üniversitesi, Astronomi ve Uzay Bilimleri Bölümü',
  },
  {
    period: '2010 – 2012',
    periodTr: '2010 – 2012',
    roleEn: 'Postdoctoral Researcher',
    roleTr: 'Doktora Sonrası Araştırmacı',
    orgEn: 'Ege University, Dept. of Astronomy and Space Sciences',
    orgTr: 'Ege Üniversitesi, Astronomi ve Uzay Bilimleri Bölümü',
  },
];

export const EDUCATIONS = [
  {
    period: '2007 – 2008',
    degreeEn: 'Visiting PhD Researcher',
    degreeTr: 'Misafir Doktora Araştırmacısı',
    orgEn: 'University of Cambridge, Institute of Astronomy',
    orgTr: 'Cambridge Üniversitesi, Astronomi Enstitüsü',
  },
  {
    period: '2005 – 2010',
    degreeEn: 'PhD in Astronomy and Space Sciences',
    degreeTr: 'Doktora — Astronomi ve Uzay Bilimleri',
    orgEn: 'Ege University',
    orgTr: 'Ege Üniversitesi',
  },
  {
    period: '2003 – 2005',
    degreeEn: 'MSc in Astronomy and Space Sciences',
    degreeTr: 'Yüksek Lisans — Astronomi ve Uzay Bilimleri',
    orgEn: 'Ege University',
    orgTr: 'Ege Üniversitesi',
  },
  {
    period: '1999 – 2003',
    degreeEn: 'BSc in Astronomy & Space Sciences and BSc in Physics (Double Major)',
    degreeTr: 'Lisans — Astronomi ve Uzay Bilimleri & Fizik (Çift Anadal)',
    orgEn: 'İstanbul University',
    orgTr: 'İstanbul Üniversitesi',
  },
];

export const COURSES = [
  {
    code: 'AUB',
    levelEn: 'Undergraduate',
    levelTr: 'Lisans',
    titleEn: 'Astrophysics I (Astrofizik I)',
    titleTr: 'Astrofizik I',
    descEn:
      'Radiative transfer fundamentals, blackbody & stellar spectra, Boltzmann–Saha ionization equilibrium, spectral classification, and stellar atmospheres.',
    descTr:
      'Işınım aktarımı temelleri, karacisim ve yıldız tayfları, Boltzmann–Saha iyonlaşma dengesi, tayfsal sınıflandırma ve yıldız atmosferleri.',
  },
  {
    code: 'AUB',
    levelEn: 'Undergraduate',
    levelTr: 'Lisans',
    titleEn: 'Thermodynamics (Termodinamik)',
    titleTr: 'Termodinamik',
    descEn:
      'Laws of thermodynamics, equations of state, entropy, thermodynamic potentials, and astrophysical applications to stellar gases and radiation fields.',
    descTr:
      'Termodinamiğin yasaları, durum denklemleri, entropi, termodinamik potansiyeller ve yıldız gazları ile ışınım alanlarına astrofizik uygulamaları.',
  },
  {
    code: 'FİZ',
    levelEn: 'Undergraduate (Physics Dept.)',
    levelTr: 'Lisans (Fizik Bölümü)',
    titleEn: 'Introduction to Astronomy (Astronomiye Giriş)',
    titleTr: 'Astronomiye Giriş',
    descEn:
      'Celestial coordinate systems, telescopes and detectors, Solar System dynamics, stellar lifecycle, galaxies, and observational cosmology.',
    descTr:
      'Gök koordinat sistemleri, teleskoplar ve dedektörler, Güneş Sistemi dinamiği, yıldızların yaşam döngüsü, gökadalar ve gözlemsel kozmoloji.',
  },
  {
    code: 'AUB-YL/DR',
    levelEn: 'Graduate',
    levelTr: 'Lisansüstü',
    titleEn: 'High-Resolution Stellar Spectroscopy & Binary Modeling',
    titleTr: 'Yüksek Çözünürlüklü Yıldız Tayfbilimi ve Çift Yıldız Modellemesi',
    descEn:
      'Echelle data reduction, barycentric frames, radial velocity & spectral disentangling, atmospheric parameter inference, and Bayesian MCMC workflows.',
    descTr:
      'Echelle veri indirgeme, barisantrik hız düzeltmesi, dikine hız ve tayfsal ayırma, atmosfer parametresi kestirimi ve Bayesçi MCMC analiz yöntemleri.',
  },
];
