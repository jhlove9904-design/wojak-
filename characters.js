/**
 * 내장 Wojak 캐릭터 정의.
 * 저작권 문제가 없도록 모든 캐릭터는 직접 그린 단순화된 라인아트 SVG로 제공한다.
 * 각 SVG는 400x400 뷰박스를 사용하며 캔버스에 벡터로 렌더링된다.
 */

(function () {
  "use strict";

  const S = "#1c1c1c"; // 공통 선 색

  // 머리·목·어깨 공통 베이스. faceFill로 피부색을 바꿀 수 있다.
  function base(faceFill, extraBehind = "") {
    return `
      ${extraBehind}
      <!-- 어깨 -->
      <path d="M45,400 C60,362 120,345 168,342 L232,342 C280,345 340,362 355,400 Z"
            fill="${faceFill}" stroke="${S}" stroke-width="5"/>
      <!-- 목 -->
      <path d="M168,300 L166,348 L234,348 L232,300 Z"
            fill="${faceFill}" stroke="${S}" stroke-width="5"/>
      <!-- 머리 -->
      <path d="M200,38 C118,38 78,108 84,192 C88,252 112,312 152,344 C178,364 222,364 248,344
               C288,312 312,252 316,192 C322,108 282,38 200,38 Z"
            fill="${faceFill}" stroke="${S}" stroke-width="6"/>
      <!-- 귀 -->
      <path d="M84,196 C70,190 66,214 80,224 C84,227 88,226 90,222"
            fill="${faceFill}" stroke="${S}" stroke-width="5"/>
      <path d="M316,196 C330,190 334,214 320,224 C316,227 312,226 310,222"
            fill="${faceFill}" stroke="${S}" stroke-width="5"/>
    `;
  }

  function nose() {
    return `
      <path d="M200,205 C196,225 190,238 186,244 C192,250 208,250 214,244"
            fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
    `;
  }

  function wrap(inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${inner}</svg>`;
  }

  const WHITE = "#ffffff";

  const CHARACTERS = [
    {
      id: "classic",
      name: "클래식 워잭",
      svg: wrap(`
        ${base(WHITE)}
        <!-- 이마 주름 -->
        <path d="M150,120 C180,110 220,110 250,120" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
        <path d="M158,140 C185,132 215,132 242,140" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
        <!-- 눈썹 -->
        <path d="M132,168 C146,160 166,160 178,166" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <path d="M222,166 C234,160 254,160 268,168" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <!-- 눈 -->
        <ellipse cx="155" cy="188" rx="17" ry="10" fill="#fff" stroke="${S}" stroke-width="4"/>
        <ellipse cx="245" cy="188" rx="17" ry="10" fill="#fff" stroke="${S}" stroke-width="4"/>
        <circle cx="155" cy="189" r="4.5" fill="${S}"/>
        <circle cx="245" cy="189" r="4.5" fill="${S}"/>
        ${nose()}
        <!-- 시무룩한 입 -->
        <path d="M168,292 C188,284 212,284 232,292" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <!-- 팔자 주름 -->
        <path d="M158,252 C160,268 164,280 170,288" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M242,252 C240,268 236,280 230,288" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      `),
    },
    {
      id: "crying",
      name: "우는 워잭",
      svg: wrap(`
        ${base(WHITE)}
        <!-- 눈썹(찡그림) -->
        <path d="M130,162 C148,154 168,158 180,168" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <path d="M270,162 C252,154 232,158 220,168" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <!-- 감은 눈(물결) -->
        <path d="M136,192 C144,186 150,196 158,190 C164,186 170,194 176,190"
              fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <path d="M224,190 C230,194 236,186 242,190 C250,196 256,186 264,192"
              fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <!-- 눈물 줄기 -->
        <path d="M150,202 C146,240 144,290 146,330" fill="none" stroke="#4aa3e8" stroke-width="9" stroke-linecap="round" opacity="0.85"/>
        <path d="M162,202 C160,236 160,280 162,318" fill="none" stroke="#7cc0f2" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
        <path d="M250,202 C254,240 256,290 254,330" fill="none" stroke="#4aa3e8" stroke-width="9" stroke-linecap="round" opacity="0.85"/>
        <path d="M238,202 C240,236 240,280 238,318" fill="none" stroke="#7cc0f2" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
        ${nose()}
        <!-- 우는 입 -->
        <path d="M166,296 C176,286 186,292 196,288 C206,284 214,292 224,288 C230,285 234,290 236,294"
              fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
      `),
    },
    {
      id: "angry",
      name: "분노 워잭",
      svg: wrap(`
        ${base("#f6c6b8")}
        <!-- 이마 핏줄 느낌 주름 -->
        <path d="M150,116 C180,106 220,106 250,116" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
        <path d="M160,136 C186,128 214,128 240,136" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
        <!-- 분노 눈썹 -->
        <path d="M128,158 L182,178" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>
        <path d="M272,158 L218,178" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>
        <!-- 눈 -->
        <ellipse cx="155" cy="192" rx="15" ry="9" fill="#fff" stroke="${S}" stroke-width="4"/>
        <ellipse cx="245" cy="192" rx="15" ry="9" fill="#fff" stroke="${S}" stroke-width="4"/>
        <circle cx="155" cy="193" r="4.5" fill="${S}"/>
        <circle cx="245" cy="193" r="4.5" fill="${S}"/>
        ${nose()}
        <!-- 이 악문 입 -->
        <rect x="160" y="278" width="80" height="24" rx="10" fill="#fff" stroke="${S}" stroke-width="5"/>
        <path d="M176,278 L176,302 M192,278 L192,302 M208,278 L208,302 M224,278 L224,302"
              stroke="${S}" stroke-width="3.5"/>
      `),
    },
    {
      id: "smug",
      name: "능글 워잭",
      svg: wrap(`
        ${base(WHITE)}
        <!-- 여유로운 눈썹 -->
        <path d="M132,160 C148,152 168,154 180,160" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <path d="M220,160 C232,154 252,152 268,160" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <!-- 반쯤 감은 눈 -->
        <path d="M136,188 C148,182 166,182 178,188" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <path d="M222,188 C234,182 252,182 264,188" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <path d="M140,196 C150,192 164,192 174,196" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M226,196 C236,192 250,192 260,196" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
        ${nose()}
        <!-- 씨익 웃는 입 -->
        <path d="M162,286 C182,300 222,300 244,282 C238,292 224,300 200,300 C182,300 170,294 162,286 Z"
              fill="${S}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      `),
    },
    {
      id: "doomer",
      name: "두머 워잭",
      svg: wrap(`
        ${base("#efe3d6")}
        <!-- 비니 -->
        <path d="M92,150 C86,80 140,34 200,34 C260,34 314,80 308,150
                 C308,158 300,162 292,160 C232,146 168,146 108,160 C100,162 92,158 92,150 Z"
              fill="#2f2f33" stroke="${S}" stroke-width="6"/>
        <path d="M100,142 C164,128 236,128 300,142" fill="none" stroke="#1a1a1d" stroke-width="5"/>
        <!-- 다크서클 -->
        <path d="M136,206 C146,214 166,214 176,206" fill="none" stroke="#8a7f8f" stroke-width="5" stroke-linecap="round"/>
        <path d="M224,206 C234,214 254,214 264,206" fill="none" stroke="#8a7f8f" stroke-width="5" stroke-linecap="round"/>
        <!-- 공허한 눈 -->
        <ellipse cx="156" cy="190" rx="15" ry="8" fill="#fff" stroke="${S}" stroke-width="4"/>
        <ellipse cx="244" cy="190" rx="15" ry="8" fill="#fff" stroke="${S}" stroke-width="4"/>
        <circle cx="156" cy="191" r="4" fill="${S}"/>
        <circle cx="244" cy="191" r="4" fill="${S}"/>
        ${nose()}
        <!-- 무표정 입 + 담배 -->
        <path d="M172,290 L228,290" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <rect x="220" y="284" width="74" height="12" rx="5" fill="#fff" stroke="${S}" stroke-width="4" transform="rotate(12 220 290)"/>
        <rect x="286" y="296" width="12" height="12" rx="4" fill="#e8863a" transform="rotate(12 286 296)"/>
        <path d="M300,290 C306,276 300,268 306,254" fill="none" stroke="#b9b9c2" stroke-width="4" stroke-linecap="round"/>
      `),
    },
    {
      id: "npc",
      name: "NPC 워잭",
      svg: wrap(`
        ${base("#bfbfbf")}
        <!-- 무기질 눈 -->
        <circle cx="155" cy="188" r="6" fill="${S}"/>
        <circle cx="245" cy="188" r="6" fill="${S}"/>
        <!-- 직선 코 -->
        <path d="M200,200 L200,244 M200,244 L188,244" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
        <!-- 일자 입 -->
        <path d="M164,290 L236,290" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
      `),
    },
  ];

  window.WOJAK_CHARACTERS = CHARACTERS;
})();
