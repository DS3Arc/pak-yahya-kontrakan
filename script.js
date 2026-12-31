/**
 * Pak Yahya Kontrakan — Configuration, Bilingual (ID/EN) & Interactivity
 */
const SITE_CONFIG = {
  propertyName: 'Pak Yahya Kontrakan',
  location: 'Gang Anraludin, KS Tubun, Kandangan Utara, Hulu Sungai Selatan, Indonesia',
  whatsappNumber: '6281311814097',
  phoneDisplay: '+62 813-1181-4097',
  googleMapsUrl: 'https://maps.app.goo.gl/97zJQRvg3gTGaSHF9',
  wifiMonthlyFee: 100000,
  units: {
    'Wooden Building': { count: 3, monthlyRent: 400000 },
    'Concrete Building': { count: 2, monthlyRent: 500000 },
  },
  photos: [
    {
      src: 'assets/concrete%20building2.jpeg',
      alt: {
        id: 'Tampak depan Bangunan Beton Pak Yahya Kontrakan',
        en: 'Front view of the Concrete Building at Pak Yahya Kontrakan',
      },
      caption: {
        id: 'Bangunan Beton — Tampak Depan (2 unit, Rp500.000/bulan)',
        en: 'Concrete Building — Front View (2 units, Rp500,000/month)',
      },
    },
    {
      src: 'assets/concrete%20building.jpeg',
      alt: {
        id: 'Tampak samping Bangunan Beton Pak Yahya Kontrakan',
        en: 'Side view of the Concrete Building at Pak Yahya Kontrakan',
      },
      caption: {
        id: 'Bangunan Beton — Sudut Samping (2 unit, Rp500.000/bulan)',
        en: 'Concrete Building — Side View (2 units, Rp500,000/month)',
      },
    },
    {
      src: 'assets/Wooden%20building.jpeg',
      alt: {
        id: 'Bangunan Kayu Pak Yahya Kontrakan',
        en: 'Wooden Building at Pak Yahya Kontrakan',
      },
      caption: {
        id: 'Bangunan Kayu — 3 unit (Rp400.000/bulan)',
        en: 'Wooden Building — 3 units (Rp400,000/month)',
      },
    },
    {
      src: 'assets/Gang%20Anraludin%20ks%20tubun.jpeg',
      alt: {
        id: 'Akses jalan masuk Gang Anraludin, KS Tubun',
        en: 'Entrance lane at Gang Anraludin, KS Tubun',
      },
      caption: {
        id: 'Akses Masuk — Gang Anraludin, KS Tubun',
        en: 'Entrance Lane — Gang Anraludin, KS Tubun',
      },
    },
  ],
};

