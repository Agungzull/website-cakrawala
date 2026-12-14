(() => {
  const layout = document.getElementById('payment-demo-layout');
  const empty = document.getElementById('payment-demo-empty');
  if (!layout || !empty) return;

  const fields = {
    order: document.getElementById('payment-order-id'),
    amount: document.getElementById('payment-amount'),
    packageName: document.getElementById('payment-package-name'),
    packageDescription: document.getElementById('payment-package-description'),
    student: document.getElementById('payment-student-name'),
    parent: document.getElementById('payment-parent-name'),
    mode: document.getElementById('payment-mode'),
    level: document.getElementById('payment-level'),
    duration: document.getElementById('payment-duration'),
    statusLabel: document.getElementById('payment-status-label'),
    statusMessage: document.getElementById('payment-status-message'),
    whatsapp: document.getElementById('payment-whatsapp'),
    paymentWhatsapp: document.getElementById('payment-proof-whatsapp')
  };

  const levelLabels = {
    'pre-school': 'Pre School / TK', sd: 'SD / MI', smp: 'SMP / MTs',
    sma: 'SMA / SMK / MA', alumni: 'Gap year / Alumni', university: 'Perguruan Tinggi'
  };
  const durationLabels = {
    fleksibel: 'Fleksibel / konsultasi', '1-3-bulan': '1–3 bulan',
    '3-6-bulan': '3–6 bulan', 'lebih-6-bulan': 'Lebih dari 6 bulan'
  };

  let registration = null;
  try {
    registration = JSON.parse(sessionStorage.getItem('cakrawalaRegistrationSummary') || 'null');
  } catch (error) {
    registration = null;
  }

  if (!registration || !registration.orderId) {
    layout.hidden = true;
    empty.hidden = false;
    return;
  }

  layout.hidden = false;
  empty.hidden = true;
  fields.order.textContent = registration.orderId;
  fields.amount.textContent = registration.priceFormatted || 'Dikonfirmasi admin';
  fields.packageName.textContent = registration.packageName || 'Program Cakrawala';
  fields.packageDescription.textContent = registration.packageDescription || 'Tim Cakrawala akan mengonfirmasi detail program.';
  fields.student.textContent = registration.studentName || '-';
  fields.parent.textContent = registration.parentName || '-';
  fields.mode.textContent = registration.mode === 'online' ? 'Online' : registration.mode === 'offline' ? 'Offline / Tatap muka' : '-';
  fields.level.textContent = levelLabels[registration.level] || '-';
  fields.duration.textContent = durationLabels[registration.duration] || 'Fleksibel';
  fields.statusLabel.textContent = 'Menunggu konfirmasi nominal dari admin';

  fields.whatsapp.href = `https://wa.me/6281324868790?text=${encodeURIComponent(
    registration.whatsappMessage || `Halo Admin Cakrawala, saya ingin konfirmasi pendaftaran ${registration.orderId}.`
  )}`;
  fields.paymentWhatsapp.href = `https://wa.me/6281324868790?text=${encodeURIComponent(
    `Halo Admin Cakrawala, saya sudah melakukan pembayaran QRIS untuk pendaftaran ${registration.orderId}. Saya akan mengirimkan bukti pembayaran untuk diverifikasi.`
  )}`;
})();
