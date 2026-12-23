/* =========================================================
   별 보는 개똥벌래 — 관리자
   · 아이디 admin / 비밀번호 000000 로그인
   · 아코디언 섹션(초기 모두 접힘 · 클릭 시 펼침)
   · 홈페이지 문구를 브라우저 localStorage에 저장 (JSON 내보내기·불러오기·초기화)
   · 문의 접수 내역은 홈페이지 문의 폼이 저장한 localStorage 목록을 읽어 표시
   ========================================================= */
(function () {
  "use strict";

  var SB = window.STARBUG;
  if (!SB) return;

  var ADMIN_ID = "admin";
  var ADMIN_PW = "000000";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function getPath(obj, path) {
    var parts = String(path).split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return "";
      cur = cur[parts[i]];
    }
    return cur == null ? "" : cur;
  }
  function setPath(obj, path, value) {
    var parts = String(path).split(".");
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var k = parts[i];
      if (cur[k] == null || typeof cur[k] !== "object" || Array.isArray(cur[k])) cur[k] = {};
      cur = cur[k];
    }
    cur[parts[parts.length - 1]] = value;
  }
  function toList(v) {
    if (Array.isArray(v)) return v;
    if (typeof v === "string") return v.split(/[\n,]/).map(function (s) { return s.trim(); }).filter(Boolean);
    return [];
  }
  function splitCsv(v) {
    return String(v || "").split(/[\n,]/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  /* ---------- 화면 요소 ---------- */
  var loginView = $("#loginView");
  var adminView = $("#adminView");
  var loginMsg = $("#loginMsg");
  var logoutBtn = $("#logoutBtn");
  var logoutBtn2 = $("#logoutBtn2");
  var userEmail = $("#userEmail");
  var toastEl = $("#toast");
  var pwForm = $("#pwForm");
  var pwEmail = $("#pwEmail");
  var pwPassword = $("#pwPassword");

  var inquiriesList = $("#inquiriesList");
  var inquiriesEmpty = $("#inquiriesEmpty");
  var inquiriesMsg = $("#inquiriesMsg");
  var inquiriesRefreshBtn = $("#inquiriesRefreshBtn");
  var inquiriesCount = $("#inquiriesCount");
  var inquiriesTopBtn = $("#inquiriesTopBtn");
  var inquiriesTopCount = $("#inquiriesTopCount");
  var inquiriesPanel = $('[data-admin-section="inquiries"]');
  var inquiries = [];

  var content = SB.loadContent();
  var listUid = 0;

  /* ---------- 토스트 · 메시지 ---------- */
  var toastTimer = null;
  function toast(msg, isError) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.toggle("is-error", !!isError);
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.hidden = true; }, 2800);
  }
  function setMsg(node, text, kind) {
    if (!node) return;
    node.textContent = text || "";
    node.classList.remove("is-error", "is-ok");
    if (kind === "error") node.classList.add("is-error");
    else if (kind === "ok") node.classList.add("is-ok");
  }

  /* ---------- 로그인 ---------- */
  function sessionGet() {
    try { return window.sessionStorage.getItem(SB.ADMIN_SESSION_KEY) === "1"; } catch (e) { return false; }
  }
  function sessionSet(on) {
    try {
      if (on) window.sessionStorage.setItem(SB.ADMIN_SESSION_KEY, "1");
      else window.sessionStorage.removeItem(SB.ADMIN_SESSION_KEY);
    } catch (e) {}
  }

  function applySession(loggedIn) {
    loginView.hidden = !!loggedIn;
    adminView.hidden = !loggedIn;
    logoutBtn.hidden = !loggedIn;
    if (loggedIn) {
      userEmail.textContent = ADMIN_ID;
      setMsg(loginMsg, "", "");
      fillAll();
      loadInquiries();
    } else {
      if (pwPassword) pwPassword.value = "";
      setMsg(loginMsg, "", "");
      inquiries = [];
      renderInquiries();
    }
  }

  if (pwForm) {
    pwForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var id = (pwEmail.value || "").trim();
      var pw = pwPassword.value || "";
      if (!id || !pw) {
        setMsg(loginMsg, "아이디와 비밀번호를 입력해 주세요.", "error");
        return;
      }
      if (id !== ADMIN_ID || pw !== ADMIN_PW) {
        setMsg(loginMsg, "아이디 또는 비밀번호가 올바르지 않습니다.", "error");
        pwPassword.value = "";
        return;
      }
      sessionSet(true);
      setMsg(loginMsg, "", "");
      applySession(true);
      toast("로그인했습니다.");
    });
  }

  function logout() {
    sessionSet(false);
    applySession(false);
    toast("로그아웃했습니다.");
  }
  if (logoutBtn) logoutBtn.addEventListener("click", logout);
  if (logoutBtn2) logoutBtn2.addEventListener("click", logout);

  /* ---------- 목록(카드) 렌더링 공통 ---------- */
  var LIST_CONFIGS = [
    {
      listId: "manifestoAdminList",
      addBtn: "addPillarBtn",
      path: "manifesto.pillars",
      label: "태도",
      blank: function () { return { title: "", desc: "" }; },
      fields: [
        { key: "title", label: "제목", type: "text", full: true, placeholder: "예: 검색 유입 설계" },
        { key: "desc", label: "설명", type: "textarea", rows: 2, full: true, placeholder: "짧고 분명하게" }
      ]
    },
    {
      listId: "worksAdminList",
      addBtn: "addWorkBtn",
      path: "works.cards",
      label: "작업물",
      blank: function () {
        return {
          id: "w" + Date.now(), cat: "blog", catLabel: "블로그 광고", title: "", type: "",
          summary: "", goal: "", strategy: "", deliverables: "",
          image: "assets/img/work-01.jpg", size: "span-7", aspect: "wide", sampleNote: "시안·예시"
        };
      },
      fields: [
        { key: "title", label: "카드 제목", type: "text", full: true, placeholder: "예: 여수시 공화동 식당 블로그 광고" },
        { key: "cat", label: "필터 카테고리", type: "select", options: [["blog", "블로그 광고"], ["home", "홈페이지 제작"], ["both", "블로그+홈페이지"]] },
        { key: "catLabel", label: "카테고리 표시명", type: "text", placeholder: "블로그 광고" },
        { key: "type", label: "유형 표시", type: "text", full: true, placeholder: "공화동 식사·회식 키워드 상위노출 시안" },
        { key: "summary", label: "요약 문구", type: "textarea", rows: 2, full: true },
        { key: "goal", label: "작업 목표 (상세창)", type: "text", full: true, placeholder: "여수 공화동 지역 검색 유입 · 식사·회식 방문" },
        { key: "strategy", label: "전략 (상세창)", type: "textarea", rows: 2, full: true },
        { key: "deliverables", label: "결과물 형태 (상세창)", type: "text", full: true, placeholder: "블로그 포스팅 12편 · 여수 공화동 키워드 세트" },
        { key: "image", label: "이미지 경로", type: "text", full: true, placeholder: "assets/img/work-11.jpg" },
        { key: "size", label: "카드 크기 (PC 그리드)", type: "select", options: [["span-7", "와이드 (7칸)"], ["span-5", "미디엄 (5칸)"], ["span-8", "와이드 (8칸)"], ["span-4", "내로우 (4칸)"]] },
        { key: "aspect", label: "이미지 비율", type: "select", options: [["wide", "가로형 (16:10)"], ["tall", "세로형 (4:5)"]] },
        { key: "sampleNote", label: "모서리 배지 문구", type: "text", placeholder: "시안·예시" }
      ]
    },
    {
      listId: "servicesAdminList",
      addBtn: "addServiceBtn",
      path: "services.items",
      label: "서비스",
      blank: function () {
        return { no: "", title: "", desc: "", tags: [], preview: "assets/img/work-01.jpg", previewCaption: "" };
      },
      fields: [
        { key: "no", label: "번호", type: "text", placeholder: "예: 05" },
        { key: "title", label: "서비스 이름", type: "text", placeholder: "예: 네이버 블로그 광고·대행" },
        { key: "desc", label: "설명", type: "textarea", rows: 2, full: true },
        { key: "tags", label: "태그 (쉼표로 구분)", type: "csv", full: true, placeholder: "키워드 기획, 원고 작성, 이미지 구성" },
        { key: "preview", label: "미리보기 이미지 경로", type: "text", placeholder: "assets/img/work-01.jpg" },
        { key: "previewCaption", label: "미리보기 캡션", type: "text", placeholder: "블로그 광고 시안" }
      ]
    },
    {
      listId: "valuesAdminList",
      addBtn: "addValueBtn",
      path: "values.items",
      label: "항목",
      blank: function () { return { title: "", desc: "" }; },
      fields: [
        { key: "title", label: "제목", type: "text", full: true },
        { key: "desc", label: "설명", type: "textarea", rows: 2, full: true }
      ]
    },
    {
      listId: "processAdminList",
      addBtn: "addProcessBtn",
      path: "process.steps",
      label: "단계",
      blank: function () { return { no: "", title: "", desc: "" }; },
      fields: [
        { key: "no", label: "번호", type: "text", placeholder: "예: 05" },
        { key: "title", label: "단계 이름", type: "text", placeholder: "예: 업종·키워드 상담" },
        { key: "desc", label: "설명", type: "textarea", rows: 2, full: true }
      ]
    },
    {
      listId: "faqAdminList",
      addBtn: "addFaqBtn",
      path: "faq.items",
      label: "질문",
      blank: function () { return { q: "", a: "" }; },
      fields: [
        { key: "q", label: "질문", type: "text", full: true },
        { key: "a", label: "답변", type: "textarea", rows: 3, full: true }
      ]
    }
  ];

  function buildFieldEl(field) {
    var wrap = el("div", "field" + (field.full ? " full" : ""));
    var id = "af" + (++listUid);
    var label = el("label", null, field.label || field.key);
    label.setAttribute("for", id);
    wrap.appendChild(label);

    var input;
    if (field.type === "textarea") {
      input = el("textarea");
      input.rows = field.rows || 2;
    } else if (field.type === "select") {
      input = el("select");
      (field.options || []).forEach(function (opt) {
        var o = el("option", null, opt[1]);
        o.value = opt[0];
        input.appendChild(o);
      });
    } else {
      input = el("input");
      input.type = "text";
    }
    input.id = id;
    input.setAttribute("data-k", field.key);
    if (field.type === "csv") input.setAttribute("data-csv", "1");
    if (field.placeholder) input.placeholder = field.placeholder;
    input.spellcheck = false;
    wrap.appendChild(input);
    return wrap;
  }

  function buildListItem(cfg, item, idx) {
    var card = el("article", "card-item");
    card.setAttribute("data-list-item", "");

    var head = el("div", "card-item-head");
    head.appendChild(el("span", "card-id", (cfg.label || "항목") + " " + pad2(idx + 1)));
    var del = el("button", "abtn abtn-ghost abtn-sm", "삭제");
    del.type = "button";
    del.setAttribute("data-del-item", "");
    head.appendChild(del);
    card.appendChild(head);

    var fieldsWrap = el("div", "card-item-fields");
    cfg.fields.forEach(function (field) {
      var fieldEl = buildFieldEl(field);
      var input = $("[data-k]", fieldEl);
      var val = item ? item[field.key] : "";
      if (field.type === "csv") {
        input.value = toList(val).join(", ");
      } else {
        input.value = val == null ? "" : String(val);
      }
      fieldsWrap.appendChild(fieldEl);
    });
    card.appendChild(fieldsWrap);

    del.addEventListener("click", function () {
      var items = readList(cfg);
      items.splice(idx, 1);
      renderList(cfg, items);
    });
    return card;
  }

  function renderList(cfg, items) {
    var listEl = $("#" + cfg.listId);
    if (!listEl) return;
    listEl.innerHTML = "";
    (items || []).forEach(function (item, i) {
      listEl.appendChild(buildListItem(cfg, item || {}, i));
    });
  }

  function readList(cfg) {
    var listEl = $("#" + cfg.listId);
    if (!listEl) return [];
    return $all("[data-list-item]", listEl).map(function (card) {
      var out = {};
      cfg.fields.forEach(function (field) {
        var input = $('[data-k="' + field.key + '"]', card);
        var v = input ? input.value : "";
        if (field.type === "csv") out[field.key] = splitCsv(v);
        else out[field.key] = v;
      });
      return out;
    });
  }

  LIST_CONFIGS.forEach(function (cfg) {
    var addBtn = $("#" + cfg.addBtn);
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        var items = readList(cfg);
        items.push(cfg.blank());
        renderList(cfg, items);
        var listEl = $("#" + cfg.listId);
        var last = listEl && listEl.lastElementChild;
        if (last && last.scrollIntoView) last.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  });

  /* ---------- 값 채우기 ---------- */
  function fillAll() {
    $all("[data-field]").forEach(function (input) {
      var path = input.getAttribute("data-field");
      var val = getPath(content, path);
      if (input.getAttribute("data-type") === "csv") {
        input.value = toList(val).join(", ");
      } else {
        input.value = val == null ? "" : String(val);
      }
    });
    LIST_CONFIGS.forEach(function (cfg) {
      renderList(cfg, toList(getPath(content, cfg.path)).map(function (x) { return x; }));
    });
    setMsg($("#dataMsg"), "", "");
  }

  /* ---------- 저장 공통 ---------- */
  function persist(next, form, okMessage) {
    content = next;
    var ok = SB.saveContent(content);
    var msg = form ? $("[data-form-msg]", form) : null;
    if (!ok) {
      if (msg) setMsg(msg, "저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.", "error");
      toast("저장에 실패했습니다.", true);
      return false;
    }
    if (msg) setMsg(msg, "저장 완료! 이 브라우저에 저장되었습니다.", "ok");
    toast(okMessage || "저장 완료! 홈페이지에 반영됐습니다. (브라우저 저장)");
    return true;
  }

  function bindForm(formId, apply) {
    var form = $("#" + formId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var next = SB.clone(content);
      $all("[data-field]", form).forEach(function (input) {
        var path = input.getAttribute("data-field");
        var val = input.value;
        if (input.getAttribute("data-type") === "csv") val = splitCsv(val);
        setPath(next, path, val);
      });
      apply(next);
      persist(next, form);
    });
  }

  bindForm("heroForm", function () {});
  bindForm("manifestoForm", function (next) {
    var cfg = LIST_CONFIGS[0];
    next.manifesto.pillars = readList(cfg);
  });
  bindForm("worksForm", function (next) {
    var cfg = LIST_CONFIGS[1];
    var cards = readList(cfg);
    cards.forEach(function (c, i) {
      if (!c.id) c.id = "w" + (i + 1);
    });
    next.works.cards = cards;
  });
  bindForm("servicesForm", function (next) {
    var cfg = LIST_CONFIGS[2];
    var items = readList(cfg);
    items.forEach(function (it, i) {
      if (!it.no) it.no = pad2(i + 1);
    });
    next.services.items = items;
  });
  bindForm("valuesForm", function (next) {
    var cfg = LIST_CONFIGS[3];
    next.values.items = readList(cfg);
  });
  bindForm("processForm", function (next) {
    var cfg = LIST_CONFIGS[4];
    var steps = readList(cfg);
    steps.forEach(function (s, i) {
      if (!s.no) s.no = pad2(i + 1);
    });
    next.process.steps = steps;
  });
  bindForm("faqForm", function (next) {
    var cfg = LIST_CONFIGS[5];
    next.faq.items = readList(cfg);
  });
  bindForm("adminContactForm", function () {});
  bindForm("footerForm", function () {});

  /* ---------- 데이터 관리: 내보내기 · 불러오기 · 초기화 ---------- */
  function exportJson() {
    var data = JSON.stringify(content, null, 2);
    var blob = new Blob([data], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var d = new Date();
    var name = "starbug-site-content-" + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + ".json";
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    setMsg($("#dataMsg"), "JSON 파일을 내보냈습니다. (" + name + ")", "ok");
    toast("JSON 내보내기 완료");
  }

  function importJsonFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed;
      try {
        parsed = JSON.parse(String(reader.result || ""));
      } catch (e) {
        setMsg($("#dataMsg"), "JSON 파일을 읽지 못했습니다. 올바른 JSON 파일인지 확인해 주세요.", "error");
        toast("JSON 불러오기 실패", true);
        return;
      }
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        setMsg($("#dataMsg"), "설정 JSON 형식이 아닙니다.", "error");
        toast("JSON 불러오기 실패", true);
        return;
      }
      if (!window.confirm("불러온 설정으로 현재 브라우저의 저장 내용을 덮어쓸까요?")) return;
      content = SB.deepMerge(SB.clone(SB.DEFAULT_CONTENT), parsed);
      SB.saveContent(content);
      fillAll();
      setMsg($("#dataMsg"), "JSON 설정을 불러와 저장했습니다.", "ok");
      toast("JSON 설정을 불러왔습니다.");
    };
    reader.onerror = function () {
      setMsg($("#dataMsg"), "파일을 읽지 못했습니다.", "error");
    };
    reader.readAsText(file);
  }

  var exportBtn = $("#exportBtn");
  if (exportBtn) exportBtn.addEventListener("click", exportJson);
  var importInput = $("#importInput");
  if (importInput) {
    importInput.addEventListener("change", function () {
      importJsonFile(importInput.files && importInput.files[0]);
      importInput.value = "";
    });
  }
  var importBtn = $("#importBtn");
  if (importBtn) {
    importBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (importInput) importInput.click();
      }
    });
  }
  var resetBtn = $("#resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (!window.confirm("모든 홈페이지 설정을 처음 기본값으로 되돌릴까요?\n\n문의 접수 내역은 지워지지 않습니다.")) return;
      content = SB.resetContent();
      fillAll();
      setMsg($("#dataMsg"), "모든 설정을 기본값으로 되돌렸습니다.", "ok");
      toast("설정을 기본값으로 되돌렸습니다.");
    });
  }

  /* ---------- 문의 접수 내역 (localStorage) ---------- */
  function formatKst(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso || "");
    var k = new Date(d.getTime() + 9 * 60 * 60 * 1000);
    return k.getUTCFullYear() + "-" + pad2(k.getUTCMonth() + 1) + "-" + pad2(k.getUTCDate()) + " " + pad2(k.getUTCHours()) + ":" + pad2(k.getUTCMinutes());
  }

  function setInquiryBadge(node, count) {
    if (!node) return;
    node.textContent = count ? count + "건" : "";
    node.hidden = !count;
  }

  function renderInquiries() {
    if (!inquiriesList) return;
    inquiriesList.innerHTML = "";
    var rows = inquiries || [];
    setInquiryBadge(inquiriesCount, rows.length);
    setInquiryBadge(inquiriesTopCount, rows.length);
    if (!rows.length) {
      if (inquiriesEmpty) inquiriesEmpty.hidden = false;
      return;
    }
    if (inquiriesEmpty) inquiriesEmpty.hidden = true;

    rows.forEach(function (it) {
      if (!it) return;
      var card = el("article", "inquiry-item");
      card.setAttribute("data-id", String(it.id == null ? "" : it.id));

      var top = el("div", "inquiry-top");
      var who = el("div", "inquiry-who");
      who.appendChild(el("strong", "inquiry-name", it.company || it.name || "-"));
      who.appendChild(el("span", "inquiry-type", it.category || it.inquiry_type || "-"));
      top.appendChild(who);
      top.appendChild(el("time", "inquiry-time", formatKst(it.created_at)));
      card.appendChild(top);

      var meta = el("div", "inquiry-meta");
      var phoneText = String(it.phone || "");
      var tel = el("a", "inquiry-phone", phoneText || "-");
      tel.href = "tel:" + phoneText.replace(/[^0-9+]/g, "");
      meta.appendChild(tel);
      card.appendChild(meta);

      if (it.message) card.appendChild(el("p", "inquiry-msg", it.message));

      var actions = el("div", "inquiry-actions");
      var del = el("button", "abtn abtn-danger abtn-sm inquiry-del", "삭제");
      del.type = "button";
      del.setAttribute("aria-label", (it.company || "문의") + " 삭제");
      del.addEventListener("click", function () { deleteInquiry(it); });
      actions.appendChild(del);
      card.appendChild(actions);

      inquiriesList.appendChild(card);
    });
  }

  function loadInquiries() {
    if (!inquiriesList) return;
    inquiries = SB.loadInquiries().slice().sort(function (a, b) {
      var ta = new Date(a && a.created_at).getTime() || 0;
      var tb = new Date(b && b.created_at).getTime() || 0;
      return tb - ta;
    });
    if (inquiriesMsg) setMsg(inquiriesMsg, "", "");
    renderInquiries();
  }

  function deleteInquiry(it) {
    if (!it) return;
    if (!window.confirm("이 문의를 삭제할까요?\n\n" + (it.company || "") + " · " + formatKst(it.created_at))) return;
    var list = SB.loadInquiries().filter(function (x) { return x && x.id !== it.id; });
    SB.saveInquiries(list);
    loadInquiries();
    toast("문의를 삭제했습니다.");
  }

  if (inquiriesRefreshBtn) {
    inquiriesRefreshBtn.addEventListener("click", function () {
      loadInquiries();
      toast("문의 내역을 새로고침했습니다.");
    });
  }

  /* ---------- 아코디언 섹션 패널 (초기 모두 접힘 · 헤더 클릭 시 펼침) ---------- */
  function setAccOpen(panel, open) {
    var head = $(".acc-head", panel);
    var body = $(".acc-body", panel);
    var toggle = $(".acc-toggle", panel);
    if (!head || !body) return;
    panel.classList.toggle("is-open", open);
    head.setAttribute("aria-expanded", open ? "true" : "false");
    if ("inert" in body) body.inert = !open;
    if (toggle) toggle.textContent = open ? "▴ 접기" : "▾ 펼치기";
  }

  var accPanels = $all(".acc-panel");
  accPanels.forEach(function (panel) {
    var head = $(".acc-head", panel);
    var body = $(".acc-body", panel);
    if (!head || !body) return;
    setAccOpen(panel, false);
    head.addEventListener("click", function () {
      setAccOpen(panel, !panel.classList.contains("is-open"));
    });
  });

  if (inquiriesTopBtn) {
    inquiriesTopBtn.addEventListener("click", function () {
      if (inquiriesPanel) setAccOpen(inquiriesPanel, true);
      var body = $("#accInquiriesBody");
      if (body && body.scrollIntoView) body.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- 시작 ---------- */
  applySession(sessionGet());
})();
