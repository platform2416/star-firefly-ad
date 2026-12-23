/* =========================================================
   별 보는 개똥벌래 — 홈페이지 스크립트
   ========================================================= */
(function () {
  "use strict";

  var SB = window.STARBUG;
  if (!SB) return;

  var content = SB.loadContent();
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
  function toList(v) {
    if (Array.isArray(v)) return v;
    if (typeof v === "string") return v.split(/[\n,]/).map(function (s) { return s.trim(); }).filter(Boolean);
    return [];
  }

  /* ---------- 간단 문구 바인딩 ---------- */
  function bindCopy() {
    $all("[data-c]").forEach(function (node) {
      var val = getPath(content, node.getAttribute("data-c"));
      if (val !== "" && val != null) node.textContent = String(val);
    });
    if (content.brand && content.brand.name) {
      document.title = content.brand.name + " | " + (content.brand.tagline || "크리에이티브 광고 스튜디오");
    }
  }

  /* ---------- 매니페스토 기둥 3개 ---------- */
  function renderManifesto() {
    var wrap = $("#manifestoPillars");
    if (!wrap) return;
    var pillars = toList(content.manifesto && content.manifesto.pillars);
    wrap.innerHTML = pillars.map(function (p, i) {
      return '<article class="pillar">' +
        '<span class="pillar-no">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<h3 class="pillar-title">' + esc(p.title || "") + '</h3>' +
        '<p class="pillar-desc">' + esc(p.desc || "") + '</p>' +
        '</article>';
    }).join("");
  }

  /* ---------- 작업물 (포트폴리오) ---------- */
  var worksState = { filter: "all", cards: [] };

  function renderWorkFilters() {
    var wrap = $("#workFilters");
    if (!wrap) return;
    var filters = toList(content.works && content.works.filters);
    if (!filters.length) filters = [{ key: "all", label: "전체" }];
    wrap.innerHTML = filters.map(function (f) {
      var active = f.key === worksState.filter;
      return '<button type="button" class="filter-btn' + (active ? " is-active" : "") + '" data-filter="' + esc(f.key) + '" aria-pressed="' + (active ? "true" : "false") + '">' + esc(f.label) + '</button>';
    }).join("");
    $all(".filter-btn", wrap).forEach(function (btn) {
      btn.addEventListener("click", function () {
        worksState.filter = btn.getAttribute("data-filter") || "all";
        renderWorkFilters();
        applyWorkFilter();
      });
    });
  }

  function renderWorks() {
    var grid = $("#workGrid");
    if (!grid) return;
    worksState.cards = toList(content.works && content.works.cards);
    grid.innerHTML = worksState.cards.map(function (c, i) {
      var aspectCls = c.aspect === "tall" ? " is-tall" : "";
      var sizeCls = "span-" + String(c.size || "span-7").replace("span-", "");
      var offsetCls = (i % 2 === 1) ? " is-offset" : "";
      var badge = c.sampleNote || "시안·예시";
      return '<article class="work-card ' + esc(sizeCls) + offsetCls + '" data-cat="' + esc(c.cat || "all") + '" data-work-id="' + esc(c.id || ("w" + i)) + '">' +
        '<button type="button" class="work-card-btn" aria-haspopup="dialog">' +
          '<span class="work-media' + aspectCls + '">' +
            '<img src="' + esc(c.image || "") + '" alt="' + esc((c.title || "작업물") + " — " + (c.type || "캠페인 시안")) + '" loading="lazy" decoding="async">' +
            '<span class="work-badge">' + esc(badge) + '</span>' +
          '</span>' +
          '<span class="work-info">' +
            '<span class="work-meta"><span class="work-cat">' + esc(c.catLabel || "") + '</span><span>NO. ' + String(i + 1).padStart(2, "0") + '</span></span>' +
            '<span class="work-title">' + esc(c.title || "") + '</span>' +
            '<span class="work-type">' + esc(c.type || "") + '</span>' +
            '<span class="work-more">캠페인 보기 <span aria-hidden="true">↗</span></span>' +
          '</span>' +
        '</button>' +
      '</article>';
    }).join("");

    $all(".work-card-btn", grid).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".work-card");
        openWorkModal(card ? card.getAttribute("data-work-id") : "", btn);
      });
    });
    applyWorkFilter();
  }

  function applyWorkFilter() {
    var grid = $("#workGrid");
    if (!grid) return;
    $all(".work-card", grid).forEach(function (card) {
      var match = worksState.filter === "all" || card.getAttribute("data-cat") === worksState.filter;
      card.classList.toggle("is-filtered", !match);
    });
  }

  /* ---------- 작업물 모달 ---------- */
  var modal = $("#workModal");
  var lastModalTrigger = null;

  function openWorkModal(id, trigger) {
    if (!modal) return;
    var card = null;
    worksState.cards.forEach(function (c, i) {
      if ((c.id || ("w" + i)) === id) card = c;
    });
    if (!card) return;
    $("#wmImg").src = card.image || "";
    $("#wmImg").alt = (card.title || "작업물") + " — " + (card.type || "캠페인 시안");
    $("#wmCat").textContent = (card.catLabel || "") + " · 캠페인 시안";
    $("#wmTitle").textContent = card.title || "";
    $("#wmType").textContent = card.type || "";
    $("#wmSummary").textContent = card.summary || "";
    $("#wmGoal").textContent = card.goal || "-";
    $("#wmStrategy").textContent = card.strategy || "-";
    $("#wmDeliverables").textContent = card.deliverables || "-";
    lastModalTrigger = trigger || null;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeWorkModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastModalTrigger && lastModalTrigger.focus) lastModalTrigger.focus();
    lastModalTrigger = null;
  }

  if (modal) {
    $all("[data-modal-close]", modal).forEach(function (node) {
      node.addEventListener("click", closeWorkModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeWorkModal();
    });
  }

  /* ---------- 서비스: 번호 붙은 인터랙티브 리스트 ---------- */
  var svcState = { active: 0, previewIdx: 0 };
  var svcItems = [];

  function previewService(idx) {
    var items = svcItems;
    if (!items.length) return;
    if (idx < 0 || idx >= items.length) return;
    if (svcState.previewIdx === idx) return;
    svcState.previewIdx = idx;
    var it = items[idx] || {};
    var fig = $(".svc-preview-figure");
    var img = $("#svcPreviewImg");
    if (fig && img) {
      fig.classList.add("is-changing");
      var src = it.preview || "";
      var apply = function () {
        img.src = src;
        img.alt = (it.previewCaption || it.title || "서비스 미리보기") + " (시안)";
        fig.classList.remove("is-changing");
      };
      if (img.getAttribute("src") === src) {
        fig.classList.remove("is-changing");
      } else {
        window.setTimeout(apply, reduceMotion ? 0 : 190);
      }
    }
    var cap = $("#svcPreviewCaption");
    var no = $("#svcPreviewNo");
    if (cap) cap.textContent = it.previewCaption || "";
    if (no) no.textContent = it.no || String(idx + 1).padStart(2, "0");
  }

  function setServiceOpen(idx) {
    svcState.active = idx;
    $all(".svc-item").forEach(function (item, i) {
      var open = i === idx;
      item.classList.toggle("is-open", open);
      item.classList.toggle("is-active", open);
      var head = $(".svc-head", item);
      if (head) head.setAttribute("aria-expanded", open ? "true" : "false");
    });
    previewService(idx);
  }

  function renderServices() {
    var list = $("#serviceList");
    if (!list) return;
    svcItems = toList(content.services && content.services.items);
    list.innerHTML = svcItems.map(function (s, i) {
      var no = s.no || String(i + 1).padStart(2, "0");
      var tags = toList(s.tags).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("");
      var openCls = i === 0 ? " is-open is-active" : "";
      return '<article class="svc-item' + openCls + '" data-index="' + i + '">' +
        '<h3 class="svc-h"><button type="button" class="svc-head" aria-expanded="' + (i === 0 ? "true" : "false") + '" aria-controls="svcPanel' + i + '">' +
          '<span class="svc-no">' + esc(no) + '</span>' +
          '<span class="svc-name">' + esc(s.title || "") + '</span>' +
          '<span class="svc-icon" aria-hidden="true">＋</span>' +
        '</button></h3>' +
        '<div class="svc-panel" id="svcPanel' + i + '" role="region">' +
          '<div class="svc-panel-inner"><div class="svc-panel-body">' +
            '<p class="svc-desc">' + esc(s.desc || "") + '</p>' +
            '<div class="svc-inline-media"><img src="' + esc(s.preview || "") + '" alt="' + esc((s.previewCaption || s.title || "") + " (시안)") + '" loading="lazy"></div>' +
            '<ul class="svc-tags">' + tags + '</ul>' +
          '</div></div>' +
        '</div>' +
      '</article>';
    }).join("");

    $all(".svc-item", list).forEach(function (item, i) {
      var head = $(".svc-head", item);
      if (!head) return;
      head.addEventListener("click", function () {
        if (svcState.active === i && item.classList.contains("is-open")) {
          setServiceOpen(-1);
        } else {
          setServiceOpen(i);
        }
      });
      head.addEventListener("mouseenter", function () {
        if (window.matchMedia && window.matchMedia("(hover: hover)").matches) previewService(i);
      });
      head.addEventListener("focus", function () { previewService(i); });
    });

    svcState.active = 0;
    svcState.previewIdx = -1;
    previewService(0);
  }

  /* ---------- 왜 별 보는 개똥벌래인가 ---------- */
  function renderValues() {
    var list = $("#valueList");
    if (!list) return;
    var items = toList(content.values && content.values.items);
    list.innerHTML = items.map(function (v, i) {
      return '<li class="value-item">' +
        '<span class="value-no">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<div><h3 class="value-title">' + esc(v.title || "") + '</h3>' +
        '<p class="value-desc">' + esc(v.desc || "") + '</p></div>' +
      '</li>';
    }).join("");
  }

  /* ---------- 진행 방식 ---------- */
  function renderProcess() {
    var list = $("#processList");
    if (!list) return;
    var steps = toList(content.process && content.process.steps);
    list.innerHTML = steps.map(function (s, i) {
      return '<li class="step">' +
        '<span class="step-no">' + esc(s.no || String(i + 1).padStart(2, "0")) + '</span>' +
        '<h3 class="step-title">' + esc(s.title || "") + '</h3>' +
        '<p class="step-desc">' + esc(s.desc || "") + '</p>' +
      '</li>';
    }).join("");
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    var list = $("#faqList");
    if (!list) return;
    var items = toList(content.faq && content.faq.items);
    list.innerHTML = items.map(function (f, i) {
      return '<div class="faq-item">' +
        '<button type="button" class="faq-q" id="faqQ' + i + '" aria-expanded="false" aria-controls="faqA' + i + '">' +
          '<span class="faq-idx">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="faq-qtext">' + esc(f.q || "") + '</span>' +
          '<span class="faq-plus" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="faq-a" id="faqA' + i + '" role="region" aria-labelledby="faqQ' + i + '">' +
          '<div class="faq-a-inner"><p>' + esc(f.a || "") + '</p></div>' +
        '</div>' +
      '</div>';
    }).join("");

    $all(".faq-item", list).forEach(function (item) {
      var btn = $(".faq-q", item);
      btn.addEventListener("click", function () {
        var willOpen = !item.classList.contains("is-open");
        $all(".faq-item", list).forEach(function (other) {
          other.classList.remove("is-open");
          var b = $(".faq-q", other);
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- 문의하기 ---------- */
  function renderContact() {
    var c = content.contact || {};
    var select = $("#cfCategory");
    if (select) {
      var cats = toList(c.categories);
      if (!cats.length) cats = ["문의하기"];
      select.innerHTML = '<option value="" disabled selected>관심 분야를 선택해 주세요</option>' +
        cats.map(function (cat) { return '<option value="' + esc(cat) + '">' + esc(cat) + '</option>'; }).join("");
    }
    var hours = $("#contactHours");
    if (hours) hours.textContent = c.hours || "";

    var phone = String(c.phone || "").trim();
    var email = String(c.email || "").trim();
    var kakao = String(c.kakaoUrl || "").trim();

    var phoneEl = $("#contactPhone");
    if (phoneEl) {
      if (phone) {
        phoneEl.className = "";
        phoneEl.innerHTML = '<a href="tel:' + esc(phone.replace(/[^0-9+]/g, "")) + '">' + esc(phone) + '</a>';
      } else {
        phoneEl.className = "is-placeholder";
        phoneEl.textContent = c.phonePlaceholder || "번호 등록 예정";
      }
    }
    var emailEl = $("#contactEmail");
    if (emailEl) {
      if (email) {
        emailEl.className = "";
        emailEl.innerHTML = '<a href="mailto:' + esc(email) + '">' + esc(email) + '</a>';
      } else {
        emailEl.className = "is-placeholder";
        emailEl.textContent = c.emailPlaceholder || "이메일 등록 예정";
      }
    }
    var kakaoEl = $("#contactKakao");
    if (kakaoEl) {
      if (kakao) {
        kakaoEl.className = "";
        kakaoEl.innerHTML = '<a href="' + esc(kakao) + '" target="_blank" rel="noopener noreferrer">카카오톡 채널 열기 ↗</a>';
      } else {
        kakaoEl.className = "is-placeholder";
        kakaoEl.textContent = c.kakaoPlaceholder || "카카오톡 채널 준비 중";
      }
    }

    var btns = $("#contactBtns");
    if (btns) {
      var html = "";
      if (phone) html += '<a class="contact-chip" href="tel:' + esc(phone.replace(/[^0-9+]/g, "")) + '"><span class="chip-dot"></span>전화 상담</a>';
      else html += '<span class="contact-chip is-placeholder"><span class="chip-dot"></span>전화 상담 · ' + esc(c.phonePlaceholder || "번호 등록 예정") + '</span>';
      if (kakao) html += '<a class="contact-chip" href="' + esc(kakao) + '" target="_blank" rel="noopener noreferrer"><span class="chip-dot"></span>카카오톡 상담</a>';
      else html += '<span class="contact-chip is-placeholder"><span class="chip-dot"></span>카카오톡 상담 · ' + esc(c.kakaoPlaceholder || "준비 중") + '</span>';
      btns.innerHTML = html;
    }
  }

  function initContactForm() {
    var form = $("#contactForm");
    var done = $("#contactDone");
    var errEl = $("#cfError");
    var again = $("#contactAgain");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var company = $("#cfCompany").value.trim();
      var phone = $("#cfPhone").value.trim();
      var category = $("#cfCategory").value;
      var message = $("#cfMessage").value.trim();

      var err = "";
      if (!company) err = "업체명을 입력해 주세요.";
      else if (!phone) err = "연락처를 입력해 주세요.";
      else if (!/^[0-9+\-\s()]{7,}$/.test(phone)) err = "연락처를 숫자와 - 로 정확히 입력해 주세요.";
      else if (!category) err = "관심 분야를 선택해 주세요.";
      else if (!message) err = "문의 내용을 한 줄 이상 적어 주세요.";

      if (err) {
        errEl.textContent = err;
        errEl.hidden = false;
        return;
      }
      errEl.hidden = true;

      var list = SB.loadInquiries();
      list.unshift({
        id: "inq_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        created_at: new Date().toISOString(),
        company: company,
        phone: phone,
        category: category,
        message: message
      });
      SB.saveInquiries(list.slice(0, 100));

      form.hidden = true;
      if (done) done.hidden = false;
      form.reset();
    });

    if (again) {
      again.addEventListener("click", function () {
        if (done) done.hidden = true;
        form.hidden = false;
        var c = $("#cfCompany");
        if (c) c.focus();
      });
    }
  }

  /* ---------- 푸터 ---------- */
  function renderFooter() {
    var f = content.footer || {};
    var parts = [];
    if (f.company) parts.push("상호 " + f.company);
    if (f.ceo) parts.push("대표자 " + f.ceo);
    if (f.bizNo) parts.push("사업자등록번호 " + f.bizNo);
    if (f.phone) parts.push("연락처 " + f.phone);
    if (f.email) parts.push("이메일 " + f.email);
    if (f.address) parts.push("주소 " + f.address);
    var biz = $("#footerBiz");
    if (biz) biz.textContent = parts.join("  ·  ");

    var copyText = $("#footerCopyText");
    if (copyText) {
      var copyright = String(f.copyright || "© 2026 별 보는 개똥벌래.");
      if (copyright.trim().charAt(0) === "©") {
        copyText.textContent = copyright.trim().slice(1).replace(/^(\S)/, " $1");
        if (copyText.textContent.indexOf(" ") !== 0) copyText.textContent = " " + copyright.trim().slice(1);
      } else {
        copyText.textContent = " " + copyright;
      }
    }
    var note = $("#footerNote");
    if (note) note.textContent = f.note || "";
  }

  /* ---------- 헤더 스크롤 상태 ---------- */
  function initHeader() {
    var header = $("#siteHeader");
    if (!header) return;
    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------- 반딧불이 캔버스 ---------- */
  function initFireflies() {
    var canvas = $("#fireflies");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var hero = canvas.parentElement;
    var W = 0, H = 0, dpr = 1;
    var particles = [];
    var rafId = null;
    var running = false;
    var visible = true;

    function makeParticles() {
      var area = W * H;
      var count = Math.max(12, Math.min(34, Math.round(area / 26000)));
      particles = [];
      for (var i = 0; i < count; i++) {
        var lime = Math.random() < 0.42;
        particles.push({
          bx: Math.random() * W,
          by: Math.random() * H,
          ax: 18 + Math.random() * 42,
          ay: 16 + Math.random() * 36,
          fx: 0.12 + Math.random() * 0.3,
          fy: 0.1 + Math.random() * 0.28,
          ph: Math.random() * Math.PI * 2,
          r: 1.1 + Math.random() * 2.1,
          fs: 0.4 + Math.random() * 0.9,
          color: lime ? "221,240,78" : "244,201,93",
          base: 0.35 + Math.random() * 0.45
        });
      }
    }

    function resize() {
      var rect = hero.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();
      draw(0);
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var x = p.bx + Math.sin(t * p.fx + p.ph) * p.ax + Math.sin(t * 0.21 + p.ph * 1.7) * 10;
        var y = p.by + Math.cos(t * p.fy + p.ph) * p.ay;
        if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
        var pulse = 0.5 + 0.5 * Math.sin(t * p.fs + p.ph * 2.1);
        var alpha = p.base * (0.45 + 0.55 * pulse);
        var glowR = p.r * 7;
        var g = ctx.createRadialGradient(x, y, 0, x, y, glowR);
        g.addColorStop(0, "rgba(" + p.color + "," + (alpha * 0.75).toFixed(3) + ")");
        g.addColorStop(0.4, "rgba(" + p.color + "," + (alpha * 0.26).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + p.color + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, glowR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(" + p.color + "," + Math.min(0.95, alpha + 0.3).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      if (!running) return;
      draw(now / 1000);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (reduceMotion || running) return;
      if (!visible || document.hidden) return;
      running = true;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    resize();
    window.addEventListener("resize", function () {
      stop();
      resize();
      if (reduceMotion) draw(0);
      else start();
    });

    if (!reduceMotion) {
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          visible = !!(entries[0] && entries[0].isIntersecting);
          if (visible) start(); else stop();
        }, { threshold: 0.02 });
        io.observe(hero);
      }
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop(); else start();
      });
      start();
    }
  }

  /* ---------- 스크롤 등장 ---------- */
  function armReveals() {
    if (reduceMotion) return;
    var targets = $all(".section-head, .work-card, .svc-item, .value-item, .step, .faq-item, .contact-head, .contact-form-wrap, .contact-info, .manifesto-title, .pillars, .values-intro, .faq-head");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("reveal", "is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ---------- 시작 ---------- */
  bindCopy();
  renderManifesto();
  renderWorkFilters();
  renderWorks();
  renderServices();
  renderValues();
  renderProcess();
  renderFaq();
  renderContact();
  initContactForm();
  renderFooter();
  initHeader();
  initFireflies();
  armReveals();
})();
