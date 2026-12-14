(() => {
  const LES_PRIVAT_PRICING = {
    jabodetabek: {
      label: 'Jabodetabek',
      tiers: [
        { id: 'calistung', name: 'Calistung (Membaca, Menulis, Berhitung)', levelGroup: 'pre-school', prices: { 8: 1000000, 12: 1500000, 48: 6000000, 96: 12000000 } },
        { id: 'sd-1-3', name: 'SD Kelas 1–3', levelGroup: 'sd', prices: { 8: 1080000, 12: 1620000, 48: 6480000, 96: 12960000 } },
        { id: 'sd-4-5', name: 'SD Kelas 4–5', levelGroup: 'sd', prices: { 8: 1120000, 12: 1680000, 48: 6720000, 96: 13440000 } },
        { id: 'sd-6-tka', name: 'SD Kelas 6 + Persiapan TKA', levelGroup: 'sd', prices: { 8: 1200000, 12: 1800000, 48: 7200000, 96: 14400000 } },
        { id: 'smp-7-8', name: 'SMP Kelas 7–8', levelGroup: 'smp', prices: { 8: 1320000, 12: 1980000, 48: 7920000, 96: 15840000 } },
        { id: 'smp-9-tka', name: 'SMP Kelas 9 + Persiapan TKA', levelGroup: 'smp', prices: { 8: 1360000, 12: 2040000, 48: 8160000, 96: 16320000 } },
        { id: 'sma-10-11', name: 'SMA Kelas 10–11', levelGroup: 'sma', prices: { 8: 1400000, 12: 2100000, 48: 8400000, 96: 16800000 } },
        { id: 'sma-12-tka', name: 'SMA Kelas 12 + Persiapan TKA', levelGroup: 'sma', prices: { 8: 1480000, 12: 2220000, 48: 8880000, 96: 17760000 } }
      ]
    },
    'luar-jabodetabek': {
      label: 'Luar Jabodetabek',
      tiers: [
        { id: 'calistung', name: 'Calistung (Membaca, Menulis, Berhitung)', levelGroup: 'pre-school', prices: { 8: 440000, 12: 660000, 48: 2640000, 96: 5280000 } },
        { id: 'sd-1-3', name: 'SD Kelas 1–3', levelGroup: 'sd', prices: { 8: 520000, 12: 780000, 48: 3120000, 96: 6240000 } },
        { id: 'sd-4-5', name: 'SD Kelas 4–5', levelGroup: 'sd', prices: { 8: 560000, 12: 840000, 48: 3360000, 96: 6720000 } },
        { id: 'sd-6-tka', name: 'SD Kelas 6 + Persiapan TKA', levelGroup: 'sd', prices: { 8: 600000, 12: 900000, 48: 3600000, 96: 7200000 } },
        { id: 'smp-7-8', name: 'SMP Kelas 7–8', levelGroup: 'smp', prices: { 8: 720000, 12: 1080000, 48: 4320000, 96: 6720000 } },
        { id: 'smp-9-tka', name: 'SMP Kelas 9 + Persiapan TKA', levelGroup: 'smp', prices: {} },
        { id: 'sma-10-11', name: 'SMA Kelas 10–11', levelGroup: 'sma', prices: {} },
        { id: 'sma-12-tka', name: 'SMA Kelas 12 + Persiapan TKA', levelGroup: 'sma', prices: {} }
      ]
    }
  };

  const BASE_PROGRAMS = {
    'les-privat': {
      name: 'Les Privat Personal',
      description: 'Pendampingan belajar privat 1-on-1 sesuai jenjang dan wilayah siswa.'
    },
    bimbel: {
      name: 'Bimbel Pintar Cakrawala',
      description: 'Bimbingan belajar terarah selaras kurikulum sekolah.'
    },
    bahasa: {
      name: 'English & International Course',
      description: 'Pembelajaran bahasa Inggris aktif dan kurikulum internasional.'
    },
    seleksi: {
      name: 'Persiapan PTN & Kedinasan',
      description: 'Persiapan intensif UTBK-SNBT, ujian mandiri PTN, dan sekolah kedinasan.'
    },
    khusus: {
      name: 'Program Khusus Cakrawala',
      description: 'Program pembelajaran khusus sesuai kebutuhan unik siswa.'
    }
  };

  const levelLabels = {
    'pre-school': 'Pre School / TK',
    sd: 'SD / MI',
    smp: 'SMP / MTs',
    sma: 'SMA / SMK / MA',
    alumni: 'Gap year / Alumni',
    university: 'Perguruan Tinggi'
  };

  const durationLabels = {
    fleksibel: 'Fleksibel / konsultasi',
    '1-3-bulan': '1–3 bulan',
    '3-6-bulan': '3–6 bulan',
    'lebih-6-bulan': 'Lebih dari 6 bulan'
  };

  const formatRupiah = (amount) =>
    Number.isFinite(amount)
      ? new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
      }).format(amount)
      : 'Dikonfirmasi admin';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const pkgSelect = document.getElementById('registration-package');
    if (!form || !pkgSelect) return;

    // Isi opsi 5 program utama
    Object.entries(BASE_PROGRAMS).forEach(([id, info]) => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = info.name;
      pkgSelect.appendChild(opt);
    });

    // Buat sub-pilihan khusus Les Privat Personal di bawah dropdown program
    const privatSubWrap = document.createElement('div');
    privatSubWrap.id = 'privat-sub-options';
    privatSubWrap.className = 'form-grid';
    privatSubWrap.style.gridColumn = '1 / -1';
    privatSubWrap.hidden = true;
    privatSubWrap.innerHTML = `
      <label class="field">
        <span>Wilayah Les Privat <b>*</b></span>
        <select id="reg-privat-region" name="privatRegion">
          <option value="jabodetabek">Jabodetabek</option>
          <option value="luar-jabodetabek">Luar Jabodetabek</option>
        </select>
      </label>
      <label class="field">
        <span>Jenjang / Kategori Les Privat <b>*</b></span>
        <select id="reg-privat-tier" name="privatTier"></select>
      </label>
      <label class="field field-wide">
        <span>Paket Pertemuan <b>*</b></span>
        <select id="reg-privat-sessions" name="privatSessions">
          <option value="8">8x Pertemuan</option>
          <option value="12">12x Pertemuan</option>
          <option value="48">48x Pertemuan (Info diskon 5%)</option>
          <option value="96">96x Pertemuan (Info diskon 10%)</option>
        </select>
      </label>
    `;
    pkgSelect.closest('.field').insertAdjacentElement('afterend', privatSubWrap);

    const regionSelect = document.getElementById('reg-privat-region');
    const tierSelect = document.getElementById('reg-privat-tier');
    const sessionsSelect = document.getElementById('reg-privat-sessions');

    function populateTiers(regionKey, preferredTierId) {
      const tiers = (LES_PRIVAT_PRICING[regionKey] || LES_PRIVAT_PRICING.jabodetabek).tiers;
      tierSelect.innerHTML = tiers
        .map((t) => `<option value="${t.id}">${t.name}</option>`)
        .join('');
      if (preferredTierId && tiers.some((t) => t.id === preferredTierId)) {
        tierSelect.value = preferredTierId;
      }
    }

    // Muat data pilihan dari halaman biaya.html (localStorage / URL query)
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem('cakrawalaSelectedPackage') || 'null');
    } catch (e) {
      saved = null;
    }

    const params = new URLSearchParams(window.location.search);
    const initialPkg = params.get('package') || saved?.packageId || 'les-privat';
    const initialRegion = params.get('region') || saved?.region || 'jabodetabek';
    const initialTier = params.get('tier') || saved?.tierId || 'calistung';
    const initialSessions = params.get('sessions') || String(saved?.sessions || '8');

    if (BASE_PROGRAMS[initialPkg]) {
      pkgSelect.value = initialPkg;
    }
    regionSelect.value = LES_PRIVAT_PRICING[initialRegion] ? initialRegion : 'jabodetabek';
    populateTiers(regionSelect.value, initialTier);
    sessionsSelect.value = initialSessions;

    if (saved) {
      if (saved.mode && form.elements.mode) form.elements.mode.value = saved.mode;
      if (saved.level && form.elements.level) form.elements.level.value = saved.level;
      if (saved.duration && form.elements.duration) form.elements.duration.value = saved.duration;
      if (saved.curriculum && form.elements.curriculum) form.elements.curriculum.value = saved.curriculum;
      if (saved.grade && form.elements.grade) form.elements.grade.value = saved.grade;
      if (saved.studentCount && form.elements.studentCount) form.elements.studentCount.value = saved.studentCount;
      if (saved.province && form.elements.province) form.elements.province.value = saved.province;
      if (saved.city && form.elements.city) form.elements.city.value = saved.city;
    }

    function getComputedSelection() {
      const pkgId = pkgSelect.value;
      const base = BASE_PROGRAMS[pkgId];
      if (!base) {
        return {
          packageId: '',
          packageName: 'Pilih program terlebih dahulu',
          packageDescription: 'Program yang dipilih akan tampil di sini.',
          price: null,
          priceFormatted: 'Dikonfirmasi tim Cakrawala'
        };
      }

      if (pkgId === 'les-privat') {
        const regKey = regionSelect.value;
        const regObj = LES_PRIVAT_PRICING[regKey] || LES_PRIVAT_PRICING.jabodetabek;
        const tierObj = regObj.tiers.find((t) => t.id === tierSelect.value) || regObj.tiers[0];
        const sessCount = Number(sessionsSelect.value) || 8;
        const amount = Number.isFinite(tierObj.prices[sessCount]) ? tierObj.prices[sessCount] : null;
        const discText =
          sessCount === 48
            ? ' (Info diskon 5%, nominal belum dikurangi diskon)'
            : sessCount === 96
              ? ' (Info diskon 10%, nominal belum dikurangi diskon)'
              : '';

        return {
          packageId: 'les-privat',
          packageName: `Les Privat Personal — ${tierObj.name} (${regObj.label}, ${sessCount}x)`,
          packageDescription: `Les Privat Personal wilayah ${regObj.label} jenjang ${tierObj.name} untuk paket ${sessCount}x pertemuan${discText}.`,
          price: amount,
          priceFormatted: formatRupiah(amount),
          region: regKey,
          tierId: tierObj.id,
          sessions: sessCount
        };
      }

      return {
        packageId: pkgId,
        packageName: base.name,
        packageDescription: base.description,
        price: null,
        priceFormatted: 'Dikonfirmasi tim Cakrawala'
      };
    }

    function updateSummary() {
      privatSubWrap.hidden = pkgSelect.value !== 'les-privat';
      const sel = getComputedSelection();

      document.getElementById('summary-package').textContent = sel.packageName;
      document.getElementById('summary-description').textContent = sel.packageDescription;
      document.getElementById('summary-price').textContent = sel.priceFormatted;

      const modeVal = form.elements.mode?.value;
      document.getElementById('summary-mode').textContent =
        modeVal === 'online' ? 'Online' : modeVal === 'offline' ? 'Offline / Tatap muka' : 'Belum dipilih';

      const levelVal = form.elements.level?.value;
      document.getElementById('summary-level').textContent = levelLabels[levelVal] || 'Belum dipilih';

      const durVal = form.elements.duration?.value;
      document.getElementById('summary-duration').textContent = durationLabels[durVal] || 'Fleksibel';
    }

    pkgSelect.addEventListener('change', updateSummary);
    regionSelect.addEventListener('change', () => {
      populateTiers(regionSelect.value, tierSelect.value);
      updateSummary();
    });
    tierSelect.addEventListener('change', updateSummary);
    sessionsSelect.addEventListener('change', updateSummary);
    form.elements.mode?.addEventListener('change', updateSummary);
    form.elements.level?.addEventListener('change', updateSummary);
    form.elements.duration?.addEventListener('change', updateSummary);

    updateSummary();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sel = getComputedSelection();
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const orderId = `CKW-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${randomCode}`;
      const registrationData = {
        orderId,
        packageId: sel.packageId,
        packageName: sel.packageName,
        packageDescription: sel.packageDescription,
        priceFormatted: sel.priceFormatted,
        privatRegion: sel.region || '',
        privatTierId: sel.tierId || '',
        privatSessions: sel.sessions || null,
        parentName: form.elements.parentName.value.trim(),
        parentPhone: form.elements.parentPhone.value.trim(),
        parentEmail: form.elements.parentEmail.value.trim(),
        studentName: form.elements.studentName.value.trim(),
        level: form.elements.level.value,
        grade: form.elements.grade.value.trim(),
        subject: form.elements.subject.value.trim(),
        mode: form.elements.mode.value,
        duration: form.elements.duration.value,
        studentCount: form.elements.studentCount.value,
        curriculum: form.elements.curriculum.value,
        province: form.elements.province.value.trim(),
        city: form.elements.city.value.trim(),
        schedule: form.elements.schedule.value.trim(),
        notes: form.elements.notes.value.trim(),
        consent: form.elements.consent.checked
      };

      const message = [
        'Halo Admin Cakrawala, saya ingin mendaftar program belajar.',
        '',
        `Nomor pendaftaran: ${orderId}`,
        '',
        'DATA ORANG TUA / WALI',
        `Nama: ${registrationData.parentName}`,
        `WhatsApp: ${registrationData.parentPhone}`,
        `Email: ${registrationData.parentEmail || '-'}`,
        '',
        'DATA SISWA',
        `Nama: ${registrationData.studentName}`,
        `Jenjang: ${levelLabels[registrationData.level] || '-'}`,
        `Kelas: ${registrationData.grade || '-'}`,
        `Fokus belajar: ${registrationData.subject || '-'}`,
        '',
        'DETAIL PROGRAM',
        `Program: ${registrationData.packageName}`,
        `Metode belajar: ${registrationData.mode === 'online' ? 'Online' : 'Offline / Tatap muka'}`,
        `Target durasi: ${durationLabels[registrationData.duration] || 'Fleksibel'}`,
        `Jumlah siswa: ${registrationData.studentCount}`,
        `Kurikulum: ${registrationData.curriculum || '-'}`,
        `Wilayah: ${[registrationData.province, registrationData.city].filter(Boolean).join(', ') || '-'}`,
        `Preferensi jadwal: ${registrationData.schedule || '-'}`,
        `Catatan kebutuhan: ${registrationData.notes || '-'}`,
        '',
        `Estimasi biaya pada website: ${registrationData.priceFormatted}`,
        'Mohon konfirmasi program dan nominal final sebelum saya melakukan pembayaran.'
      ].join('\n');

      const paymentSummary = {
        orderId,
        packageName: registrationData.packageName,
        packageDescription: registrationData.packageDescription,
        priceFormatted: registrationData.priceFormatted,
        studentName: registrationData.studentName,
        parentName: registrationData.parentName,
        mode: registrationData.mode,
        level: registrationData.level,
        duration: registrationData.duration,
        whatsappMessage: message
      };

      try {
        sessionStorage.setItem('cakrawalaRegistrationSummary', JSON.stringify(paymentSummary));
        localStorage.removeItem('cakrawalaPrototypePaymentStatus');
      } catch (error) {
        const errorBox = document.getElementById('registration-error');
        errorBox.textContent = 'Browser tidak dapat menyimpan ringkasan sesi. Aktifkan penyimpanan browser lalu coba lagi.';
        errorBox.hidden = false;
        return;
      }

      window.location.href = new URL('pembayaran.html', window.location.href).toString();
    });
  });
})();