const TRANSLATIONS = {
  id: {
    pageTitle: 'Pak Yahya Kontrakan — Kandangan Utara, Hulu Sungai Selatan',
    skipLink: 'Lewati ke konten utama',
    navAria: 'Navigasi utama',
    menuOpenAria: 'Buka menu navigasi',
    menuCloseAria: 'Tutup menu navigasi',
    navRentals: 'Pilihan Unit',
    navVideo: 'Video',
    navFacilities: 'Fasilitas',
    navGallery: 'Foto',
    navLocation: 'Lokasi',
    navContact: 'Kontak',
    heroSubtitle:
      'Hunian kontrakan praktis di Kandangan Utara, Hulu Sungai Selatan, Indonesia. Tersedia pilihan Bangunan Kayu (3 unit) dan Bangunan Beton (2 unit) — setiap unit memiliki kamar mandi dalam serta meteran listrik dan air terpisah.',
    heroCtaPrimary: 'Lihat Pilihan Unit',
    heroCtaSecondary: 'Tanya via WhatsApp',
    statUnits: 'Total unit kontrakan',
    statPriceShort: 'Rp400rb',
    statPrice: 'Mulai per bulan',
    statBathTitle: 'Dalam',
    statBath: 'Kamar mandi tiap unit',
    heroImgAria: 'Perbesar foto Bangunan Beton',
    heroCaptionLeft: 'Bangunan Beton',
    heroCaptionRight: 'Klik foto untuk perbesar',
    rentalsKicker: 'Pilihan Kontrakan',
    rentalsTitle: 'Perbandingan Dua Tipe Bangunan',
    rentalsDesc:
      'Dua pilihan bangunan dalam satu lokasi. Pilih tipe yang diinginkan untuk menanyakan ketersediaan langsung melalui WhatsApp.',
    woodenImgAria: 'Perbesar foto Bangunan Kayu',
    concreteImgAria: 'Perbesar foto Bangunan Beton',
    woodenBadge: '3 Unit',
    concreteBadge: '2 Unit',
    woodenTitle: 'Bangunan Kayu',
    concreteTitle: 'Bangunan Beton',
    perMonth: '/ bulan',
    woodenFeat1: '3 unit kontrakan',
    concreteFeat1: '2 unit kontrakan',
    featBath: 'Kamar mandi dalam',
    featMeters: 'Meteran listrik & air terpisah',
    featWifiOpt: 'Wi-Fi opsional (+Rp100.000 / bulan)',
    woodenCta: 'Tanya Bangunan Kayu',
    concreteCta: 'Tanya Bangunan Beton',
    viewPhoto: 'Lihat Foto',
    tableTitle: 'Ringkasan perbandingan',
    colDetail: 'Detail',
    colWooden: 'Kayu',
    colConcrete: 'Beton',
    rowUnits: 'Jumlah unit',
    valWoodenUnits: '3 unit',
    valConcreteUnits: '2 unit',
    rowRent: 'Harga sewa',
    valWoodenRent: 'Rp400.000 / bulan',
    valConcreteRent: 'Rp500.000 / bulan',
    rowBath: 'Kamar mandi',
    valBath: 'Dalam',
    rowElec: 'Meteran listrik',
    rowWater: 'Meteran air',
    valSeparate: 'Terpisah',
    rowWifi: 'Wi-Fi opsional',
    valWifi: 'Rp100.000 / bulan per unit',
    videoKicker: 'Video Properti',
    videoTitle: 'Tur Video Interior',
    videoDesc:
      'Rekaman langsung bagian dalam unit kontrakan agar Anda bisa melihat tata ruang sebelum datang survei.',
    videoAria: 'Video tur interior Pak Yahya Kontrakan',
    videoFallback: 'Browser Anda tidak mendukung pemutaran video HTML5.',
    videoCaptionTitle: 'Ulasan Interior Unit',
    videoCaptionNote:
      'Klik tombol putar untuk menonton video; gunakan ikon layar penuh untuk tampilan lebih jelas.',
    facKicker: 'Fasilitas & Informasi',
    facTitle: 'Utilitas & Biaya Bulanan',
    facDesc:
      'Meteran terpisah untuk setiap unit agar pemakaian lebih jelas, dengan tambahan Wi-Fi opsional bila diperlukan.',
    facElecTitle: 'Meteran Listrik Terpisah',
    facElecDesc:
      'Setiap unit memiliki meteran listrik sendiri sehingga pemakaian dan tagihan lebih jelas per penyewa.',
    facWaterTitle: 'Meteran Air Terpisah',
    facWaterDesc:
      'Setiap unit memiliki meteran air sendiri sehingga setiap penghuni membayar sesuai pemakaian.',
    facWifiTitle: 'Wi-Fi Opsional',
    facWifiDesc: 'Tersedia sebagai tambahan opsional seharga Rp100.000 per bulan per unit.',
    estTitle: 'Estimasi Biaya Bulanan',
    estSub:
      'Pilih tipe bangunan dan aktifkan Wi-Fi untuk melihat perkiraan total sewa bulanan (belum termasuk listrik dan air sesuai meteran).',
    estLegend: 'Tipe Bangunan',
    estWifiTitle: 'Tambah Wi-Fi Opsional',
    estWifiSub: '+Rp100.000 per bulan per unit',
    estTotalLabel: 'Perkiraan Total Bulanan',
    estWifiOff: 'Tidak termasuk',
    estNote: 'Listrik dan air dihitung terpisah sesuai meteran masing-masing unit.',
    estCta: 'Gunakan di Pesan WhatsApp',
    galKicker: 'Foto Properti',
    galTitle: 'Lihat Foto Lokasi & Bangunan',
    galDesc: 'Klik foto mana saja untuk melihat tampilan penuh secara jelas.',
    galAria0: 'Perbesar foto tampak depan Bangunan Beton',
    galAria1: 'Perbesar foto tampak samping Bangunan Beton',
    galAria2: 'Perbesar foto Bangunan Kayu',
    galAria3: 'Perbesar foto akses masuk Gang Anraludin KS Tubun',
    galCap0: 'Bangunan Beton — Tampak Depan',
    galCap1: 'Bangunan Beton — Sudut Samping',
    galCap2: 'Bangunan Kayu — 3 Unit',
    galCap3: 'Akses Masuk — Gang Anraludin, KS Tubun',
    locKicker: 'Lokasi',
    locTitle: 'Lokasi Pak Yahya Kontrakan',
    locDesc:
      'Gunakan peta untuk melihat area KS Tubun di Kandangan Utara, Hulu Sungai Selatan, atau hubungi WhatsApp untuk meminta share location tepat menuju unit.',
    locOpenMaps: 'Buka di Google Maps',
    locCopy: 'Salin Alamat',
    locCopied: 'Alamat berhasil disalin.',
    contactKicker: 'Kontak WhatsApp',
    contactTitle: 'Kirim Pertanyaan via WhatsApp',
    contactDesc:
      'Pilih tipe bangunan dan opsi Wi-Fi yang Anda minati. Pesan pertanyaan akan otomatis disiapkan agar Anda dapat langsung menghubungi kami.',
    waNumberLabel: 'Nomor WhatsApp',
    previewTitle: 'Pratinjau Pesan',
    copyText: 'Salin teks',
    formNameLabel: 'Nama Anda',
    formNamePlaceholder: 'Masukkan nama Anda',
    formUnitLabel: 'Pilihan Bangunan',
    optWooden: 'Bangunan Kayu (3 unit — Rp400.000/bulan)',
    optConcrete: 'Bangunan Beton (2 unit — Rp500.000/bulan)',
    optEither: 'Keduanya (Kayu atau Beton)',
    formWifiLabel: 'Saya ingin Wi-Fi opsional (+Rp100.000/bulan per unit)',
    formNoteLabel: 'Pertanyaan Tambahan (Opsional)',
    formNotePlaceholder: 'Contoh: Menanyakan ketersediaan unit atau jadwal survei',
    formSubmit: 'Kirim Pesan via WhatsApp',
    waOpening: 'Membuka WhatsApp dengan pesan Anda...',
    msgCopied: 'Teks pesan berhasil disalin.',
    msgCopyFail: 'Tidak dapat menyalin otomatis. Silakan salin dari kotak pratinjau.',
  },
  en: {
    pageTitle: 'Pak Yahya Kontrakan — Kandangan Utara, Hulu Sungai Selatan',
    skipLink: 'Skip to main content',
    navAria: 'Primary navigation',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
    navRentals: 'Rentals',
    navVideo: 'Video',
    navFacilities: 'Facilities',
    navGallery: 'Photos',
    navLocation: 'Location',
    navContact: 'Contact',
    heroSubtitle:
      'Practical rental units in Kandangan Utara, Hulu Sungai Selatan, Indonesia. Choose between the Wooden Building (3 units) and the Concrete Building (2 units) — every unit includes a private bathroom plus separate electricity and water meters.',
    heroCtaPrimary: 'View Rental Options',
    heroCtaSecondary: 'Enquire on WhatsApp',
    statUnits: 'Total rental units',
    statPriceShort: 'Rp400k',
    statPrice: 'Starting per month',
    statBathTitle: 'Private',
    statBath: 'Bathroom in each unit',
    heroImgAria: 'View larger photo of the Concrete Building',
    heroCaptionLeft: 'Concrete Building',
    heroCaptionRight: 'Click photo to enlarge',
    rentalsKicker: 'Rental Options',
    rentalsTitle: 'Compare Both Building Options',
    rentalsDesc:
      'Two building types in one location. Select either option to ask about current availability directly on WhatsApp.',
    woodenImgAria: 'View larger photo of the Wooden Building',
    concreteImgAria: 'View larger photo of the Concrete Building',
    woodenBadge: '3 Units',
    concreteBadge: '2 Units',
    woodenTitle: 'Wooden Building',
    concreteTitle: 'Concrete Building',
    perMonth: '/ month',
    woodenFeat1: '3 rental units',
    concreteFeat1: '2 rental units',
    featBath: 'Private bathroom',
    featMeters: 'Separate electricity & water meters',
    featWifiOpt: 'Optional Wi-Fi (+Rp100,000 / month)',
    woodenCta: 'Enquire About Wooden Building',
    concreteCta: 'Enquire About Concrete Building',
    viewPhoto: 'View Photo',
    tableTitle: 'Side-by-side summary',
    colDetail: 'Detail',
    colWooden: 'Wooden',
    colConcrete: 'Concrete',
    rowUnits: 'Number of units',
    valWoodenUnits: '3 units',
    valConcreteUnits: '2 units',
    rowRent: 'Monthly rent',
    valWoodenRent: 'Rp400,000 / month',
    valConcreteRent: 'Rp500,000 / month',
    rowBath: 'Bathroom',
    valBath: 'Private',
    rowElec: 'Electricity meter',
    rowWater: 'Water meter',
    valSeparate: 'Separate',
    rowWifi: 'Optional Wi-Fi',
    valWifi: 'Rp100,000 / month per unit',
    videoKicker: 'Property Video',
    videoTitle: 'Interior Video Tour',
    videoDesc:
      'A real walkthrough of the rental unit interior so you can preview the space before visiting.',
    videoAria: 'Interior video tour of Pak Yahya Kontrakan',
    videoFallback: 'Your browser does not support HTML5 video playback.',
    videoCaptionTitle: 'Unit Interior Walkthrough',
    videoCaptionNote: 'Press play to watch; use the fullscreen icon for a clearer view.',
    facKicker: 'Facilities & Information',
    facTitle: 'Utilities & Monthly Costs',
    facDesc:
      'Separate utility meters for every unit, with optional Wi-Fi available if needed.',
    facElecTitle: 'Separate Electricity Meters',
    facElecDesc:
      'Each unit has its own electricity meter, keeping usage and billing clearly separated per tenant.',
    facWaterTitle: 'Separate Water Meters',
    facWaterDesc:
      'Each unit has its own water meter so every household pays only for its own usage.',
    facWifiTitle: 'Optional Wi-Fi',
    facWifiDesc: 'Available as an optional add-on at Rp100,000 per month per unit.',
    estTitle: 'Monthly Rent Estimator',
    estSub:
      'Select a building type and toggle Wi-Fi to preview your estimated monthly base rent (excluding metered electricity and water).',
    estLegend: 'Building Type',
    estWifiTitle: 'Add Optional Wi-Fi',
    estWifiSub: '+Rp100,000 per month per unit',
    estTotalLabel: 'Estimated Monthly Total',
    estWifiOff: 'Not included',
    estNote: 'Electricity and water are billed separately via each unit’s own meter.',
    estCta: 'Use This in WhatsApp Enquiry',
    galKicker: 'Property Photos',
    galTitle: 'Explore Property & Location Photos',
    galDesc: 'Click any photo to open it in crisp full-screen view.',
    galAria0: 'View larger front photo of the Concrete Building',
    galAria1: 'View larger side photo of the Concrete Building',
    galAria2: 'View larger photo of the Wooden Building',
    galAria3: 'View larger photo of Gang Anraludin KS Tubun entrance',
    galCap0: 'Concrete Building — Front View',
    galCap1: 'Concrete Building — Side View',
    galCap2: 'Wooden Building — 3 Units',
    galCap3: 'Entrance Lane — Gang Anraludin, KS Tubun',
    locKicker: 'Location',
    locTitle: 'Find Pak Yahya Kontrakan',
    locDesc:
      'Use the map to explore KS Tubun in Kandangan Utara, Hulu Sungai Selatan, or message on WhatsApp to request an exact location pin.',
    locOpenMaps: 'Open in Google Maps',
    locCopy: 'Copy Address',
    locCopied: 'Address copied to clipboard.',
    contactKicker: 'WhatsApp Enquiry',
    contactTitle: 'Send an Enquiry on WhatsApp',
    contactDesc:
      'Select your preferred building and Wi-Fi option. A pre-filled message is prepared automatically so you can reach out right away.',
    waNumberLabel: 'WhatsApp Number',
    previewTitle: 'Message Preview',
    copyText: 'Copy text',
    formNameLabel: 'Your Name',
    formNamePlaceholder: 'Enter your name',
    formUnitLabel: 'Preferred Building',
    optWooden: 'Wooden Building (3 units — Rp400,000/month)',
    optConcrete: 'Concrete Building (2 units — Rp500,000/month)',
    optEither: 'Either building (Wooden or Concrete)',
    formWifiLabel: 'I would like optional Wi-Fi (+Rp100,000/month per unit)',
    formNoteLabel: 'Additional Question (Optional)',
    formNotePlaceholder: 'e.g., Asking about current availability or viewing schedule',
    formSubmit: 'Send Message on WhatsApp',
    waOpening: 'Opening WhatsApp with your message...',
    msgCopied: 'Enquiry message copied to clipboard.',
    msgCopyFail: 'Could not copy automatically. Please copy from the preview box.',
  },
};

