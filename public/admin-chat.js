/* =========================================================
   CAKRAWALA — ADMIN INBOX FRONTEND PROTOTYPE
   Semua balasan berlangsung di widget website, tanpa WhatsApp.
   Data demo disinkronkan dengan localStorage/BroadcastChannel.
   ========================================================= */
(() => {
  "use strict";

  const STORE_KEY = "cakrawala_livechat_demo_store_v1";
  const CHANNEL_NAME = "cakrawala_livechat_demo_channel_v1";
  const SESSION_KEY = "cakrawala_admin_demo_session_v1";

  const readStore = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.warn("Admin chat: data demo tidak dapat dibaca.", error);
      return [];
    }
  };

  const makeId = () => `ADM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  const fmtTime = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(date);
  };
  const fmtDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(date);
  };

  let channel = null;
  try { if ("BroadcastChannel" in window) channel = new BroadcastChannel(CHANNEL_NAME); } catch (_) { channel = null; }

  const persist = (items) => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(items));
      channel?.postMessage({ type: "store-updated", at: Date.now() });
    } catch (error) {
      console.error("Admin chat: data tidak dapat disimpan.", error);
      window.alert("Data percakapan tidak dapat disimpan di browser ini.");
    }
  };

  const updateConversation = (id, updater) => {
    const items = readStore();
    const index = items.findIndex((item) => item.id === id);
    if (index < 0) return null;
    updater(items[index]);
    items[index].updatedAt = new Date().toISOString();
    persist(items);
    return items[index];
  };

  const loginScreen = document.getElementById("admin-login-screen");
  const dashboard = document.getElementById("admin-dashboard");
  const loginButton = document.getElementById("admin-demo-login");
  const logoutButton = document.getElementById("admin-demo-logout");
  const listEl = document.getElementById("admin-conversation-list");
  const searchEl = document.getElementById("admin-search");
  const emptyEl = document.getElementById("admin-chat-empty");
  const detailEl = document.getElementById("admin-chat-detail");
  const messagesEl = document.getElementById("admin-chat-messages");
  const replyForm = document.getElementById("admin-reply-form");
  const replyInput = document.getElementById("admin-reply-input");
  const takeButton = document.getElementById("admin-take-chat");
  const finishButton = document.getElementById("admin-finish-chat");
  const filters = Array.from(document.querySelectorAll("[data-filter]"));

  let selectedId = null;
  let activeFilter = "all";
  let adminName = "Admin Cakrawala";

  const statusLabel = (status) => ({ waiting: "Menunggu", active: "Ditangani", closed: "Selesai" }[status] || "Baru");
  const lastMessage = (conversation) => conversation.messages?.[conversation.messages.length - 1]?.text || "Belum ada pesan";
  const visitorLabel = (conversation) => {
    const suppliedName = String(conversation.visitorName || "").trim();
    if (suppliedName && suppliedName !== "Pengunjung") return suppliedName;
    return `Pengunjung #${String(conversation.id || "").slice(-5)}`;
  };
  const getSelected = () => readStore().find((conversation) => conversation.id === selectedId) || null;

  const renderStats = (conversations) => {
    document.getElementById("stat-total").textContent = conversations.length;
    document.getElementById("stat-waiting").textContent = conversations.filter((item) => item.status === "waiting").length;
    document.getElementById("stat-active").textContent = conversations.filter((item) => item.status === "active").length;
  };

  const renderList = () => {
    const conversations = readStore().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    renderStats(conversations);
    const query = searchEl.value.trim().toLowerCase();
    const filtered = conversations.filter((item) => {
      const matchesStatus = activeFilter === "all" || item.status === activeFilter;
      const matchesQuery = !query || `${visitorLabel(item)} ${item.id}`.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });

    listEl.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "admin-empty-list";
      empty.textContent = conversations.length
        ? "Tidak ada percakapan yang cocok dengan pencarian/filter."
        : "Belum ada percakapan. Buka website di tab lain, pilih Info program, Info biaya, atau Jadwal belajar, lalu klik Chat with admin pada jawaban chatbot.";
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach((conversation) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `admin-conversation-item${conversation.id === selectedId ? " is-selected" : ""}`;
      button.setAttribute("aria-current", conversation.id === selectedId ? "true" : "false");

      const avatar = document.createElement("span");
      avatar.className = "admin-avatar";
      avatar.textContent = "P";

      const copy = document.createElement("span");
      copy.className = "admin-conversation-copy";
      const row = document.createElement("span");
      row.className = "admin-conversation-row";
      const name = document.createElement("strong");
      name.textContent = visitorLabel(conversation);
      const time = document.createElement("time");
      time.textContent = fmtTime(conversation.updatedAt);
      row.append(name, time);
      const preview = document.createElement("p");
      preview.textContent = lastMessage(conversation);
      const meta = document.createElement("span");
      meta.className = "admin-list-meta";
      const status = document.createElement("span");
      status.className = `admin-status ${conversation.status}`;
      status.textContent = statusLabel(conversation.status);
      const id = document.createElement("span");
      id.style.cssText = "color:#a0a9b6;font-size:8px";
      id.textContent = conversation.id;
      meta.append(status, id);
      copy.append(row, preview, meta);
      button.append(avatar, copy);
      button.addEventListener("click", () => selectConversation(conversation.id));
      listEl.appendChild(button);
    });
  };

  const renderMessages = (conversation) => {
    messagesEl.replaceChildren();
    (conversation.messages || []).forEach((message) => {
      const wrapper = document.createElement("div");
      wrapper.className = `admin-message ${message.sender}`;
      const bubble = document.createElement("div");
      bubble.className = "bubble";
      bubble.textContent = message.text;
      const time = document.createElement("time");
      time.textContent = fmtTime(message.at);
      wrapper.append(bubble, time);
      messagesEl.appendChild(wrapper);
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const selectConversation = (id) => {
    selectedId = id;
    const conversation = getSelected();
    renderList();
    if (!conversation) {
      detailEl.hidden = true;
      emptyEl.hidden = false;
      replyForm.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    detailEl.hidden = false;
    replyForm.hidden = false;
    document.getElementById("detail-name").textContent = visitorLabel(conversation);
    document.getElementById("detail-contact").textContent = `Pengunjung anonim • ${conversation.id} • Masuk ${fmtDate(conversation.createdAt)}`;
    document.getElementById("detail-avatar").textContent = "P";
    renderMessages(conversation);

    const isWaiting = conversation.status === "waiting";
    const isClosed = conversation.status === "closed";
    takeButton.hidden = !isWaiting;
    finishButton.hidden = isClosed;
    replyInput.disabled = isClosed || isWaiting;
    document.getElementById("admin-reply-submit").disabled = isClosed || isWaiting;
    replyInput.placeholder = isWaiting
      ? "Klik Ambil chat sebelum membalas..."
      : (isClosed ? "Percakapan sudah diselesaikan" : "Tulis balasan untuk pengunjung...");
  };

  const refresh = () => {
    const conversations = readStore();
    renderList();
    if (selectedId && conversations.some((item) => item.id === selectedId)) selectConversation(selectedId);
    else if (selectedId) {
      selectedId = null;
      detailEl.hidden = true;
      emptyEl.hidden = false;
      replyForm.hidden = true;
    }
  };

  loginButton.addEventListener("click", () => {
    sessionStorage.setItem(SESSION_KEY, "demo");
    loginScreen.hidden = true;
    dashboard.hidden = false;
    refresh();
  });

  logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    dashboard.hidden = true;
    loginScreen.hidden = false;
    selectedId = null;
    detailEl.hidden = true;
    emptyEl.hidden = false;
    replyForm.hidden = true;
  });

  filters.forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderList();
  }));
  searchEl.addEventListener("input", renderList);

  takeButton.addEventListener("click", () => {
    const conversation = getSelected();
    if (!conversation || conversation.status !== "waiting") return;
    updateConversation(conversation.id, (item) => {
      item.status = "active";
      item.assignedAdmin = adminName;
      const joinedAt = new Date().toISOString();
      item.messages.push({ id: makeId(), sender: "system", text: `${adminName} telah bergabung dan menangani percakapan ini.`, at: joinedAt });
      item.messages.push({ id: makeId(), sender: "admin", text: `Halo! Saya ${adminName} dari Cakrawala EduCentre. Terima kasih sudah menunggu. Saya sudah bergabung di percakapan ini. Ada yang bisa saya bantu?`, at: new Date(Date.now() + 1).toISOString() });
    });
    refresh();
  });

  finishButton.addEventListener("click", () => {
    const conversation = getSelected();
    if (!conversation || conversation.status === "closed") return;
    updateConversation(conversation.id, (item) => {
      item.status = "closed";
      item.messages.push({ id: makeId(), sender: "system", text: "Admin telah menyelesaikan percakapan. Terima kasih telah menghubungi Cakrawala EduCentre.", at: new Date().toISOString() });
    });
    refresh();
  });

  replyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = replyInput.value.trim();
    const conversation = getSelected();
    if (!text || !conversation || conversation.status !== "active") return;
    updateConversation(conversation.id, (item) => item.messages.push({ id: makeId(), sender: "admin", text, at: new Date().toISOString() }));
    replyInput.value = "";
    refresh();
    replyInput.focus();
  });

  channel?.addEventListener("message", (event) => { if (event.data?.type === "store-updated") refresh(); });
  window.addEventListener("storage", (event) => { if (event.key === STORE_KEY) refresh(); });

  if (sessionStorage.getItem(SESSION_KEY) === "demo") {
    loginScreen.hidden = true;
    dashboard.hidden = false;
    refresh();
  }
})();
