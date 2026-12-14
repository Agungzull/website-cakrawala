/* =========================================================
   CAKRAWALA EDUCENTRE — CHATBOT + LIVE CHAT ADMIN (FRONTEND DEMO)
   Alur: quick topic -> chatbot answers -> Chat with admin CTA
         -> waiting notice -> admin accepts -> admin replies here.

   Demo sync uses localStorage + BroadcastChannel. It works in
   tabs of the SAME browser profile and EXACT same origin only.
   Demo only: admin inbox is limited to the same browser and origin.
   ========================================================= */
(() => {
  "use strict";

  const STORE_KEY = "cakrawala_livechat_demo_store_v1";
  const VISITOR_KEY = "cakrawala_livechat_demo_visitor_v1";
  const CHANNEL_NAME = "cakrawala_livechat_demo_channel_v1";

  const safeRead = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.warn("Live chat: gagal membaca penyimpanan demo.", error);
      return [];
    }
  };

  const makeId = (prefix = "MSG") => {
    const random = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `${prefix}-${Date.now().toString(36).toUpperCase()}-${random}`;
  };

  const getVisitorId = () => {
    try {
      let id = localStorage.getItem(VISITOR_KEY);
      if (!id) {
        id = makeId("VIS");
        localStorage.setItem(VISITOR_KEY, id);
      }
      return id;
    } catch (_) {
      return makeId("VIS");
    }
  };

  let channel = null;
  try {
    if ("BroadcastChannel" in window) channel = new BroadcastChannel(CHANNEL_NAME);
  } catch (_) {
    channel = null;
  }

  const publish = (conversations) => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(conversations));
      channel?.postMessage({ type: "store-updated", at: Date.now() });
    } catch (error) {
      console.error("Live chat: data tidak dapat disimpan di browser.", error);
      window.alert("Penyimpanan browser penuh atau tidak tersedia. Coba hapus sebagian data browser lalu ulangi.");
    }
  };

  const timeLabel = (iso) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(date);
  };

  const makeMessage = (sender, text, options = {}) => ({
    id: makeId("MSG"),
    sender,
    text: String(text).trim(),
    at: new Date().toISOString(),
    ...options,
  });

  const root = document.getElementById("livechat-root") || (() => {
    const element = document.createElement("div");
    element.id = "livechat-root";
    document.body.appendChild(element);
    return element;
  })();

  if (root.dataset.initialized === "true") return;
  root.dataset.initialized = "true";

  root.innerHTML = `
    <div class="livechat-shell">
      <section class="livechat-panel" id="livechat-panel" aria-label="Live chat Cakrawala" aria-hidden="true" hidden>
        <header class="livechat-header">
          <div class="livechat-brand-icon"><i class="bx bx-book-open" aria-hidden="true"></i></div>
          <div class="livechat-header-copy">
            <strong id="livechat-header-name">Cakrawala EduCentre</strong>
            <span id="livechat-header-status"><i class="livechat-status-dot"></i> Kamu bisa memulai chat baru</span>
          </div>
          <button class="livechat-icon-button" id="livechat-close" type="button" aria-label="Minimalkan live chat"><i class="bx bx-minus"></i></button>
        </header>

        <div class="livechat-notice" id="livechat-notice">
          <i class="bx bx-shield-quarter"></i>
          <span>Jangan kirim kata sandi, PIN, atau informasi pembayaran rahasia melalui chat.</span>
        </div>

        <div class="livechat-messages" id="livechat-messages" role="log" aria-live="polite" aria-relevant="additions"></div>

        <div class="livechat-quick-replies" id="livechat-quick-replies" aria-label="Pilihan topik">
          <button type="button" data-chat-prompt="Info belajar">Info belajar</button>
          <button type="button" data-chat-prompt="Info biaya">Info biaya</button>
          <button type="button" data-chat-prompt="Jadwal belajar">Jadwal belajar</button>
        </div>

        <form class="livechat-composer" id="livechat-form">
          <label class="sr-only" for="livechat-input">Tulis pesan</label>
          <input id="livechat-input" name="message" type="text" maxlength="1000" placeholder="Tulis pesan kamu..." autocomplete="off" required>
          <button type="submit" aria-label="Kirim pesan"><i class="bx bxs-send"></i></button>
        </form>

        <div class="livechat-footer"><span>Didukung Cakrawala EduCentre</span></div>
      </section>

      <button class="livechat-launcher" id="livechat-launcher" type="button" aria-label="Buka live chat Cakrawala" aria-controls="livechat-panel" aria-expanded="false">
        <i class="bx bx-message-dots livechat-launcher-open"></i><i class="bx bx-x livechat-launcher-close"></i>
        <span class="livechat-launcher-badge" aria-hidden="true"></span>
      </button>
    </div>`;

  const panel = root.querySelector("#livechat-panel");
  const launcher = root.querySelector("#livechat-launcher");
  const closeButton = root.querySelector("#livechat-close");
  const messagesEl = root.querySelector("#livechat-messages");
  const quickRepliesEl = root.querySelector("#livechat-quick-replies");
  const chatForm = root.querySelector("#livechat-form");
  const input = root.querySelector("#livechat-input");
  const headerName = root.querySelector("#livechat-header-name");
  const headerStatus = root.querySelector("#livechat-header-status");
  const visitorId = getVisitorId();

  let draftMessages = [makeMessage(
    "bot",
    "Halo! 👋 Selamat datang di Cakrawala EduCentre. Aku Asisten Cakrawala. Kamu ingin mencari informasi program, biaya, atau jadwal belajar?"
  )];
  let closedDraftForId = null;

  const getActiveConversation = () => safeRead()
    .filter((item) => item.visitorId === visitorId && item.status !== "closed")
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0] || null;

  const getLatestConversation = () => safeRead()
    .filter((item) => item.visitorId === visitorId)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0] || null;

  const updateConversation = (id, mutator) => {
    const conversations = safeRead();
    const index = conversations.findIndex((item) => item.id === id);
    if (index < 0) return null;
    mutator(conversations[index]);
    conversations[index].updatedAt = new Date().toISOString();
    publish(conversations);
    return conversations[index];
  };

  const getBotReply = (message) => {
    const value = message.toLowerCase().trim();
    if (/^(halo|hai|hi|hello|assalamu.?alaikum|assalamualaikum|selamat (pagi|siang|sore|malam))[!.?,\s]*$/.test(value)) {
      return "Halo! 👋 Selamat datang di Cakrawala EduCentre. Aku bisa bantu cari info belajar, biaya, atau jadwal. Kamu ingin tahu yang mana?";
    }
    if (/(terima kasih|makasih|makasi|thanks|thank you)/.test(value)) {
      return "Sama-sama 😊 Senang bisa membantu. Kalau masih ada yang ingin ditanyakan, kirim saja pesannya atau pilih Chat with admin.";
    }
    if (/(biaya|harga|bayar|tarif|biayanya)/.test(value)) {
      return "Untuk saat ini, harga resmi belum dicantumkan di website. Biaya dapat dikonsultasikan sesuai program dan kebutuhan belajar. Kamu bisa pilih Chat with admin agar tim kami membantu menjelaskan pilihan yang tersedia.";
    }
    if (/(jadwal|waktu|hari|jam|kelas)/.test(value)) {
      return "Jadwal belajar dibicarakan sesuai kebutuhan siswa dan ketersediaan pengajar. Kamu bisa menyebutkan jenjang serta waktu yang diinginkan, lalu pilih Chat with admin untuk konsultasi lebih lanjut.";
    }
    if (/(online|offline|tatap muka|metode belajar)/.test(value)) {
      return "Program Cakrawala menyediakan pilihan belajar online maupun offline, tergantung program yang dipilih. Kamu lebih nyaman belajar online atau tatap muka?";
    }
    if (/(tutor|pengajar|guru)/.test(value)) {
      return "Pengajar akan disesuaikan dengan jenjang dan kebutuhan materi siswa. Mata pelajaran atau target belajar apa yang sedang kamu cari?";
    }
    if (/(daftar|pendaftaran|registrasi)/.test(value)) {
      return "Untuk mulai mendaftar, buka menu Pendaftaran di website Cakrawala. Kalau ingin memastikan program yang sesuai sebelum mendaftar, pilih Chat with admin untuk konsultasi.";
    }
    if (/(lokasi|wilayah|kota|daerah|alamat)/.test(value)) {
      return "Cakupan layanan bisa bergantung pada lokasi dan pilihan metode belajar. Sebutkan kota atau daerahmu, lalu pilih Chat with admin agar tim kami dapat membantu mengeceknya.";
    }
    if (/(admin|manusia|orang|langsung|cs|customer service)/.test(value)) {
      return "Tentu, aku bisa menghubungkanmu dengan admin Cakrawala. Tekan tombol Chat with admin di bawah pesan ini; kamu tidak perlu mengisi nama atau nomor WhatsApp.";
    }
    if (/(program|belajar|bimbel|kursus|layanan|privat|les|pre school|preschool|sd|smp|sma|university|ptn|kedinasan|bahasa inggris)/.test(value)) {
      return "Cakrawala memiliki Les Privat Personal, Bimbel Pintar, English & International Course, serta persiapan PTN dan Kedinasan. Pilihan jenjang tersedia dari Pre School hingga University, sesuai programnya. Kamu sedang mencari pendampingan belajar untuk jenjang atau tujuan apa?";
    }
    return "Terima kasih sudah menghubungi Cakrawala EduCentre 😊 Aku bisa bantu info belajar, biaya, jadwal, pengajar, pendaftaran, dan metode belajar. Coba ceritakan kebutuhanmu, atau pilih Chat with admin untuk dibantu langsung.";
  };

  const addMessageNode = (message, showAdminAction = false) => {
    const wrapper = document.createElement("div");
    wrapper.className = `livechat-message livechat-message-${message.sender}`;
    if (message.sender === "system") wrapper.classList.add("livechat-message-system");

    const bubble = document.createElement("div");
    bubble.className = "livechat-bubble";
    bubble.textContent = message.text;
    wrapper.appendChild(bubble);

    if (showAdminAction && message.sender === "bot" && message.offerAdmin === true) {
      const actions = document.createElement("div");
      actions.className = "livechat-message-actions";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "livechat-admin-cta";
      button.dataset.livechatHandover = "true";
      button.innerHTML = '<i class="bx bx-headphone" aria-hidden="true"></i><span>Chat with admin</span>';
      actions.appendChild(button);
      wrapper.appendChild(actions);
    }

    if (message.sender === "bot" && message.offerWhatsApp === true) {
      const actions = document.createElement("div");
      actions.className = "livechat-message-actions";
      const link = document.createElement("a");
      link.className = "livechat-admin-cta";
      link.href = "https://wa.me/6281324868790";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML = '<i class="bx bxl-whatsapp" aria-hidden="true"></i><span>Hubungi admin via WhatsApp</span>';
      actions.appendChild(link);
      wrapper.appendChild(actions);
    }

    const meta = document.createElement("span");
    meta.className = "livechat-message-time";
    meta.textContent = timeLabel(message.at);
    wrapper.appendChild(meta);
    messagesEl.appendChild(wrapper);
  };

  const renderMessages = () => {
    messagesEl.replaceChildren();
    const active = getActiveConversation();
    const latest = getLatestConversation();

    if (!active && latest?.status === "closed" && closedDraftForId !== latest.id) {
      // Pertahankan riwayat dan pesan selesai, tetapi jangan tampilkan tombol handover lama.
      draftMessages = [
        ...(latest.messages || []).map((message) => ({ ...message, offerAdmin: false })),
        makeMessage("bot", "Percakapan sebelumnya sudah selesai. Jika masih ada yang ingin ditanyakan, kirim pesan baru. Admin dapat dihubungi kembali dari opsi Chat with admin pada jawaban Asisten Cakrawala.")
      ];
      closedDraftForId = latest.id;
    }

    const items = active ? active.messages : draftMessages;
    let lastAdminOfferIndex = -1;
    if (!active) {
      (items || []).forEach((message, index) => {
        if (message.sender === "bot" && message.offerAdmin === true) lastAdminOfferIndex = index;
      });
    }
    (items || []).forEach((message, index) => addMessageNode(message, !active && index === lastAdminOfferIndex));
    messagesEl.scrollTop = messagesEl.scrollHeight;

    if (active) {
      quickRepliesEl.hidden = true;
      input.disabled = false;
      chatForm.querySelector("button").disabled = false;
      input.placeholder = active.status === "waiting"
        ? "Tulis pesan tambahan sambil menunggu..."
        : "Tulis pesan untuk admin...";

      if (active.status === "active") {
        headerName.textContent = active.assignedAdmin || "Admin Cakrawala";
        headerStatus.innerHTML = '<i class="livechat-status-dot is-online"></i> Admin sedang online';
      } else {
        headerName.textContent = "Cakrawala EduCentre";
        headerStatus.innerHTML = '<i class="livechat-status-dot is-waiting"></i> Antrean demo • browser yang sama';
      }
      if (active.status === "waiting") input.placeholder = "Tulis pesan untuk percakapan demo...";
      return;
    }

    quickRepliesEl.hidden = false;
    input.disabled = false;
    chatForm.querySelector("button").disabled = false;
    input.placeholder = "Tulis pesan kamu...";
    headerName.textContent = "Cakrawala EduCentre";
    headerStatus.innerHTML = '<i class="livechat-status-dot"></i> Asisten siap membantu';
  };

  const openPanel = () => {
    panel.hidden = false;
    panel.setAttribute("aria-hidden", "false");
    launcher.setAttribute("aria-expanded", "true");
    launcher.setAttribute("aria-label", "Tutup live chat Cakrawala");
    launcher.classList.add("is-open");
    renderMessages();
    window.setTimeout(() => input.focus(), 80);
  };

  const closePanel = () => {
    panel.hidden = true;
    panel.setAttribute("aria-hidden", "true");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", "Buka live chat Cakrawala");
    launcher.classList.remove("is-open");
    launcher.focus();
  };

  const requestAdmin = () => {
    const existing = getActiveConversation();
    if (existing) {
      renderMessages();
      input.focus();
      return;
    }

    const now = new Date().toISOString();
    const conversation = {
      id: makeId("CC"),
      visitorId,
      visitorName: "Pengunjung",
      visitorPhone: "",
      status: "waiting",
      assignedAdmin: "",
      createdAt: now,
      updatedAt: now,
      messages: [
        ...draftMessages.map((message) => ({ ...message, offerAdmin: false })),
        makeMessage(
          "bot",
          "Mode demo: pesan ini hanya tersimpan di browser dan tidak memberi tahu admin di perangkat lain. Live chat lintas perangkat memerlukan backend. Untuk mendapat balasan sekarang, hubungi admin melalui WhatsApp.",
          { offerWhatsApp: true }
        )
      ],
    };

    const conversations = safeRead();
    conversations.push(conversation);
    publish(conversations);
    closedDraftForId = null;
    renderMessages();
    input.focus();
  };

  const sendVisitorMessage = (text) => {
    const message = makeMessage("visitor", text);
    const active = getActiveConversation();
    if (active) {
      updateConversation(active.id, (conversation) => conversation.messages.push(message));
      renderMessages();
      return;
    }

    draftMessages.push(message);
    draftMessages.push(makeMessage("bot", getBotReply(text), { offerAdmin: true }));
    renderMessages();
  };

  launcher.addEventListener("click", () => panel.hidden ? openPanel() : closePanel());
  closeButton.addEventListener("click", closePanel);
  document.getElementById("start-chat")?.addEventListener("click", openPanel);

  quickRepliesEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-chat-prompt]");
    if (button) sendVisitorMessage(button.dataset.chatPrompt);
  });

  messagesEl.addEventListener("click", (event) => {
    const handoverButton = event.target.closest("[data-livechat-handover]");
    if (handoverButton) requestAdmin();
  });

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    sendVisitorMessage(text);
    input.value = "";
    input.focus();
  });

  channel?.addEventListener("message", (event) => {
    if (event.data?.type === "store-updated") renderMessages();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === STORE_KEY) renderMessages();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) closePanel();
  });

  renderMessages();
})();