let currentLang = 'id';
try {
  const saved = localStorage.getItem('pyk_lang');
  if (saved === 'en' || saved === 'id') currentLang = saved;
} catch {
  // Ignore storage restrictions
}

function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS.id[key] || key;
}

function formatRupiah(amount) {
  const sep = currentLang === 'id' ? '.' : ',';
  return `Rp${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, sep)}`;
}

function localizeUnitName(unitKey) {
  if (unitKey === 'Wooden Building') return currentLang === 'id' ? 'Bangunan Kayu' : 'Wooden Building';
  if (unitKey === 'Concrete Building') return currentLang === 'id' ? 'Bangunan Beton' : 'Concrete Building';
  return currentLang === 'id' ? 'Keduanya (Kayu atau Beton)' : 'Either building (Wooden or Concrete)';
}

function buildWhatsAppUrl(message) {
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function buildEnquiryMessage({ name = '', unit = 'Either building', wifi = false, note = '' } = {}) {
  const unitLabel = localizeUnitName(unit);
  if (currentLang === 'id') {
    const lines = [
      `Halo, saya ingin menanyakan informasi mengenai ${SITE_CONFIG.propertyName} (${SITE_CONFIG.location}).`,
    ];
    if (name) lines.push(`Nama: ${name}`);
    lines.push(`Pilihan bangunan: ${unitLabel}`);
    lines.push(
      wifi
        ? `Wi-Fi opsional: Ya (+${formatRupiah(SITE_CONFIG.wifiMonthlyFee)}/bulan per unit)`
        : 'Wi-Fi opsional: Tidak'
    );
    if (note) lines.push(`Pesan: ${note}`);
    lines.push('Apakah ada unit yang tersedia dan kapan bisa survei? Terima kasih.');
    return lines.join('\n');
  }

  const lines = [
    `Hello, I would like to enquire about ${SITE_CONFIG.propertyName} (${SITE_CONFIG.location}).`,
  ];
  if (name) lines.push(`Name: ${name}`);
  lines.push(`Preferred building: ${unitLabel}`);
  lines.push(
    wifi
      ? `Optional Wi-Fi: Yes (+${formatRupiah(SITE_CONFIG.wifiMonthlyFee)}/month per unit)`
      : 'Optional Wi-Fi: No'
  );
  if (note) lines.push(`Message: ${note}`);
  lines.push('Could you please share current unit availability and viewing details? Thank you.');
  return lines.join('\n');
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  try {
    localStorage.setItem('pyk_lang', currentLang);
  } catch {
    // Ignore storage restrictions
  }

  document.documentElement.lang = currentLang;
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    el.setAttribute('aria-label', t(key));
  });

  // Update formatted prices
  const statPrice = document.getElementById('statPriceDisplay');
  if (statPrice) statPrice.textContent = t('statPriceShort');

  const woodenFmt = formatRupiah(SITE_CONFIG.units['Wooden Building'].monthlyRent);
  const concreteFmt = formatRupiah(SITE_CONFIG.units['Concrete Building'].monthlyRent);

  const wPrice = document.getElementById('woodenPrice');
  if (wPrice) wPrice.textContent = woodenFmt;
  const cPrice = document.getElementById('concretePrice');
  if (cPrice) cPrice.textContent = concreteFmt;

  document.querySelectorAll('.js-price-wooden').forEach((el) => (el.textContent = woodenFmt));
  document.querySelectorAll('.js-price-concrete').forEach((el) => (el.textContent = concreteFmt));

  // Toggle button states
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Refresh dynamic links/preview/estimator/lightbox
  updateQuickWhatsAppLinks();
  document.dispatchEvent(new CustomEvent('lang:changed'));
}

