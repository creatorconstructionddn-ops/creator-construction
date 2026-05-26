/**
 * Creator Construction — Interactive Chatbot
 * Lead capture: email + phone after user engagement
 */
(function () {
  "use strict";

  const QUICK_REPLIES = [
    { id: "home", label: "🏠 Sapno ka Ghar", text: "Mujhe residential ghar banwana hai" },
    { id: "business", label: "🏢 Business Space", text: "Commercial building chahiye" },
    { id: "plan", label: "📋 Plan Approval", text: "Plan approval / MDA help chahiye" },
    { id: "property", label: "🔑 Property Deal", text: "Property khareedna / rent chahiye" },
    { id: "quote", label: "💰 Free Quote", text: "Free quote lena hai" },
  ];

  const RESPONSES = {
    home: "Bahut badhiya! 🏠 Sapno ka ghar banwana hai — yeh humari specialty hai. Villa, floor, ya apartment — budget aur design batayein, hum guide karenge.",
    business: "Mazboot business ke liye mazboot building! 🏢 Shops, offices, warehouses — Dehradun mein kai commercial projects humne complete kiye hain.",
    plan: "Plan approval aur MDA liaison — paperwork ka tension hum sambhalte hain. 📋 Building map, municipal approval — sab smooth rakhenge.",
    property: "Property sales, purchase ya rent — commercial ya residential, dono mein help karte hain. 🔑 Safe aur legal deals pe focus.",
    quote: "Free consultation aur quote — bilkul free! 💰 Project details share karein, hum best estimate denge.",
    default: "Shukriya! Hum aapki madad karenge. Creator Construction — Dehradun ka trusted builder, mazbooti pe bharosa.",
  };

  const LEAD_PROMPT =
    "📩 <strong>Send your email and phone no.</strong> — we will get back to you soon!<br><br>Niche details bhariye, hum jaldi connect karenge.";

  const THANK_YOU =
    "✅ <strong>Thank you!</strong> Aapki details mil gayi. Hum 24 ghante ke andar aap se contact karenge.<br><br>Sapno ka ghar ya mazboot business — Creator Construction ke saath shuru karein! 🙏";

  let state = "greeting"; // greeting | chatting | lead | done
  let messageCount = 0;

  const els = {
    bot: document.getElementById("chatbot"),
    toggle: document.getElementById("chatToggle"),
    minimize: document.getElementById("chatMinimize"),
    window: document.getElementById("chatWindow"),
    messages: document.getElementById("chatMessages"),
    quick: document.getElementById("chatQuick"),
    form: document.getElementById("chatForm"),
    input: document.getElementById("chatInput"),
    lead: document.getElementById("chatLead"),
    leadForm: document.getElementById("chatLead"),
  };

  function addMessage(text, type = "bot") {
    const div = document.createElement("div");
    div.className = `chat-msg chat-msg--${type}`;
    div.innerHTML = text;
    els.messages.appendChild(div);
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  function renderQuickReplies() {
    els.quick.innerHTML = "";
    if (state === "lead" || state === "done") return;

    QUICK_REPLIES.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-quick-btn";
      btn.textContent = q.label;
      btn.addEventListener("click", () => handleUserMessage(q.text, q.id));
      els.quick.appendChild(btn);
    });
  }

  function showLeadForm() {
    state = "lead";
    els.bot.classList.add("lead-mode");
    els.lead.hidden = false;
    renderQuickReplies();
  }

  function getBotResponse(userText, quickId) {
    if (quickId && RESPONSES[quickId]) return RESPONSES[quickId];

    const lower = userText.toLowerCase();
    if (/ghar|home|residential|villa|makaan|house/.test(lower)) return RESPONSES.home;
    if (/commercial|office|shop|business|warehouse/.test(lower)) return RESPONSES.business;
    if (/plan|approval|mda|map|permission|nocs/.test(lower)) return RESPONSES.plan;
    if (/property|rent|buy|sell|purchase|lease|deal/.test(lower)) return RESPONSES.property;
    if (/quote|price|cost|estimate|rate/.test(lower)) return RESPONSES.quote;
    return RESPONSES.default;
  }

  function handleUserMessage(text, quickId) {
    if (state === "done") return;

    addMessage(text, "user");
    messageCount++;

    setTimeout(() => {
      const reply = getBotResponse(text, quickId);
      addMessage(reply);

      if (messageCount >= 1 && state === "greeting") {
        state = "chatting";
      }

      // After 1st exchange, prompt for lead details
      if (messageCount >= 1 && state !== "lead" && state !== "done") {
        setTimeout(() => {
          addMessage(LEAD_PROMPT);
          showLeadForm();
        }, 800);
      }
    }, 600);
  }

  function initChat() {
    els.messages.innerHTML = "";
    addMessage(
      "Namaste! 👋 <strong>How can I help you?</strong><br><br>" +
        "Main Creator Construction ka assistant hoon. " +
        "Sapno ka <strong>ghar</strong>, mazboot <strong>business</strong>, ya property deal — " +
        "kuch bhi poochiye!"
    );
    renderQuickReplies();
  }

  function openChat() {
    els.bot.classList.add("is-open");
    els.toggle.setAttribute("aria-expanded", "true");
    els.window.setAttribute("aria-hidden", "false");

    if (els.messages.children.length === 0) {
      initChat();
    }

    els.input.focus();
  }

  function closeChat() {
    els.bot.classList.remove("is-open");
    els.toggle.setAttribute("aria-expanded", "false");
    els.window.setAttribute("aria-hidden", "true");
  }

  function toggleChat() {
    if (els.bot.classList.contains("is-open")) {
      closeChat();
    } else {
      openChat();
    }
  }

  // Events
  els.toggle.addEventListener("click", toggleChat);
  els.minimize.addEventListener("click", closeChat);

  els.form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = els.input.value.trim();
    if (!text || state === "lead" || state === "done") return;
    els.input.value = "";
    handleUserMessage(text);
  });

  els.leadForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("leadName").value.trim();
    const phone = document.getElementById("leadPhone").value.trim();
    const email = document.getElementById("leadEmail").value.trim();

    if (!phone) {
      addMessage("⚠️ Phone number zaroori hai — please enter karein.");
      return;
    }

    // Store locally (no backend) — for demo / later integration
    const lead = {
      name,
      phone,
      email: email || "—",
      timestamp: new Date().toISOString(),
      source: "chatbot",
    };

    try {
      const leads = JSON.parse(localStorage.getItem("cc_leads") || "[]");
      leads.push(lead);
      localStorage.setItem("cc_leads", JSON.stringify(leads));
    } catch (_) {
      /* ignore storage errors */
    }

    state = "done";
    els.lead.hidden = true;
    els.bot.classList.remove("lead-mode");

    addMessage(
      `📋 Details received:<br>Name: ${name || "—"}<br>Phone: ${phone}${email ? `<br>Email: ${email}` : ""}`,
      "user"
    );

    setTimeout(() => {
      addMessage(THANK_YOU);
      renderQuickReplies();
    }, 500);
  });

  // Auto-open chatbot 6 seconds after page load
  setTimeout(() => {
    if (!els.bot.classList.contains("is-open")) {
      openChat();
    }
  }, 6000);
})();
