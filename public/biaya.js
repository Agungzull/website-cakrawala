(() => {
  'use strict';
  const LES_PRIVAT_PRICING = {
    jabodetabek: {
      label: 'Jabodetabek',
      note: 'Tarif wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi.',
      tiers: [
        {
          id: 'calistung',
          name: 'Calistung (Membaca, Menulis, Berhitung)',
          levelGroup: 'pre-school',
          prices: { 8: 1000000, 12: 1500000, 48: 6000000, 96: 12000000 }
        },
        {
          id: 'sd-1-3',
          name: 'SD Kelas 1–3',
          levelGroup: 'sd',
          prices: { 8: 1080000, 12: 1620000, 48: 6480000, 96: 12960000 }
        },
        {
          id: 'sd-4-5',
          name: 'SD Kelas 4–5',
          levelGroup: 'sd',
          prices: { 8: 1120000, 12: 1680000, 48: 6720000, 96: 13440000 }
        },
        {
          id: 'sd-6-tka',
          name: 'SD Kelas 6 + Persiapan TKA',
          levelGroup: 'sd',
          prices: { 8: 1200000, 12: 1800000, 48: 7200000, 96: 14400000 }
        },
        {
          id: 'smp-7-8',
          name: 'SMP Kelas 7–8',
          levelGroup: 'smp',
          prices: { 8: 1320000, 12: 1980000, 48: 7920000, 96: 15840000 }
        },
        {
          id: 'smp-9-tka',
          name: 'SMP Kelas 9 + Persiapan TKA',
          levelGroup: 'smp',
          prices: { 8: 1360000, 12: 2040000, 48: 8160000, 96: 16320000 }
        },
        {
          id: 'sma-10-11',
          name: 'SMA Kelas 10–11',
          levelGroup: 'sma',
          prices: { 8: 1400000, 12: 2100000, 48: 8400000, 96: 16800000 }
        },
        {
          id: 'sma-12-tka',
          name: 'SMA Kelas 12 + Persiapan TKA',
          levelGroup: 'sma',
          prices: { 8: 1480000, 12: 2220000, 48: 8880000, 96: 17760000 }
        }
      ]
    },
    'luar-jabodetabek': {
      label: 'Luar Jabodetabek',
      note: 'Untuk jenjang SMP Kelas 9 – SMA Kelas 12 luar Jabodetabek, rincian biaya dikonfirmasi langsung oleh admin.',
      tiers: [
        {
          id: 'calistung',
          name: 'Calistung (Membaca, Menulis, Berhitung)',
          levelGroup: 'pre-school',
          prices: { 8: 440000, 12: 660000, 48: 2640000, 96: 5280000 }
        },
        {
          id: 'sd-1-3',
          name: 'SD Kelas 1–3',
          levelGroup: 'sd',
          prices: { 8: 520000, 12: 780000, 48: 3120000, 96: 6240000 }
        },
        {
          id: 'sd-4-5',
          name: 'SD Kelas 4–5',
          levelGroup: 'sd',
          prices: { 8: 560000, 12: 840000, 48: 3360000, 96: 6720000 }
        },
        {
          id: 'sd-6-tka',
          name: 'SD Kelas 6 + Persiapan TKA',
          levelGroup: 'sd',
          prices: { 8: 600000, 12: 900000, 48: 3600000, 96: 7200000 }
        },
        {
          id: 'smp-7-8',
          name: 'SMP Kelas 7–8',
          levelGroup: 'smp',
          prices: { 8: 720000, 12: 1080000, 48: 4320000, 96: 6720000 },
          note96: 'Nominal 96x sesuai daftar tim; konfirmasi kembali saat pendaftaran.'
        },
        {
          id: 'smp-9-tka',
          name: 'SMP Kelas 9 + Persiapan TKA',
          levelGroup: 'smp',
          prices: {}
        },
        {
          id: 'sma-10-11',
          name: 'SMA Kelas 10–11',
          levelGroup: 'sma',
          prices: {}
        },
        {
          id: 'sma-12-tka',
          name: 'SMA Kelas 12 + Persiapan TKA',
          levelGroup: 'sma',
          prices: {}
        }
      ]
    }
  };

  const SESSION_OPTIONS = [
    { count: 8, label: '8x Pertemuan', discountInfo: '' },
    { count: 12, label: '12x Pertemuan', discountInfo: '' },
    { count: 48, label: '48x Pertemuan', discountInfo: 'Info diskon 5% (nominal belum dikurangi diskon)' },
    { count: 96, label: '96x Pertemuan', discountInfo: 'Info diskon 10% (nominal belum dikurangi diskon)' }
  ];

  const PROGRAMS = [
    {
      id: 'les-privat',
      badge: 'PALING DIMINATI',
      title: 'Les Privat Personal',
      subtitle: '1-on-1 bersama tutor terkurasi + laporan perkembangan rutin.',
      description: 'Program pembelajaran privat yang disesuaikan dengan jenjang siswa, mulai dari Calistung hingga persiapan TKA SD, SMP, dan SMA.',
      modes: ['offline', 'online'],
      levels: ['pre-school', 'sd', 'smp', 'sma'],
      features: [
        'Tersedia untuk wilayah Jabodetabek & Luar Jabodetabek',
        'Pilihan paket 8x, 12x, 48x (diskon 5%), dan 96x (diskon 10%)',
        'Asisten pendidikan pribadi untuk memantau progres belajar'
      ],
      hasInteractivePricing: true
    },
    {
      id: 'bimbel',
      badge: 'REGULER & INTENSIF',
      title: 'Bimbel Pintar Cakrawala',
      subtitle: 'Bimbingan belajar terarah selaras kurikulum sekolah.',
      description: 'Pendampingan materi harian, penguatan konsep, persiapan ulangan harian, PTS/PAS, hingga evaluasi berkala.',
      modes: ['offline', 'online'],
      levels: ['sd', 'smp', 'sma'],
      features: [
        'Modul belajar terstruktur sesuai Kurikulum Merdeka & Nasional',
        'Evaluasi & tryout berkala untuk mengukur pemahaman',
        'Tersedia kelas kelompok kecil maupun tatap muka/online'
      ],
      priceLabel: 'Dikonfirmasi admin',
      priceNote: 'Biaya menyesuaikan jenjang, jumlah siswa, dan frekuensi pertemuan.'
    },
    {
      id: 'bahasa',
      badge: 'BAHASA & INTERNASIONAL',
      title: 'English & International Course',
      subtitle: 'Penguasaan bahasa Inggris aktif & kurikulum internasional.',
      description: 'Program bahasa Inggris komunikatif (speaking, grammar, academic English) serta pendampingan sekolah kurikulum internasional.',
      modes: ['offline', 'online'],
      levels: ['pre-school', 'sd', 'smp', 'sma', 'university'],
      features: [
        'Fokus pada kepercayaan diri berbicara & pemahaman akademik',
        'Mendukung silabus Cambridge / IB / sekolah internasional',
        'Jadwal fleksibel secara online maupun tatap muka'
      ],
      priceLabel: 'Dikonfirmasi admin',
      priceNote: 'Biaya disesuaikan dengan level kemampuan dan target belajar.'
    },
    {
      id: 'seleksi',
      badge: 'FOKUS LOLOS SELEKSI',
      title: 'Persiapan PTN & Kedinasan',
      subtitle: 'Strategi intensif UTBK-SNBT, Ujian Mandiri, dan Kedinasan.',
      description: 'Program persiapan terarah untuk menembus PTN impian dan sekolah kedinasan melalui bedah soal, strategi SKD/TPS, dan tryout rutin.',
      modes: ['offline', 'online'],
      levels: ['sma', 'alumni'],
      features: [
        'Pendalaman TPS, Literasi, Penalaran Matematika, dan SKD',
        'Tryout berkala lengkap dengan analisis peluang kelulusan',
        'Dibimbing pengajar lulusan TOP PTN & mentor berpengalaman'
      ],
      priceLabel: 'Dikonfirmasi admin',
      priceNote: 'Tersedia kelas reguler maupun program intensif/camp.'
    },
    {
      id: 'khusus',
      badge: 'CUSTOM PROGRAM',
      title: 'Program Khusus Cakrawala',
      subtitle: 'Pendampingan belajar yang dirancang khusus sesuai kebutuhan.',
      description: 'Solusi fleksibel untuk persiapan olimpiade, pendampingan mahasiswa, akselerasi materi tertentu, atau kebutuhan belajar spesifik.',
      modes: ['offline', 'online'],
      levels: ['pre-school', 'sd', 'smp', 'sma', 'alumni', 'university'],
      features: [
        'Silabus dan target pertemuan disusun khusus bersama tim akademik',
        'Cocok untuk persiapan lomba, tugas akhir, atau kelas khusus',
        'Konsultasi pemetaan kebutuhan sebelum kelas dimulai'
      ],
      priceLabel: 'Dikonfirmasi admin',
      priceNote: 'Nominal ditentukan setelah konsultasi target dan durasi belajar.'
    }
  ];

  const formatRupiah = (amount) =>
    Number.isFinite(amount)
      ? new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
      }).format(amount)
      : 'Dikonfirmasi admin';

  function injectStyles() {
    if (document.getElementById('ckw-pricing-styles')) return;
    const style = document.createElement('style');
    style.id = 'ckw-pricing-styles';
    style.textContent = `
      .ckw-pkg-card {
        background: #fff;
        border: 1px solid #e5ebf5;
        border-radius: 18px;
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-shadow: 0 10px 30px rgba(14, 38, 91, .05);
        transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
      }
      .ckw-pkg-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 18px 42px rgba(14, 38, 91, .09);
      }
      .ckw-pkg-card.is-featured {
        grid-column: 1 / -1;
        border: 1.5px solid #bfd2ff;
        background: linear-gradient(180deg, #ffffff 0%, #f9fbff 100%);
      }
      .ckw-pkg-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .ckw-pkg-badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--blue-soft, #edf2ff);
        color: var(--blue, #0037b0);
        font: 700 10px var(--heading, sans-serif);
        letter-spacing: .6px;
        text-transform: uppercase;
      }
      .ckw-pkg-card.is-featured .ckw-pkg-badge {
        background: #fff1ea;
        color: var(--orange, #fd651e);
      }
      .ckw-pkg-modes {
        font-size: 11px;
        font-weight: 600;
        color: var(--muted, #64748b);
      }
      .ckw-pkg-title {
        margin: 0;
        font: 800 20px/1.25 var(--heading, sans-serif);
        color: var(--ink, #0b1c30);
      }
      .ckw-pkg-subtitle {
        margin: -6px 0 0;
        font-size: 13px;
        font-weight: 600;
        color: var(--blue, #0037b0);
      }
      .ckw-pkg-desc {
        margin: 0;
        font-size: 13px;
        color: var(--muted, #64748b);
        line-height: 1.65;
      }
      .ckw-pkg-features {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        gap: 8px;
      }
      .ckw-pkg-features li {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 12.5px;
        color: #334155;
      }
      .ckw-pkg-features li i {
        color: #16a34a;
        font-size: 16px;
        margin-top: 1px;
        flex-shrink: 0;
      }
      .ckw-privat-config {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        padding: 16px;
        border-radius: 14px;
        background: #f1f5ff;
        border: 1px solid #dbe6ff;
      }
      .ckw-privat-field {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .ckw-privat-field label {
        font: 700 11px var(--heading, sans-serif);
        color: var(--ink, #0b1c30);
      }
      .ckw-privat-field select {
        width: 100%;
        min-height: 40px;
        padding: 8px 11px;
        border-radius: 10px;
        border: 1px solid #cbd7f1;
        background: #fff;
        color: var(--ink, #0b1c30);
        font: 500 13px var(--body, sans-serif);
      }
      .ckw-privat-price-box {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding: 14px 16px;
        border-radius: 12px;
        background: #fff;
        border: 1px solid #e2e8f0;
      }
      .ckw-price-label {
        display: block;
        font-size: 11px;
        color: var(--muted, #64748b);
      }
      .ckw-price-value {
        font: 800 22px/1.2 var(--heading, sans-serif);
        color: var(--blue, #0037b0);
      }
      .ckw-price-note {
        margin: 4px 0 0;
        font-size: 11.5px;
        color: #475569;
      }
      .ckw-discount-pill {
        display: inline-block;
        margin-top: 5px;
        padding: 3px 9px;
        border-radius: 6px;
        background: #ecfdf5;
        color: #047857;
        font-size: 11px;
        font-weight: 600;
      }
      .ckw-pkg-footer {
        margin-top: auto;
        padding-top: 12px;
        border-top: 1px solid #eef2f8;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ckw-table-modal {
        position: fixed;
        inset: 0;
        z-index: 1250;
        background: rgba(11, 28, 48, .75);
        backdrop-filter: blur(3px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .ckw-table-modal[hidden] { display: none; }
      .ckw-table-dialog {
        width: 100%;
        max-width: 820px;
        max-height: 88vh;
        background: #fff;
        border-radius: 18px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 24px 60px rgba(0, 0, 0, .25);
      }
      .ckw-table-head {
        padding: 16px 20px;
        border-bottom: 1px solid #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .ckw-table-head h3 {
        margin: 0;
        font: 800 17px var(--heading, sans-serif);
      }
      .ckw-table-body {
        padding: 18px 20px;
        overflow-y: auto;
        display: grid;
        gap: 20px;
      }
      .ckw-price-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12.5px;
      }
      .ckw-price-table th,
      .ckw-price-table td {
        padding: 9px 10px;
        border: 1px solid #e2e8f0;
        text-align: left;
      }
      .ckw-price-table th {
        background: #f1f5ff;
        color: var(--ink, #0b1c30);
        font-family: var(--heading, sans-serif);
      }
      .ckw-price-table td:not(:first-child) {
        font-weight: 600;
        white-space: nowrap;
      }
      @media (max-width: 760px) {
        .ckw-privat-config { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectStyles();

    const grid = document.getElementById('package-grid');
    const countEl = document.getElementById('package-count');
    const noteEl = document.getElementById('package-result-note');
    const filterForm = document.getElementById('pricing-filter');
    if (!grid) return;

    const filterMode = document.getElementById('filter-mode');
    const filterLevel = document.getElementById('filter-level');
    const filterProgram = document.getElementById('filter-program');
    const filterCurriculum = document.getElementById('filter-curriculum');
    const filterGrade = document.getElementById('filter-grade');
    const filterStudents = document.getElementById('filter-students');
    const filterDuration = document.getElementById('filter-duration');
    const filterProvince = document.getElementById('filter-province');
    const filterCity = document.getElementById('filter-city');

    // State khusus kalkulator Les Privat Personal
    const privatState = {
      region: 'jabodetabek',
      tierId: 'calistung',
      sessions: 8
    };

    // Baca query param awal (misal biaya.html?program=bimbel)
    const params = new URLSearchParams(window.location.search);
    if (params.get('program') && filterProgram) {
      filterProgram.value = params.get('program');
    }

    function detectRegionFromFilter() {
      const text = `${filterProvince?.value || ''} ${filterCity?.value || ''}`.toLowerCase();
      if (!text.trim()) return;
      const isJabodetabek = /(jakarta|bogor|depok|tangerang|bekasi)/.test(text);
      privatState.region = isJabodetabek ? 'jabodetabek' : 'luar-jabodetabek';
    }

    function syncTierFromLevelFilter() {
      const lvl = filterLevel?.value || '';
      const regionTiers = LES_PRIVAT_PRICING[privatState.region].tiers;
      const match = regionTiers.find((t) => t.levelGroup === lvl);
      if (match) {
        privatState.tierId = match.id;
      } else if (!regionTiers.some((t) => t.id === privatState.tierId)) {
        privatState.tierId = regionTiers[0].id;
      }
    }

    function getCurrentPrivatSelection() {
      const regionData = LES_PRIVAT_PRICING[privatState.region] || LES_PRIVAT_PRICING.jabodetabek;
      let tier = regionData.tiers.find((t) => t.id === privatState.tierId);
      if (!tier) {
        tier = regionData.tiers[0];
        privatState.tierId = tier.id;
      }
      const sessions = Number(privatState.sessions) || 8;
      const amount = Number.isFinite(tier.prices[sessions]) ? tier.prices[sessions] : null;
      const sessionMeta = SESSION_OPTIONS.find((s) => s.count === sessions) || SESSION_OPTIONS[0];
      return {
        regionKey: privatState.region,
        regionLabel: regionData.label,
        regionNote: regionData.note,
        tier,
        sessions,
        amount,
        amountFormatted: formatRupiah(amount),
        discountInfo: sessionMeta.discountInfo,
        extraNote: sessions === 96 && tier.note96 ? tier.note96 : ''
      };
    }

    function goToRegistration(program) {
      const selectedMode = filterMode?.value || '';
      const selectedLevel = filterLevel?.value || '';
      const selectedDuration = filterDuration?.value || 'fleksibel';

      let payload = {
        packageId: program.id,
        packageName: program.title,
        packageDescription: program.description,
        price: null,
        priceFormatted: 'Dikonfirmasi tim Cakrawala',
        mode: selectedMode,
        level: selectedLevel,
        duration: selectedDuration,
        curriculum: filterCurriculum?.value || '',
        grade: filterGrade?.value.trim() || '',
        studentCount: filterStudents?.value || '1',
        province: filterProvince?.value.trim() || '',
        city: filterCity?.value.trim() || ''
      };

      if (program.hasInteractivePricing) {
        const sel = getCurrentPrivatSelection();
        payload.packageName = `Les Privat Personal — ${sel.tier.name} (${sel.regionLabel}, ${sel.sessions}x Pertemuan)`;
        payload.packageDescription = `Les Privat Personal wilayah ${sel.regionLabel} jenjang ${sel.tier.name} untuk paket ${sel.sessions}x pertemuan.${sel.discountInfo ? ' ' + sel.discountInfo + '.' : ''}`;
        payload.price = sel.amount;
        payload.priceFormatted = sel.amountFormatted;
        payload.region = sel.regionKey;
        payload.tierId = sel.tier.id;
        payload.sessions = sel.sessions;
        if (!payload.level) {
          payload.level = sel.tier.levelGroup;
        }
      }

      try {
        localStorage.setItem('cakrawalaSelectedPackage', JSON.stringify(payload));
      } catch (e) {
        // Abaikan jika storage penuh
      }

      const nextUrl = new URL('pendaftaran.html', window.location.href);
      nextUrl.searchParams.set('package', payload.packageId);
      if (payload.region) nextUrl.searchParams.set('region', payload.region);
      if (payload.tierId) nextUrl.searchParams.set('tier', payload.tierId);
      if (payload.sessions) nextUrl.searchParams.set('sessions', String(payload.sessions));
      window.location.href = nextUrl.toString();
    }

    function openFullPriceTableModal() {
      let modal = document.getElementById('ckw-table-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'ckw-table-modal';
        modal.className = 'ckw-table-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = `
          <div class="ckw-table-dialog">
            <div class="ckw-table-head">
              <h3>Daftar Harga Les Privat Personal Cakrawala EduCentre</h3>
              <button type="button" class="doc-modal-close" id="ckw-close-table" aria-label="Tutup">✕</button>
            </div>
            <div class="ckw-table-body">
              <div>
                <h4 style="margin:0 0 8px;">1. Wilayah Jabodetabek</h4>
                <div style="overflow-x:auto;">
                  <table class="ckw-price-table">
                    <thead>
                      <tr><th>Jenjang / Program</th><th>8x</th><th>12x</th><th>48x</th><th>96x</th></tr>
                    </thead>
                    <tbody>
                      ${LES_PRIVAT_PRICING.jabodetabek.tiers.map((t) => `
                        <tr>
                          <td>${t.name}</td>
                          <td>${formatRupiah(t.prices[8])}</td>
                          <td>${formatRupiah(t.prices[12])}</td>
                          <td>${formatRupiah(t.prices[48])}</td>
                          <td>${formatRupiah(t.prices[96])}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h4 style="margin:0 0 8px;">2. Wilayah Luar Jabodetabek</h4>
                <div style="overflow-x:auto;">
                  <table class="ckw-price-table">
                    <thead>
                      <tr><th>Jenjang / Program</th><th>8x</th><th>12x</th><th>48x</th><th>96x</th></tr>
                    </thead>
                    <tbody>
                      ${LES_PRIVAT_PRICING['luar-jabodetabek'].tiers.map((t) => `
                        <tr>
                          <td>${t.name}</td>
                          <td>${formatRupiah(t.prices[8])}</td>
                          <td>${formatRupiah(t.prices[12])}</td>
                          <td>${formatRupiah(t.prices[48])}</td>
                          <td>${formatRupiah(t.prices[96])}${t.note96 ? ' *' : ''}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
              <div style="font-size:12px; color:#475569; background:#f8fafc; padding:12px; border-radius:10px; border:1px solid #e2e8f0;">
                <strong>Catatan Tim:</strong><br>
                • Paket <strong>48x</strong>: diskon 5% | Paket <strong>96x</strong>: diskon 10% (nominal pada tabel di atas belum dikurangi diskon).<br>
                • * Nominal 96x SMP Kelas 7–8 Luar Jabodetabek (Rp6.720.000) mengikuti catatan tim dan akan dikonfirmasi kembali saat pendaftaran.<br>
                • Untuk jenjang SMP Kelas 9 – SMA Kelas 12 Luar Jabodetabek, biaya dikonfirmasi langsung oleh admin.
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        modal.querySelector('#ckw-close-table').addEventListener('click', () => {
          modal.hidden = true;
        });
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.hidden = true;
        });
      }
      modal.hidden = false;
    }

    function renderPackages() {
      const modeVal = filterMode?.value || '';
      const levelVal = filterLevel?.value || '';
      const progVal = filterProgram?.value || '';

      const filtered = PROGRAMS.filter((prog) => {
        if (progVal && prog.id !== progVal) return false;
        if (modeVal && !prog.modes.includes(modeVal)) return false;
        if (levelVal && !prog.levels.includes(levelVal)) return false;
        return true;
      });

      if (countEl) {
        countEl.textContent = `${filtered.length} program`;
      }
      if (noteEl) {
        noteEl.textContent =
          filtered.length > 0
            ? 'Pilih program dan sesuaikan jenjang/pertemuan untuk melanjutkan pendaftaran.'
            : 'Tidak ada program yang persis cocok dengan kombinasi filter. Coba reset pilihan filter.';
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="ckw-pkg-card" style="grid-column:1/-1; text-align:center; align-items:center;">
            <h3 class="ckw-pkg-title">Program tidak ditemukan</h3>
            <p class="ckw-pkg-desc">Silakan ubah filter jenjang/program atau klik tombol di bawah untuk menampilkan seluruh program Cakrawala.</p>
            <button type="button" class="button button-primary" id="ckw-reset-empty">Tampilkan Semua 5 Program</button>
          </div>
        `;
        grid.querySelector('#ckw-reset-empty')?.addEventListener('click', () => {
          filterForm?.reset();
          renderPackages();
        });
        return;
      }

      grid.innerHTML = '';
      filtered.forEach((program) => {
        const card = document.createElement('article');
        card.className = `ckw-pkg-card${program.hasInteractivePricing ? ' is-featured' : ''}`;

        if (program.hasInteractivePricing) {
          const sel = getCurrentPrivatSelection();
          const regionTiers = LES_PRIVAT_PRICING[privatState.region].tiers;

          card.innerHTML = `
            <div class="ckw-pkg-top">
              <span class="ckw-pkg-badge">${program.badge}</span>
              <span class="ckw-pkg-modes"><i class="bx bx-laptop"></i> Online &amp; Offline</span>
            </div>
            <div>
              <h3 class="ckw-pkg-title">${program.title}</h3>
              <p class="ckw-pkg-subtitle">${program.subtitle}</p>
            </div>
            <p class="ckw-pkg-desc">${program.description}</p>
            <ul class="ckw-pkg-features">
              ${program.features.map((f) => `<li><i class="bx bx-check-circle"></i><span>${f}</span></li>`).join('')}
            </ul>

            <div class="ckw-privat-config">
              <div class="ckw-privat-field">
                <label for="ckw-privat-region">1. Pilih Wilayah</label>
                <select id="ckw-privat-region">
                  <option value="jabodetabek" ${privatState.region === 'jabodetabek' ? 'selected' : ''}>Jabodetabek</option>
                  <option value="luar-jabodetabek" ${privatState.region === 'luar-jabodetabek' ? 'selected' : ''}>Luar Jabodetabek</option>
                </select>
              </div>
              <div class="ckw-privat-field">
                <label for="ckw-privat-tier">2. Pilih Jenjang / Kategori</label>
                <select id="ckw-privat-tier">
                  ${regionTiers.map((t) => `<option value="${t.id}" ${t.id === sel.tier.id ? 'selected' : ''}>${t.name}</option>`).join('')}
                </select>
              </div>
              <div class="ckw-privat-field">
                <label for="ckw-privat-sessions">3. Paket Pertemuan</label>
                <select id="ckw-privat-sessions">
                  ${SESSION_OPTIONS.map((s) => `<option value="${s.count}" ${s.count === sel.sessions ? 'selected' : ''}>${s.label}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="ckw-privat-price-box">
              <div>
                <span class="ckw-price-label">Estimasi biaya (${sel.regionLabel} • ${sel.tier.name} • ${sel.sessions}x)</span>
                <div class="ckw-price-value">${sel.amountFormatted}</div>
                ${sel.discountInfo ? `<span class="ckw-discount-pill"><i class="bx bx-purchase-tag"></i> ${sel.discountInfo}</span>` : ''}
                <p class="ckw-price-note">${sel.extraNote || sel.regionNote}</p>
              </div>
              <button type="button" class="button button-outline button-small" id="ckw-open-table">
                <i class="bx bx-table"></i> Lihat Tabel Harga Lengkap
              </button>
            </div>

            <div class="ckw-pkg-footer">
              <span style="font-size:12px; color:var(--muted);">Nominal final &amp; potongan diskon dikonfirmasi tim sebelum pembayaran.</span>
              <button type="button" class="button button-primary" data-select-program="${program.id}">
                Daftar Les Privat Ini <i class="bx bx-right-arrow-alt"></i>
              </button>
            </div>
          `;

          card.querySelector('#ckw-privat-region').addEventListener('change', (e) => {
            privatState.region = e.target.value;
            syncTierFromLevelFilter();
            renderPackages();
          });

          card.querySelector('#ckw-privat-tier').addEventListener('change', (e) => {
            privatState.tierId = e.target.value;
            renderPackages();
          });

          card.querySelector('#ckw-privat-sessions').addEventListener('change', (e) => {
            privatState.sessions = Number(e.target.value);
            renderPackages();
          });

          card.querySelector('#ckw-open-table').addEventListener('click', openFullPriceTableModal);
        } else {
          card.innerHTML = `
            <div class="ckw-pkg-top">
              <span class="ckw-pkg-badge">${program.badge}</span>
              <span class="ckw-pkg-modes"><i class="bx bx-laptop"></i> Online &amp; Offline</span>
            </div>
            <div>
              <h3 class="ckw-pkg-title">${program.title}</h3>
              <p class="ckw-pkg-subtitle">${program.subtitle}</p>
            </div>
            <p class="ckw-pkg-desc">${program.description}</p>
            <ul class="ckw-pkg-features">
              ${program.features.map((f) => `<li><i class="bx bx-check-circle"></i><span>${f}</span></li>`).join('')}
            </ul>
            <div class="ckw-pkg-footer">
              <div>
                <span class="ckw-price-label">Biaya program</span>
                <strong style="font-size:14px; color:var(--ink);">${program.priceLabel}</strong>
                <p class="ckw-price-note">${program.priceNote}</p>
              </div>
              <button type="button" class="button button-primary" data-select-program="${program.id}">
                Pilih Program <i class="bx bx-right-arrow-alt"></i>
              </button>
            </div>
          `;
        }

        card.querySelector('[data-select-program]').addEventListener('click', () => {
          goToRegistration(program);
        });

        grid.appendChild(card);
      });
    }

    filterForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      detectRegionFromFilter();
      syncTierFromLevelFilter();
      renderPackages();
    });

    filterForm?.addEventListener('reset', () => {
      setTimeout(() => {
        privatState.region = 'jabodetabek';
        privatState.tierId = 'calistung';
        privatState.sessions = 8;
        renderPackages();
      }, 0);
    });

    renderPackages();
  });
})();