function updateQuickWhatsAppLinks() {
  const url = buildWhatsAppUrl(buildEnquiryMessage());
  document.querySelectorAll('[data-wa-quick]').forEach((el) => {
    el.setAttribute('href', url);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

function initLanguageSwitch() {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });
}

function initHeaderAndNav() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const links = nav ? nav.querySelectorAll('.nav-link') : [];

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && nav) {
    const setOpen = (isOpen) => {
      nav.classList.toggle('is-open', isOpen);
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? t('menuCloseAria') : t('menuOpenAria'));
    };

    toggle.addEventListener('click', () => {
      setOpen(!nav.classList.contains('is-open'));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          links.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

function initCostEstimator() {
  const unitButtons = document.querySelectorAll('[data-calc-unit]');
  const wifiToggle = document.getElementById('calcWifiToggle');
  const totalEl = document.getElementById('calcTotal');
  const unitLabelEl = document.getElementById('calcUnitLabel');
  const basePriceEl = document.getElementById('calcBasePrice');
  const wifiPriceEl = document.getElementById('calcWifiPrice');
  const enquireBtn = document.getElementById('calcEnquireBtn');

  if (!unitButtons.length || !wifiToggle || !totalEl) return;

  let selectedUnit = 'Wooden Building';
  let basePrice = SITE_CONFIG.units[selectedUnit].monthlyRent;

  const updateSummary = () => {
    const includeWifi = wifiToggle.checked;
    const total = basePrice + (includeWifi ? SITE_CONFIG.wifiMonthlyFee : 0);

    totalEl.textContent = formatRupiah(total);
    unitLabelEl.textContent = localizeUnitName(selectedUnit);
    basePriceEl.textContent = formatRupiah(basePrice);
    wifiPriceEl.textContent = includeWifi
      ? formatRupiah(SITE_CONFIG.wifiMonthlyFee)
      : t('estWifiOff');
  };

  unitButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedUnit = btn.getAttribute('data-calc-unit');
      basePrice = Number(btn.getAttribute('data-calc-price'));
      unitButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-selected', active);
        other.setAttribute('aria-pressed', String(active));
      });
      updateSummary();
    });
  });

  wifiToggle.addEventListener('change', updateSummary);
  enquireBtn?.addEventListener('click', () => {
    applyEnquirySelection(selectedUnit, wifiToggle.checked);
  });
  document.addEventListener('lang:changed', updateSummary);

  updateSummary();
}

