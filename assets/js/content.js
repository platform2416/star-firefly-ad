/* =========================================================
   별 보는 개똥벌래 — 기본 콘텐츠 · 저장소 공통 모듈
   · 홈페이지와 어드민이 같은 기본값을 공유합니다.
   · 현재 정적 호스팅이므로 브라우저 localStorage에 저장합니다.
   ========================================================= */
(function () {
  "use strict";

  var SITE_KEY = "starbug_site_v3";
  var INQUIRY_KEY = "starbug_inquiries_v1";
  var ADMIN_SESSION_KEY = "starbug_admin_session_v1";

  var DEFAULT_CONTENT = {
    brand: {
      name: "별 보는 개똥벌래",
      latin: "STAR-GAZING FIREFLY",
      tagline: "블로그 광고 · 홈페이지 제작"
    },
    hero: {
      badge: "블로그 광고 · 홈페이지 제작",
      titleLine1: "블로그로 부르고,",
      titleLine2: "홈페이지로 잡습니다.",
      sub: "네이버 블로그 광고부터 사장님 맞춤형 홈페이지 제작까지. 손님이 검색하고 바로 문의하게 만듭니다.",
      cta1: "무료 상담·견적 문의",
      cta2: "제작 사례 보기",
      artLabel: "WEB · BLOG STUDIO — 2026",
      artCaption: "홈페이지 제작 시안 · 블로그와 웹 작업실",
      sideNote: "BLOG AD · HOMEPAGE · LANDING — MADE TO CONVERT"
    },
    manifesto: {
      eyebrow: "MANIFESTO",
      line1: "노출만 되는 광고가 아니라",
      line2: "문의로 이어지는 글과 화면을 만듭니다.",
      pillars: [
        {
          title: "검색 유입 설계",
          desc: "지역·업종 키워드 중심으로 손님이 실제로 검색하는 단어에 맞춰 블로그 포스팅을 기획합니다."
        },
        {
          title: "전환 중심 홈페이지",
          desc: "모바일에서 한 번에 보이는 구성과 바로 누르는 문의 버튼까지. 사장님 업종에 맞춘 화면을 만듭니다."
        },
        {
          title: "꾸준한 운영·관리",
          desc: "발행 일정 관리와 성과 리포트로 어떤 글이 문의로 이어졌는지 함께 확인합니다."
        }
      ]
    },
    works: {
      eyebrow: "SELECTED WORKS",
      title: "이런 글과 화면을 만듭니다",
      sub: "여수시 동네·업종별 블로그 광고·홈페이지 제작 시안입니다. 아래 작업물은 모두 실제 고객사 사례가 아닌 시안·예시입니다.",
      filters: [
        { key: "all", label: "전체" },
        { key: "blog", label: "블로그 광고" },
        { key: "home", label: "홈페이지 제작" },
        { key: "both", label: "블로그+홈페이지" }
      ],
      cards: [
        {
          id: "w1",
          cat: "blog",
          catLabel: "블로그 광고",
          title: "여수시 공화동 식당 블로그 광고",
          type: "공화동 식사·회식 키워드 상위노출 시안",
          summary: "이순신광장·여수엑스포 인근에서 식사·회식 장소를 검색하는 손님을 겨냥해 공화동 식당 블로그 글을 꾸준히 발행하는 시안입니다.",
          goal: "여수 공화동 지역 검색 유입 · 식사·회식 방문",
          strategy: "공화동·이순신광장·여수엑스포 인근 식사·회식 키워드 선정 · 사장님 인터뷰 원고 · 메뉴·매장 사진 구성 · 주 3회 발행",
          deliverables: "블로그 포스팅 12편 · 여수 공화동 키워드 세트 · 사진 가이드",
          image: "assets/img/work-01.jpg",
          size: "span-7",
          aspect: "wide",
          sampleNote: "시안·예시"
        },
        {
          id: "w2",
          cat: "home",
          catLabel: "홈페이지 제작",
          title: "여수시 학동 인테리어 원페이지 홈페이지",
          type: "학동·여천 리모델링 시공 사례형 시안",
          summary: "학동·여천 일대 아파트와 상가 리모델링 시공 사례·과정·견적 문의까지 한 화면에 담은 오픈형 원페이지 홈페이지 시안입니다.",
          goal: "학동·여천 리모델링 견적 문의 접수",
          strategy: "시공 전후 사례 중심 구성 · 모바일 먼저 설계 · 바로 견적 버튼 · 여수 학동·여천 주거·상권 안내",
          deliverables: "원페이지 홈페이지 · 모바일 화면 · 문의 폼 연결",
          image: "assets/img/work-06.jpg",
          size: "span-5",
          aspect: "tall",
          sampleNote: "시안·예시"
        },
        {
          id: "w3",
          cat: "both",
          catLabel: "블로그+홈페이지",
          title: "여수시 문수동 학원 상담 패키지",
          type: "문수동·여서동 학부모 검색 + 상담 랜딩 시안",
          summary: "문수동·여서동 학원가 학부모 검색 키워드 블로그로 유입을 만들고, 랜딩페이지에서 상담 신청을 받는 통합 시안입니다.",
          goal: "문수동·여서동 학부모 상담 신청",
          strategy: "문수동·여서동 학원가 지역 키워드 공략 · 수업 후기형 포스팅 · 상담 랜딩 연결 · 예약 폼",
          deliverables: "블로그 8편 · 상담 랜딩페이지 · 예약 알림 문구",
          image: "assets/img/work-07.jpg",
          size: "span-5",
          aspect: "tall",
          sampleNote: "시안·예시"
        },
        {
          id: "w4",
          cat: "home",
          catLabel: "홈페이지 제작",
          title: "여수시 돌산읍 펜션·오션뷰 숙박 홈페이지",
          type: "돌산읍 바다 전망 숙박 예약 연결 시안",
          summary: "돌산읍 바다 전망 객실과 테라스 풍경을 앞세워 주말 여행객의 숙박 예약 문의로 연결하는 오션뷰 펜션 홈페이지 시안입니다.",
          goal: "돌산읍 오션뷰 숙박 예약 문의",
          strategy: "바다 전망 객실·테라스 사진 중심 구성 · 주말·연휴 여행객 숙박 키워드 안내 · 객실별 요금·입실 안내 · 모바일 예약 버튼 연결",
          deliverables: "숙박 홈페이지 · 객실 소개 화면 · 모바일 예약 문의 연결",
          image: "assets/img/work-11.jpg",
          size: "span-7",
          aspect: "wide",
          sampleNote: "시안·예시"
        },
        {
          id: "w5",
          cat: "home",
          catLabel: "홈페이지 제작",
          title: "여수시 소호동 뷰티·네일 예약 홈페이지",
          type: "소호동 원장님 1인샵 예약 전환 시안",
          summary: "소호동 1인샵 원장님이 시술 메뉴와 가격, 예약 가능 시간을 한 화면에 정리하고 예약 버튼으로 바로 연결하는 시안입니다.",
          goal: "소호동 1인샵 예약 전환 · 단골 유도",
          strategy: "시술 메뉴·가격 표 구성 · 전후 사진 배치 · 카카오톡 예약 연결 · 모바일 우선 설계",
          deliverables: "예약 연결 홈페이지 · 메뉴 안내 · 카카오톡 예약 버튼",
          image: "assets/img/work-09.jpg",
          size: "span-8",
          aspect: "wide",
          sampleNote: "시안·예시"
        },
        {
          id: "w6",
          cat: "blog",
          catLabel: "블로그 광고",
          title: "여수시 웅천동 카페·디저트 블로그 광고",
          type: "웅천 해변·신도심 카페 유입 콘텐츠 시안",
          summary: "웅천 해변과 신도심 카페를 찾는 사람의 질문에 답하는 콘텐츠로 방문과 저장, 길찾기를 이끄는 지역 블로그 시안입니다.",
          goal: "웅천동 카페 플레이스 유입 · 저장 · 길찾기",
          strategy: "웅천 해변·신도심 카페·디저트 키워드 진단 · 플레이스 사진 교체 · 후기 톤 블로그 콘텐츠 · 저장 유도 사진",
          deliverables: "블로그 8편 · 키워드 세트 · 플레이스 사진 구성",
          image: "assets/img/work-10.jpg",
          size: "span-4",
          aspect: "tall",
          sampleNote: "시안·예시"
        }
      ]
    },
    services: {
      eyebrow: "WHAT WE DO",
      title: "블로그와 홈페이지, 네 가지 서비스",
      sub: "키워드 기획부터 원고, 홈페이지 구성, 문의 연결까지. 필요한 것만 골라 맡기셔도 됩니다.",
      mediaNote: "주요 채널 — 네이버 블로그 · 네이버 플레이스 · 카카오톡 채널 · 인스타그램 · 개인 홈페이지",
      items: [
        {
          no: "01",
          title: "네이버 블로그 광고·대행",
          desc: "지역·업종 키워드를 먼저 잡고, 사장님 이야기를 사람 말투 원고로 씁니다. 이미지 구성과 꾸준한 발행까지 맡습니다.",
          tags: ["키워드 기획", "원고 작성", "이미지 구성", "꾸준한 발행"],
          preview: "assets/img/work-10.jpg",
          previewCaption: "블로그 광고 시안"
        },
        {
          no: "02",
          title: "홍보형 홈페이지 제작",
          desc: "PC·모바일 반응형으로 업체 소개, 서비스, 오시는 길, 문의 폼까지. 보는 사람이 바로 전화·문의 버튼을 누르게 만드는 홈페이지입니다.",
          tags: ["PC·모바일 반응형", "업체 소개", "서비스 안내", "오시는 길", "문의 폼"],
          preview: "assets/img/work-06.jpg",
          previewCaption: "홍보형 홈페이지 시안"
        },
        {
          no: "03",
          title: "원페이지·랜딩페이지 제작",
          desc: "이벤트·분양·모집·상담처럼 한 가지 목표에 집중하는 한 장 페이지. 처음 보는 사람도 끝까지 보고 신청하게 구성합니다.",
          tags: ["이벤트", "분양·모집", "상담 신청", "문의 전환"],
          preview: "assets/img/work-07.jpg",
          previewCaption: "원페이지·랜딩 시안"
        },
        {
          no: "04",
          title: "블로그 + 홈페이지 통합 패키지",
          desc: "검색에서 블로그로 유입되고, 홈페이지에서 상담을 접수하는 흐름을 한 번에 연결합니다. 블로그와 홈페이지가 한 팀처럼 움직입니다.",
          tags: ["검색 유입", "상담 접수", "연동 구성", "운영 리포트"],
          preview: "assets/img/work-09.jpg",
          previewCaption: "통합 패키지 시안"
        }
      ]
    },
    values: {
      eyebrow: "WHY US",
      title: "왜 별 보는 개똥벌래인가",
      sub: "블로그 광고와 홈페이지 제작, 두 가지를 한 곳에서 책임집니다.",
      items: [
        {
          title: "AI 티 없는 사람 말투 원고",
          desc: "검색에만 맞춘 기계적인 글 대신, 동네 사장님이 말하듯 자연스러운 원고를 씁니다."
        },
        {
          title: "모바일 최적화 빠른 제작",
          desc: "손님 대부분은 휴대폰으로 봅니다. 모바일 화면부터 먼저 보고, 빠르게 오픈합니다."
        },
        {
          title: "관리자 화면에서 직접 수정",
          desc: "홈페이지 관리자 화면에서 문구·사진·공지를 사장님이 직접 바꿀 수 있습니다."
        },
        {
          title: "투명한 견적 · 부담 없는 월 관리",
          desc: "항목별 견적을 먼저 공개하고, 매달 부담 없는 범위에서 운영·관리를 이어 갑니다."
        }
      ]
    },
    process: {
      eyebrow: "HOW WE WORK",
      title: "진행은 이렇게 합니다",
      sub: "상담부터 발행·오픈까지, 네 단계로 진행합니다.",
      steps: [
        { no: "01", title: "업종·키워드 상담", desc: "업종과 지역, 손님이 실제로 검색하는 키워드를 함께 정리합니다." },
        { no: "02", title: "기획·구성안 전달", desc: "블로그 발행 계획과 홈페이지 메뉴·구성안을 먼저 보여 드립니다." },
        { no: "03", title: "원고·홈페이지 제작", desc: "사람 말투 원고와 모바일 최적화 홈페이지를 약속한 일정에 맞춰 만듭니다." },
        { no: "04", title: "오픈·발행 및 리포트", desc: "블로그 발행을 시작하고 홈페이지를 오픈한 뒤, 유입과 문의 결과를 리포트로 정리합니다." }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "자주 묻는 질문",
      items: [
        {
          q: "블로그 대행 비용은 어떻게 되나요?",
          a: "발행 횟수와 원고 범위에 따라 달라집니다. 상담 후 필요한 구성만 골라 항목별로 투명하게 견적을 드리니, 작은 예산으로도 시작할 수 있습니다."
        },
        {
          q: "홈페이지 제작 기간은 얼마나 걸리나요?",
          a: "원페이지는 보통 1~2주, 여러 페이지 홈페이지는 2~4주 정도 걸립니다. 사진과 자료가 준비된 정도에 따라 상담 때 정확한 일정을 안내드립니다."
        },
        {
          q: "원고에 AI 티가 나지 않을까요?",
          a: "검색 키워드에만 맞춘 기계식 글은 쓰지 않습니다. 사장님 인터뷰와 매장 이야기를 바탕으로 사람이 말하듯 자연스러운 원고를 씁니다. 초안 단계에서 수정도 충분히 잡아 드립니다."
        },
        {
          q: "홈페이지를 제가 직접 수정할 수 있나요?",
          a: "네. 관리자 화면이 있어 문구·사진·공지·연락처를 직접 바꿀 수 있습니다. 복잡한 기능 없이 한 화면에서 바로 수정하는 방식입니다."
        },
        {
          q: "계약 기간과 유지보수는 어떻게 되나요?",
          a: "정해진 최소 기간은 없고, 단건 제작부터 월 단위 운영까지 선택할 수 있습니다. 홈페이지 오픈 후에는 부담 없는 월 관리로 문구 수정·발행·호스팅 점검을 이어 갑니다."
        }
      ]
    },
    contact: {
      eyebrow: "CONTACT",
      title: "무료 상담·견적 문의",
      sub: "업종과 지역, 하고 싶은 일을 한 줄만 남겨 주세요. 확인 후 편한 방법으로 답을 드립니다.",
      hours: "평일 09:00 — 18:00",
      phone: "",
      phonePlaceholder: "번호 등록 예정",
      email: "",
      emailPlaceholder: "이메일 등록 예정",
      kakaoUrl: "",
      kakaoPlaceholder: "카카오톡 채널 준비 중",
      categories: ["블로그 광고", "홈페이지 제작", "원페이지·랜딩", "통합 패키지"],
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
