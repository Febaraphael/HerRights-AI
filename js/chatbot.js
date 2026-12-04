(function () {
  let knowledge;
  const messages = document.getElementById("chat-messages");
  const input = document.getElementById("chat-input");
  const typing = document.getElementById("typing");
  const suggestions = [
    "My manager makes inappropriate comments. What can I do?",
    "How can I report workplace harassment?",
    "My employer is refusing maternity leave.",
    "I receive less salary than my male colleague.",
    "Where can I get free legal assistance?",
    "How do I prepare a workplace complaint?"
  ];
  const mlSuggestions = [
    "എന്റെ മാനേജർ inappropriate comments പറയുന്നു. എന്ത് ചെയ്യണം?",
    "ജോലിസ്ഥല പീഡനം എങ്ങനെ report ചെയ്യാം?",
    "Employer maternity leave നിഷേധിക്കുന്നു.",
    "male colleague-യിൽ നിന്ന് കുറവ് salary കിട്ടുന്നു.",
    "Free legal assistance എവിടെ ലഭിക്കും?",
    "Workplace complaint എങ്ങനെ prepare ചെയ്യാം?"
  ];

  fetch("data/legal-knowledge.json").then(r => r.json()).then(data => { knowledge = data; }).catch(() => {
    knowledge = {topics:{},fallback:{en:{},ml:{}}};
  });

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  }
  function addMessage(text, role, structured) {
    const wrapper = document.createElement("div");
    wrapper.className = `message ${role}`;
    let content = escapeHtml(text).replace(/\n/g,"<br>");
    if (role === "bot") {
      content = `<div class="structured-response">${structured || content}</div><div class="message-meta"><button class="copy-button" type="button">Copy</button></div>`;
      if (!structured) content += "";
    } else {
      content = `<div class="bubble">${content}</div>`;
    }
    if (role === "bot") wrapper.innerHTML = `<div class="bubble">${content}</div>`;
    else wrapper.innerHTML = content;
    messages.appendChild(wrapper);
    messages.scrollTop = messages.scrollHeight;
    const copy = wrapper.querySelector(".copy-button");
    if (copy) copy.addEventListener("click", async () => {
      await navigator.clipboard?.writeText(wrapper.textContent.replace(/Copy$/,"").trim());
      copy.textContent = "Copied";
      setTimeout(() => copy.textContent = "Copy", 1600);
    });
  }
  function matchTopic(question) {
    const q = question.toLowerCase();
    let best = null, bestCount = 0;
    Object.entries((knowledge && knowledge.topics) || {}).forEach(([key, topic]) => {
      const count = topic.keywords.filter(word => q.includes(word)).length;
      if (count > bestCount) { best = key; bestCount = count; }
    });
    return best;
  }
  function respond(question) {
    const lang = window.HerRightsLanguage.lang;
    const topicKey = matchTopic(question);
    const response = topicKey ? knowledge.topics[topicKey][lang] : knowledge.fallback[lang];
    const labels = lang === "ml"
      ? ["Concern മനസ്സിലാക്കൽ","ബന്ധപ്പെട്ട general legal information","സാധ്യമായ next steps","പരാതി / സഹായ channels","Official legal references","Legal information disclaimer"]
      : ["Understanding the concern","Relevant general legal information","Possible next steps","Complaint or assistance channels","Official legal references","Legal information disclaimer"];
    const values = [response.understanding,response.legal,response.next,response.channels,response.references,response.disclaimer];
    const html = `<ol>${labels.map((label,i)=>`<li><strong>${label}</strong><br>${escapeHtml(values[i])}</li>`).join("")}</ol>`;
    typing.classList.add("show");
    setTimeout(() => { typing.classList.remove("show"); addMessage("", "bot", html); }, 550);
  }
  function renderSuggestions() {
    const items = window.HerRightsLanguage.lang === "ml" ? mlSuggestions : suggestions;
    document.getElementById("suggestions").innerHTML = items.map(item => `<button class="suggestion" type="button">${escapeHtml(item)}</button>`).join("");
    document.querySelectorAll(".suggestion").forEach(button => button.addEventListener("click", () => { input.value = button.textContent; document.getElementById("chat-form").requestSubmit(); }));
  }
  document.getElementByListener = null;
  document.getElementById("chat-form").addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addMessage(question,"user");
    input.value = "";
    respond(question);
  });
  document.getElementById("clear-chat").addEventListener("click", () => { messages.innerHTML = ""; input.value = ""; });
  window.addEventListener("languagechange", renderSuggestions);
  renderSuggestions();
  addMessage(window.HerRightsLanguage.lang === "ml" ? "നമസ്കാരം. ജോലി അവകാശം സംബന്ധിച്ച പൊതുവായ ചോദ്യം ചോദിക്കാം." : "Hello. Ask a general question about your workplace rights.", "bot",
    window.HerRightsLanguage.lang === "ml"
      ? "<ol><li><strong>പ്രോട്ടോടൈപ്പ് അറിയിപ്പ്</strong><br>ഈ assistant local knowledge base ഉപയോഗിക്കുന്നു.</li></ol>"
      : "<ol><li><strong>Prototype notice</strong><br>This assistant uses a local knowledge base, not live generative AI.</li></ol>");
})();