function applyEnquirySelection(unitName, wifiChecked = null) {
  const unitSelect = document.getElementById('enquiryUnit');
  const wifiInput = document.getElementById('enquiryWifi');
  const contactSection = document.getElementById('contact');

  if (unitSelect && unitName) unitSelect.value = unitName;
  if (wifiInput && typeof wifiChecked === 'boolean') wifiInput.checked = wifiChecked;

  document.dispatchEvent(new CustomEvent('enquiry:updated'));
  contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initRentalCardButtons() {
  document.querySelectorAll('[data-select-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyEnquirySelection(btn.getAttribute('data-select-unit'));
    });
  });
}

function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  const nameInput = document.getElementById('enquiryName');
  const unitSelect = document.getElementById('enquiryUnit');
  const wifiInput = document.getElementById('enquiryWifi');
  const noteInput = document.getElementById('enquiryNote');
  const preview = document.getElementById('messagePreview');
  const copyBtn = document.getElementById('copyMessageBtn');
  const feedback = document.getElementById('formFeedback');

  if (!form || !preview) return;

  const getCurrentMessage = () =>
    buildEnquiryMessage({
      name: nameInput.value.trim(),
      unit: unitSelect.value,
      wifi: wifiInput.checked,
      note: noteInput.value.trim(),
    });

  const renderPreview = () => {
    preview.textContent = getCurrentMessage();
  };

  [nameInput, unitSelect, wifiInput, noteInput].forEach((el) => {
    el.addEventListener('input', renderPreview);
    el.addEventListener('change', renderPreview);
  });

  document.addEventListener('enquiry:updated', renderPreview);
  document.addEventListener('lang:changed', () => {
    renderPreview();
    feedback.textContent = '';
  });
  renderPreview();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = t('waOpening');
    window.open(buildWhatsAppUrl(getCurrentMessage()), '_blank', 'noopener,noreferrer');
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getCurrentMessage());
      feedback.textContent = t('msgCopied');
    } catch {
      feedback.textContent = t('msgCopyFail');
    }
  });
}

