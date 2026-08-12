(function () {
  "use strict";

  const canvas = document.getElementById("memeCanvas");
  const ctx = canvas.getContext("2d");

  const characterGrid = document.getElementById("characterGrid");
  const imageUpload = document.getElementById("imageUpload");
  const topTextInput = document.getElementById("topText");
  const bottomTextInput = document.getElementById("bottomText");
  const fontSizeInput = document.getElementById("fontSize");
  const fontSizeValue = document.getElementById("fontSizeValue");
  const textColorInput = document.getElementById("textColor");
  const bgColorInput = document.getElementById("bgColor");
  const textOutlineInput = document.getElementById("textOutline");
  const downloadBtn = document.getElementById("downloadBtn");
  const copyBtn = document.getElementById("copyBtn");
  const statusMsg = document.getElementById("statusMsg");

  const state = {
    image: null, // 현재 캔버스에 그릴 HTMLImageElement
    selectedId: null, // 선택된 내장 캐릭터 id ("upload"면 업로드 이미지)
    topText: "",
    bottomText: "",
    fontSize: 72,
    textColor: "#ffffff",
    bgColor: "#f2f2f2",
    outline: true,
  };

  const imageCache = new Map();

  function svgToImage(svgString) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgString], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  async function getCharacterImage(character) {
    if (!imageCache.has(character.id)) {
      imageCache.set(character.id, await svgToImage(character.svg));
    }
    return imageCache.get(character.id);
  }

  // ---- 렌더링 ----

  function wrapText(text, maxWidth) {
    const words = text.split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    const lines = [];
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = current + " " + words[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
    return lines;
  }

  function drawTextBlock(text, position) {
    if (!text) return;
    const size = state.fontSize;
    ctx.font = `900 ${size}px "Noto Sans KR", "Arial Black", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = state.textColor;
    ctx.lineJoin = "round";

    const maxWidth = canvas.width - 80;
    const lines = wrapText(text, maxWidth);
    const lineHeight = size * 1.15;
    const margin = 36;

    lines.forEach((line, i) => {
      let y;
      if (position === "top") {
        ctx.textBaseline = "top";
        y = margin + i * lineHeight;
      } else {
        ctx.textBaseline = "bottom";
        y = canvas.height - margin - (lines.length - 1 - i) * lineHeight;
      }
      if (state.outline) {
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = Math.max(4, size / 9);
        ctx.strokeText(line, canvas.width / 2, y, maxWidth);
      }
      ctx.fillText(line, canvas.width / 2, y, maxWidth);
    });
  }

  function render() {
    ctx.fillStyle = state.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (state.image) {
      // 캔버스에 여백을 두고 비율 유지하며 배치
      const pad = 40;
      const areaW = canvas.width - pad * 2;
      const areaH = canvas.height - pad * 2;
      const scale = Math.min(areaW / state.image.width, areaH / state.image.height);
      const w = state.image.width * scale;
      const h = state.image.height * scale;
      const x = (canvas.width - w) / 2;
      const y = (canvas.height - h) / 2;
      ctx.drawImage(state.image, x, y, w, h);
    }

    drawTextBlock(state.topText, "top");
    drawTextBlock(state.bottomText, "bottom");
  }

  // ---- 캐릭터 선택 UI ----

  function buildCharacterGrid() {
    window.WOJAK_CHARACTERS.forEach((character) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "character-btn";
      button.dataset.id = character.id;
      button.setAttribute("role", "option");
      button.title = character.name;

      const thumb = document.createElement("div");
      thumb.className = "character-thumb";
      thumb.innerHTML = character.svg;

      const label = document.createElement("span");
      label.textContent = character.name;

      button.appendChild(thumb);
      button.appendChild(label);
      button.addEventListener("click", () => selectCharacter(character));
      characterGrid.appendChild(button);
    });
  }

  function markSelected(id) {
    state.selectedId = id;
    characterGrid.querySelectorAll(".character-btn").forEach((btn) => {
      const selected = btn.dataset.id === id;
      btn.classList.toggle("selected", selected);
      btn.setAttribute("aria-selected", String(selected));
    });
  }

  async function selectCharacter(character) {
    try {
      state.image = await getCharacterImage(character);
      markSelected(character.id);
      render();
    } catch {
      showStatus("캐릭터를 불러오지 못했습니다.", true);
    }
  }

  // ---- 업로드 ----

  imageUpload.addEventListener("change", () => {
    const file = imageUpload.files && imageUpload.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      state.image = img;
      markSelected("upload");
      render();
      showStatus("이미지를 불러왔습니다.");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showStatus("이미지를 불러오지 못했습니다.", true);
    };
    img.src = url;
  });

  // ---- 입력 이벤트 ----

  topTextInput.addEventListener("input", () => {
    state.topText = topTextInput.value;
    render();
  });
  bottomTextInput.addEventListener("input", () => {
    state.bottomText = bottomTextInput.value;
    render();
  });
  fontSizeInput.addEventListener("input", () => {
    state.fontSize = Number(fontSizeInput.value);
    fontSizeValue.textContent = fontSizeInput.value;
    render();
  });
  textColorInput.addEventListener("input", () => {
    state.textColor = textColorInput.value;
    render();
  });
  bgColorInput.addEventListener("input", () => {
    state.bgColor = bgColorInput.value;
    render();
  });
  textOutlineInput.addEventListener("change", () => {
    state.outline = textOutlineInput.checked;
    render();
  });

  // ---- 내보내기 ----

  let statusTimer = null;
  function showStatus(message, isError = false) {
    statusMsg.textContent = message;
    statusMsg.classList.toggle("error", isError);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusMsg.textContent = "";
    }, 3000);
  }

  downloadBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `wojak-meme-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showStatus("PNG 파일을 저장했습니다.");
  });

  copyBtn.addEventListener("click", async () => {
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      showStatus("클립보드에 복사했습니다.");
    } catch {
      showStatus("이 브라우저에서는 클립보드 복사를 지원하지 않습니다.", true);
    }
  });

  // ---- 초기화 ----

  async function init() {
    buildCharacterGrid();
    await selectCharacter(window.WOJAK_CHARACTERS[0]);
    // 웹폰트 로드가 끝나면 텍스트를 다시 그린다.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(render);
    }
  }

  init();
})();
