/* =========================================================
   별 보는 개똥벌래 — 기본 콘텐츠 · 저장소 공통 모듈
   · 홈페이지와 어드민이 같은 기본값을 공유합니다.
   · 현재 정적 호스팅이므로 브라우저 localStorage에 저장합니다.
   ========================================================= */
(function () {
  "use strict";

  var SITE_KEY = "starbug_site_v1";
  var INQUIRY_KEY = "starbug_inquiries_v1";
  var ADMIN_SESSION_KEY = "starbug_admin_session_v1";

  var DEFAULT_CONTENT = {
    brand: {
      name: "별 보는 개똥벌래",
      latin: "STAR-GAZING FIREFLY",
      tagline: "크리에이티브 광고 스튜디오"
    },
    hero: {
      badge: "크리에이티브 광고 스튜디오",
      titleLine1: "작은 빛이",
      titleLine2: "밤을 바꿉니다.",
      sub: "기획부터 제작·집행까지. 브랜드가 가장 오래 빛나는 자리를 함께 만드는 광고 스튜디오입니다.",
      cta1: "광고 문의하기",
      cta2: "작업물 보기",
      artLabel: "FEATURED — 2026",
      artCaption: "브랜드 키비주얼 캠페인 시안 · 밤의 숲",
      sideNote: "BRAND · CONTENT · FILM — MADE TO GLOW"
    },
    manifesto: {
      eyebrow: "MANIFESTO",
      line1: "우리는 밤을 없애려 하지 않습니다.",
      line2: "밤에 가장 오래 빛나는 방법을 만듭니다.",
      pillars: [
        {
          title: "기획 → 제작 → 집행",
          desc: "기획과 제작이 따로 놀지 않도록, 한 팀이 처음부터 끝까지 맡습니다."
        },
        {
          title: "한 팀처럼, 한 흐름으로",
          desc: "광고주·디자이너·영상팀이 같은 언어로 움직입니다."
        },
        {
          title: "숫자로 확인하는 빛",
          desc: "조회수·유입·문의까지, 캠페인 뒤에 남는 결과를 함께 봅니다."
        }
      ]
    },
    works: {
      eyebrow: "SELECTED WORKS",
      title: "빛이 머문 자리들",
      sub: "업종과 목적이 다른 캠페인을 에디토리얼하게 풀어냈습니다. 아래 작업물은 모두 포트폴리오 시안·예시입니다.",
      filters: [
        { key: "all", label: "전체" },
        { key: "sns", label: "SNS·숏폼" },
        { key: "search", label: "검색·콘텐츠" },
        { key: "brand", label: "브랜딩" }
      ],
      cards: [
        {
          id: "w1",
          cat: "sns",
          catLabel: "SNS·숏폼",
          title: "불금엔 매콤 한 입",
          type: "외식·로컬 매장 캠페인 예시",
          summary: "릴스 한 편으로 금요일 저녁 예약을 부르는 맛의 순간을 담았습니다.",
          goal: "주말 예약·방문 전환",
          strategy: "첫 3초 클로즈업 자극 · 다이닝태그 음악 · 지역 해시태그 · 예약 링크 스토리",
          deliverables: "릴스 3편 · 쇼츠 컷 · 카드뉴스 4장 · 예약 CTA",
          image: "assets/img/work-01.jpg",
          size: "span-7",
          aspect: "wide",
          sampleNote: "시안·예시"
        },
        {
          id: "w2",
          cat: "sns",
          catLabel: "SNS·숏폼",
          title: "아침을 바꾸는 앰버 리추얼",
          type: "뷰티·스킨케어 릴스 예시",
          summary: "빛과 질감으로만 제품의 존재감을 말하는 뷰티 숏폼 시안.",
          goal: "신제품 인지도·저장 유도",
          strategy: "자연광 스틸컷 · ASMR 텍스처 클로즈업 · 15초 세로 영상 · 인플루언서 시딩",
          deliverables: "릴스 4편 · 썸네일 · 상세페이지 컷",
          image: "assets/img/work-02.jpg",
          size: "span-5",
          aspect: "tall",
          sampleNote: "시안·예시"
        },
        {
          id: "w3",
          cat: "search",
          catLabel: "검색·콘텐츠",
          title: "동네 카페를 오늘의 목적지로",
          type: "로컬 카페 검색·블로그 예시",
          summary: "검색하는 사람의 질문에 답하는 콘텐츠로 방문을 설계했습니다.",
          goal: "플레이스 유입·저장·길찾기",
          strategy: "키워드 진단 · 플레이스 최적화 · 블로그 후기 톤 콘텐츠 · 체험단 운영",
          deliverables: "블로그 8편 · 플레이스 사진 교체 · 키워드 세트",
          image: "assets/img/work-03.jpg",
          size: "span-5",
          aspect: "tall",
          sampleNote: "시안·예시"
        },
        {
          id: "w4",
          cat: "search",
          catLabel: "검색·콘텐츠",
          title: "상담 전에 신뢰를 만드는 글",
          type: "전문 서비스 콘텐츠 예시",
          summary: "구매 전에 찾아보는 질문을 정면으로 다루는 신뢰형 콘텐츠 시안.",
          goal: "문의 전환·신뢰 구축",
          strategy: "고객 질문 수집 · 전문가 인터뷰 · 검색 상단 제목 설계 · 상담 유도 CTA",
          deliverables: "콘텐츠 6편 · 상세페이지 카피 · FAQ 설계",
          image: "assets/img/work-04.jpg",
          size: "span-7",
          aspect: "wide",
          sampleNote: "시안·예시"
        },
        {
          id: "w5",
          cat: "brand",
          catLabel: "브랜딩",
          title: "팝업에서 만나는 브랜드의 밤",
          type: "팝업 스토어 브랜딩 예시",
          summary: "공간·조명·굿즈까지 하나의 장면으로 묶은 오프라인 브랜드 시안.",
          goal: "런칭 화제성·체험형 인지",
          strategy: "공간 콘셉트 · 사인 시스템 · 현장 콘텐츠 촬영 · 방문 인증 이벤트",
          deliverables: "공간 그래픽 · 포스터 · 굿즈 · 현장 영상",
          image: "assets/img/work-05.jpg",
          size: "span-8",
          aspect: "wide",
          sampleNote: "시안·예시"
        },
        {
          id: "w6",
          cat: "brand",
          catLabel: "브랜딩",
          title: "밤의 숲에서 영감을 얻다",
          type: "브랜드 키비주얼 캠페인 예시",
          summary: "작은 빛 하나로 브랜드의 태도를 보여 주는 키비주얼 시안.",
          goal: "브랜드 아이덴티티 정립",
          strategy: "키비주얼 촬영 · 컬러 시스템 · 로고 리프레시 · 적용 가이드",
          deliverables: "키비주얼 4컷 · 브랜드 가이드 · 명함·패키지 목업",
          image: "assets/img/hero-featured.jpg",
          size: "span-4",
          aspect: "tall",
          sampleNote: "시안·예시"
        }
      ]
    },
    services: {
      eyebrow: "WHAT WE DO",
      title: "빛을 만드는 네 가지 방법",
      sub: "필요한 만큼만, 그러나 끝까지. 광고에 필요한 모든 과정을 한 자리에서 다룹니다.",
      mediaNote: "주요 매체 — 네이버 · 인스타그램 · 유튜브 · 틱톡 · 카카오 · 당근 · 구글",
      items: [
        {
          no: "01",
          title: "SNS·숏폼 광고",
          desc: "인스타그램 릴스, 유튜브 쇼츠, 틱톡. 스크롤을 멈추게 하는 첫 3초를 설계하고 기획·촬영·편집·운영까지 맡습니다.",
          tags: ["인스타그램 릴스", "유튜브 쇼츠", "틱톡", "숏폼 운영"],
          preview: "assets/img/work-01.jpg",
          previewCaption: "릴스 캠페인 시안"
        },
        {
          no: "02",
          title: "검색·콘텐츠 마케팅",
          desc: "고객이 검색하는 순간에 먼저 닿도록 네이버 플레이스·블로그·파워링크를 진단하고, 신뢰를 쌓는 콘텐츠를 만듭니다.",
          tags: ["네이버 플레이스", "블로그 콘텐츠", "파워링크", "키워드 설계"],
          preview: "assets/img/work-03.jpg",
          previewCaption: "로컬 검색 콘텐츠 시안"
        },
        {
          no: "03",
          title: "브랜드·홈페이지",
          desc: "로고와 컬러, 말투까지 하나의 태도로 정리합니다. 상세페이지·원페이지 홈페이지·브랜드 가이드를 함께 만듭니다.",
          tags: ["브랜드 아이덴티티", "상세페이지", "원페이지 홈페이지", "브랜드 가이드"],
          preview: "assets/img/work-05.jpg",
          previewCaption: "팝업·브랜드 공간 시안"
        },
        {
          no: "04",
          title: "영상·디자인 제작",
          desc: "캠페인 영상, 포스터, 패키지, 카드뉴스까지. 기획의 의도를 놓치지 않는 디자인과 영상을 제작합니다.",
          tags: ["캠페인 영상", "포스터·키비주얼", "패키지", "카드뉴스"],
          preview: "assets/img/work-04.jpg",
          previewCaption: "크리에이티브 데스크 시안"
        }
      ]
    },
    values: {
      eyebrow: "WHY US",
      title: "왜 별 보는 개똥벌래인가",
      sub: "화려한 말보다, 끝까지 책임지는 방식으로 일합니다.",
      items: [
        {
          title: "기획부터 제작까지 원스톱",
          desc: "기획사와 제작사를 오가지 않아도 됩니다. 한 팀이 처음부터 끝까지 이어서 맡습니다."
        },
        {
          title: "데이터로 보는 성과 리포트",
          desc: "조회수·저장·유입·문의까지 캠페인의 결과를 숫자로 정리해 드립니다."
        },
        {
          title: "업종 맞춤 소규모 예산 설계",
          desc: "동네 가게의 작은 예산도, 신제품 런칭도. 목적에 맞게 쪼개고 골라서 제안합니다."
        },
        {
          title: "투명한 단가·전담 소통",
          desc: "숨은 비용 없이 항목별 단가를 먼저 공개하고, 담당자가 직접 소통합니다."
        }
      ]
    },
    process: {
      eyebrow: "HOW WE WORK",
      title: "빛을 켜는 네 단계",
      sub: "복잡한 절차 없이, 필요한 순간마다 함께합니다.",
      steps: [
        { no: "01", title: "진단", desc: "브랜드와 시장을 먼저 봅니다. 지금의 문제와 기회를 짧게 정리합니다." },
        { no: "02", title: "컨셉", desc: "한 줄의 캠페인 메시지와 채널·예산 계획을 제안합니다." },
        { no: "03", title: "제작", desc: "기획·촬영·편집·디자인을 한 팀이 일정에 맞춰 완성합니다." },
        { no: "04", title: "확산", desc: "매체 집행과 운영, 그리고 숫자로 남는 성과 리포트까지." }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "자주 묻는 질문",
      items: [
        {
          q: "예산이 크지 않아도 진행할 수 있나요?",
          a: "네. 소규모 매장도 부담 없는 범위에서 시작할 수 있도록, 필요한 것만 골라 단계별로 제안합니다. 상담 후 예산에 맞는 최소 구성부터 안내드립니다."
        },
        {
          q: "제작 기간은 얼마나 걸리나요?",
          a: "숏폼 1편은 보통 1~2주, 콘텐츠 캠페인은 2~4주 정도가 걸립니다. 일정은 상담 후 작업 범위에 맞춰 확정합니다."
        },
        {
          q: "계약 기간은 어떻게 되나요?",
          a: "단건 제작부터 월 단위 운영까지 선택할 수 있습니다. 정해진 최소 기간은 없고, 필요한 기간만 계약합니다."
        },
        {
          q: "성과 리포트는 어떻게 확인하나요?",
          a: "캠페인 종료 후 채널별 조회·저장·유입·문의 수치를 정리한 리포트를 보내드립니다. 운영 기간에는 중간 공유도 가능합니다."
        },
        {
          q: "수정 횟수는 어디까지 가능한가요?",
          a: "기본 2회 수정이 포함되어 있고, 추가 수정은 범위에 따라 협의합니다. 초안 단계에서 방향을 충분히 잡아 수정을 줄이는 방식을 권합니다."
        }
      ]
    },
    contact: {
      eyebrow: "CONTACT",
      title: "다음 빛을 같이 만듭니다.",
      sub: "지금 생각 중인 아이디어를 한 줄만 남겨 주세요. 확인 후 편한 방법으로 답을 드립니다.",
      hours: "평일 09:00 — 18:00",
      phone: "",
      phonePlaceholder: "번호 등록 예정",
      email: "",
      emailPlaceholder: "이메일 등록 예정",
      kakaoUrl: "",
      kakaoPlaceholder: "카카오톡 채널 준비 중",
      categories: ["SNS·숏폼", "검색·콘텐츠", "브랜드·홈페이지", "영상·디자인", "아직 고민 중"],
      notice: "현재 문의는 데모로 이 브라우저에만 저장됩니다."
    },
    footer: {
      company: "별 보는 개똥벌래",
      ceo: "등록 예정",
      bizNo: "등록 예정",
      phone: "등록 예정",
      email: "",
      address: "등록 예정",
      copyright: "© 2026 별 보는 개똥벌래.",
      note: "포트폴리오 작업물은 모두 시안·예시입니다."
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function isPlainObject(v) {
    return v && typeof v === "object" && !Array.isArray(v);
  }

  /* 기본값 + 저장값 병합 (배열은 저장값으로 교체) */
  function deepMerge(base, override) {
    if (Array.isArray(override)) return clone(override);
    if (!isPlainObject(override)) return override !== undefined ? override : base;
    var out = isPlainObject(base) ? clone(base) : {};
    Object.keys(override).forEach(function (k) {
      var bv = isPlainObject(base) ? base[k] : undefined;
      out[k] = isPlainObject(override[k]) || Array.isArray(override[k])
        ? deepMerge(bv, override[k])
        : override[k];
    });
    return out;
  }

  function storageGet(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadContent() {
    var saved = storageGet(SITE_KEY);
    if (!saved || typeof saved !== "object") return clone(DEFAULT_CONTENT);
    return deepMerge(DEFAULT_CONTENT, saved);
  }

  function saveContent(content) {
    return storageSet(SITE_KEY, content);
  }

  function resetContent() {
    try { window.localStorage.removeItem(SITE_KEY); } catch (e) {}
    return clone(DEFAULT_CONTENT);
  }

  function loadInquiries() {
    var list = storageGet(INQUIRY_KEY);
    return Array.isArray(list) ? list : [];
  }

  function saveInquiries(list) {
    return storageSet(INQUIRY_KEY, Array.isArray(list) ? list.slice(0, 100) : []);
  }

  window.STARBUG = {
    SITE_KEY: SITE_KEY,
    INQUIRY_KEY: INQUIRY_KEY,
    ADMIN_SESSION_KEY: ADMIN_SESSION_KEY,
    DEFAULT_CONTENT: DEFAULT_CONTENT,
    clone: clone,
    deepMerge: deepMerge,
    loadContent: loadContent,
    saveContent: saveContent,
    resetContent: resetContent,
    loadInquiries: loadInquiries,
    saveInquiries: saveInquiries
  };
})();