function initLocationControls() {
  const copyBtn = document.getElementById('copyLocationBtn');
  const feedback = document.getElementById('locationFeedback');
  const mapsLink = document.getElementById('googleMapsLink');

  if (mapsLink) mapsLink.href = SITE_CONFIG.googleMapsUrl;

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(
        `${SITE_CONFIG.propertyName}, ${SITE_CONFIG.location}\n${SITE_CONFIG.googleMapsUrl}`
      );
      feedback.textContent = t('locCopied');
    } catch {
      feedback.textContent = SITE_CONFIG.location;
    }
  });

  document.addEventListener('lang:changed', () => {
    feedback.textContent = '';
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const photos = SITE_CONFIG.photos;

  let currentIndex = 0;
  let lastTrigger = null;

  const renderSlide = (index) => {
    currentIndex = (index + photos.length) % photos.length;
    const item = photos[currentIndex];
    img.src = item.src;
    img.alt = item.alt[currentLang];
    caption.textContent = item.caption[currentLang];
    counter.textContent = `${currentIndex + 1} / ${photos.length}`;
  };

  const open = (index, trigger) => {
    lastTrigger = trigger || null;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close')?.focus();
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-lightbox-index'));
      open(Number.isNaN(idx) ? 0 : idx, trigger);
    });
  });

  prevBtn?.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => renderSlide(currentIndex + 1));

  lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (event.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });

  document.addEventListener('lang:changed', () => {
    if (!lightbox.hidden) renderSlide(currentIndex);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initLanguageSwitch();
  initHeaderAndNav();
  initCostEstimator();
  initRentalCardButtons();
  initEnquiryForm();
  initLocationControls();
  initLightbox();
  applyLanguage(currentLang);
});
