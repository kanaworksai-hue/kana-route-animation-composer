const DEFAULT_BACKGROUND = "./assets/default-background.png";
const DEFAULT_PIECES = "./assets/default-pieces.png";
const MIN_DURATION = 5;
const MAX_DURATION = 15;
const DEFAULT_DURATION = 10;
const MIN_PIECES = 1;
const MAX_PIECES = 3;

const canvas = document.querySelector("#stageCanvas");
const ctx = canvas.getContext("2d");

const ui = {
  statusText: document.querySelector("#statusText"),
  playButton: document.querySelector("#playButton"),
  resetButton: document.querySelector("#resetButton"),
  routeToggleButton: document.querySelector("#routeToggleButton"),
  helpButton: document.querySelector("#helpButton"),
  helpDialog: document.querySelector("#helpDialog"),
  helpCloseButton: document.querySelector("#helpCloseButton"),
  recordButton: document.querySelector("#recordButton"),
  downloadTypeInput: document.querySelector("#downloadTypeInput"),
  downloadLink: document.querySelector("#downloadLink"),
  timeSlider: document.querySelector("#timeSlider"),
  timeLabel: document.querySelector("#timeLabel"),
  backgroundInput: document.querySelector("#backgroundInput"),
  backgroundButton: document.querySelector("#backgroundButton"),
  languageInput: document.querySelector("#languageInput"),
  durationInput: document.querySelector("#durationInput"),
  durationRangeInput: document.querySelector("#durationRangeInput"),
  showRoutesInput: document.querySelector("#showRoutesInput"),
  pieceTabs: document.querySelector("#pieceTabs"),
  pieceInput: document.querySelector("#pieceInput"),
  pieceButton: document.querySelector("#pieceButton"),
  addPieceButton: document.querySelector("#addPieceButton"),
  deletePieceButton: document.querySelector("#deletePieceButton"),
  pieceNameInput: document.querySelector("#pieceNameInput"),
  pieceColorInput: document.querySelector("#pieceColorInput"),
  pieceVisibleInput: document.querySelector("#pieceVisibleInput"),
  removeWhiteInput: document.querySelector("#removeWhiteInput"),
  editModeInput: document.querySelector("#editModeInput"),
  undoPointButton: document.querySelector("#undoPointButton"),
  clearRouteButton: document.querySelector("#clearRouteButton"),
  resetRoutesButton: document.querySelector("#resetRoutesButton"),
  curveInput: document.querySelector("#curveInput"),
  delayInput: document.querySelector("#delayInput"),
  arrivalInput: document.querySelector("#arrivalInput"),
  scaleInput: document.querySelector("#scaleInput"),
  scaleOutput: document.querySelector("#scaleOutput"),
  powerInput: document.querySelector("#powerInput"),
  powerOutput: document.querySelector("#powerOutput"),
  pauseControls: document.querySelector("#pauseControls"),
  pauseAtInput: document.querySelector("#pauseAtInput"),
  pauseAtOutput: document.querySelector("#pauseAtOutput"),
  pauseForInput: document.querySelector("#pauseForInput"),
  pauseForOutput: document.querySelector("#pauseForOutput"),
  pauseProgressInput: document.querySelector("#pauseProgressInput"),
  pauseProgressOutput: document.querySelector("#pauseProgressOutput"),
  activeBadgeDot: document.querySelector("#activeBadgeDot"),
  activeBadgeText: document.querySelector("#activeBadgeText"),
};

const languageMeta = {
  en: { htmlLang: "en" },
  ja: { htmlLang: "ja" },
  zh: { htmlLang: "zh-CN" },
};

const translations = {
  zh: {
    appTitle: "KANA Route Animation Composer",
    loading: "正在加载素材",
    playbackControls: "播放控制",
    play: "播放",
    pause: "暂停",
    reset: "归零",
    routeToggleOn: "路线：开",
    routeToggleOff: "路线：关",
    downloadType: "下载类型",
    downloadWebm: "WebM 动画",
    downloadPng: "PNG 当前画面",
    downloadJpeg: "JPEG 当前画面",
    recordVideo: "录制动画",
    downloadFrame: "下载画面",
    saveFile: "保存",
    help: "帮助",
    close: "关闭",
    helpTitle: "快速使用说明",
    helpStep1: "上传背景图片或视频，然后选择 1 到 3 个棋子。",
    helpStep2: "选中一个棋子，保持路线编辑开启，在画布上点击绘制路线。",
    helpStep3: "时间在 0 秒时，可以拖动棋子或第一个路线点来移动初始位置。",
    helpStep4: "分别调整每个棋子的总时长、尺寸、出发秒、到达秒和速度曲线。",
    helpStep5: "用播放预览，需要时隐藏路线，然后下载 WebM、PNG 或 JPEG。",
    routeCanvas: "路线画布",
    materials: "素材",
    changeBackground: "更换背景",
    language: "语言",
    duration: "总时长",
    showRoutes: "路线",
    pieces: "棋子",
    choosePiece: "选择棋子",
    changePiece: "更换棋子",
    addPiece: "增加棋子",
    deletePiece: "删除棋子",
    name: "名称",
    color: "颜色",
    visible: "显示",
    removeWhite: "去白底",
    route: "路线",
    editRoute: "编辑路线",
    undoPoint: "撤销点",
    clearRoute: "清空路线",
    resetRoutes: "恢复示例路线",
    speed: "速度",
    curve: "曲线",
    curveLinear: "匀速",
    curveEaseOut: "先快后慢",
    curveEaseIn: "先慢后快",
    curvePauseSprint: "中途停顿再冲刺",
    delay: "出发秒",
    arrival: "到达秒",
    scale: "尺寸",
    power: "强度",
    pauseAt: "停顿秒",
    pauseFor: "停顿时长",
    pauseProgress: "停顿位置",
    pieceName1: "1 号",
    pieceName2: "2 号",
    pieceName3: "3 号",
    routeBadge: ({ name }) => `${name} 路线`,
    ready: "准备就绪",
    assetFailed: "素材加载失败",
    paused: "已暂停",
    resetDone: "已归零",
    pointUndone: ({ name }) => `${name} 已撤销一个路线点`,
    routeCleared: ({ name }) => `${name} 路线已清空`,
    routesReset: "已恢复示例路线",
    pieceSelected: ({ name }) => `${name} 已选中`,
    videoLoaded: "视频背景已载入",
    imageLoaded: "图片背景已载入",
    backgroundFailed: "背景载入失败",
    pieceLoaded: ({ name }) => `${name} 棋子已载入`,
    piecesLoaded: ({ count }) => `${count} 个棋子已载入`,
    pieceDeleted: ({ name }) => `${name} 已删除`,
    pieceAdded: ({ name }) => `${name} 已增加`,
    maxPieceReached: "最多只能放 3 个棋子",
    minPieceRequired: "至少需要保留 1 个棋子",
    startPositionMoved: "初始位置已移动",
    pieceFailed: "棋子载入失败",
    playing: "播放中",
    recordingUnsupported: "当前浏览器不支持录制",
    recording: "录制中",
    recordDone: "录制完成，文件已准备好",
    reachedEnd: "已到达终点",
    pointAdded: ({ name }) => `${name} 已添加路线点`,
    frameUnsupported: "当前浏览器不支持当前画面下载",
    frameDownloaded: ({ type }) => `${type} 当前画面已下载`,
  },
  ja: {
    appTitle: "KANA Route Animation Composer",
    loading: "素材を読み込み中",
    playbackControls: "再生コントロール",
    play: "再生",
    pause: "一時停止",
    reset: "先頭へ",
    routeToggleOn: "ルート：オン",
    routeToggleOff: "ルート：オフ",
    downloadType: "保存形式",
    downloadWebm: "WebM 動画",
    downloadPng: "PNG 現在フレーム",
    downloadJpeg: "JPEG 現在フレーム",
    recordVideo: "動画を録画",
    downloadFrame: "フレーム保存",
    saveFile: "保存",
    help: "ヘルプ",
    close: "閉じる",
    helpTitle: "クイックガイド",
    helpStep1: "背景画像または動画をアップロードし、1〜3個の駒を選びます。",
    helpStep2: "駒を選択し、ルート編集をオンにしたままキャンバスをクリックしてルートを描きます。",
    helpStep3: "0秒の状態で、駒または最初のルート点をドラッグすると初期位置を移動できます。",
    helpStep4: "駒ごとに全体時間、サイズ、開始秒、到着秒、速度カーブを調整します。",
    helpStep5: "再生で確認し、必要ならルートを非表示にして、WebM、PNG、JPEGで保存します。",
    routeCanvas: "ルートキャンバス",
    materials: "素材",
    changeBackground: "背景を変更",
    language: "言語",
    duration: "全体時間",
    showRoutes: "ルート",
    pieces: "駒",
    choosePiece: "駒を選択",
    changePiece: "駒を変更",
    addPiece: "駒を追加",
    deletePiece: "駒を削除",
    name: "名前",
    color: "色",
    visible: "表示",
    removeWhite: "白背景除去",
    route: "ルート",
    editRoute: "ルート編集",
    undoPoint: "点を戻す",
    clearRoute: "ルート消去",
    resetRoutes: "サンプルルートに戻す",
    speed: "速度",
    curve: "カーブ",
    curveLinear: "一定速度",
    curveEaseOut: "速く出てゆっくり",
    curveEaseIn: "ゆっくり出て速く",
    curvePauseSprint: "途中停止してダッシュ",
    delay: "開始秒",
    arrival: "到着秒",
    scale: "サイズ",
    power: "強さ",
    pauseAt: "停止秒",
    pauseFor: "停止時間",
    pauseProgress: "停止位置",
    pieceName1: "駒 1",
    pieceName2: "駒 2",
    pieceName3: "駒 3",
    routeBadge: ({ name }) => `${name} ルート`,
    ready: "準備完了",
    assetFailed: "素材の読み込みに失敗しました",
    paused: "一時停止しました",
    resetDone: "先頭に戻しました",
    pointUndone: ({ name }) => `${name} のルート点を1つ戻しました`,
    routeCleared: ({ name }) => `${name} のルートを消去しました`,
    routesReset: "サンプルルートに戻しました",
    pieceSelected: ({ name }) => `${name} を選択しました`,
    videoLoaded: "動画背景を読み込みました",
    imageLoaded: "画像背景を読み込みました",
    backgroundFailed: "背景の読み込みに失敗しました",
    pieceLoaded: ({ name }) => `${name} の駒を読み込みました`,
    piecesLoaded: ({ count }) => `${count} 個の駒を読み込みました`,
    pieceDeleted: ({ name }) => `${name} を削除しました`,
    pieceAdded: ({ name }) => `${name} を追加しました`,
    maxPieceReached: "駒は最大3個までです",
    minPieceRequired: "少なくとも1個の駒が必要です",
    startPositionMoved: "初期位置を移動しました",
    pieceFailed: "駒の読み込みに失敗しました",
    playing: "再生中",
    recordingUnsupported: "このブラウザは録画に対応していません",
    recording: "録画中",
    recordDone: "録画が完了しました。ファイルを保存できます",
    reachedEnd: "終点に到着しました",
    pointAdded: ({ name }) => `${name} にルート点を追加しました`,
    frameUnsupported: "このブラウザは現在フレームの保存に対応していません",
    frameDownloaded: ({ type }) => `${type} の現在フレームを保存しました`,
  },
  en: {
    appTitle: "KANA Route Animation Composer",
    loading: "Loading assets",
    playbackControls: "Playback controls",
    play: "Play",
    pause: "Pause",
    reset: "Reset",
    routeToggleOn: "Routes: On",
    routeToggleOff: "Routes: Off",
    downloadType: "Download",
    downloadWebm: "WebM video",
    downloadPng: "PNG frame",
    downloadJpeg: "JPEG frame",
    recordVideo: "Record video",
    downloadFrame: "Download frame",
    saveFile: "Save",
    help: "Help",
    close: "Close",
    helpTitle: "Quick guide",
    helpStep1: "Upload a background image or video, then choose 1 to 3 pieces.",
    helpStep2: "Select a piece, keep route editing on, and click the canvas to draw its route.",
    helpStep3: "At 0 seconds, drag the piece or first route point to move its start position.",
    helpStep4: "Adjust duration, size, start time, arrival time, and speed curve for each piece.",
    helpStep5: "Preview with Play, hide routes if needed, then download WebM, PNG, or JPEG.",
    routeCanvas: "Route canvas",
    materials: "Assets",
    changeBackground: "Change background",
    language: "Language",
    duration: "Duration",
    showRoutes: "Routes",
    pieces: "Pieces",
    choosePiece: "Choose piece",
    changePiece: "Change piece",
    addPiece: "Add piece",
    deletePiece: "Delete piece",
    name: "Name",
    color: "Color",
    visible: "Visible",
    removeWhite: "Remove white",
    route: "Route",
    editRoute: "Edit route",
    undoPoint: "Undo point",
    clearRoute: "Clear route",
    resetRoutes: "Restore sample routes",
    speed: "Speed",
    curve: "Curve",
    curveLinear: "Linear",
    curveEaseOut: "Fast then slow",
    curveEaseIn: "Slow then fast",
    curvePauseSprint: "Pause then sprint",
    delay: "Start sec",
    arrival: "Arrive sec",
    scale: "Size",
    power: "Power",
    pauseAt: "Pause sec",
    pauseFor: "Pause length",
    pauseProgress: "Pause position",
    pieceName1: "Piece 1",
    pieceName2: "Piece 2",
    pieceName3: "Piece 3",
    routeBadge: ({ name }) => `${name} route`,
    ready: "Ready",
    assetFailed: "Failed to load assets",
    paused: "Paused",
    resetDone: "Reset to start",
    pointUndone: ({ name }) => `Removed one route point from ${name}`,
    routeCleared: ({ name }) => `Cleared ${name}'s route`,
    routesReset: "Sample routes restored",
    pieceSelected: ({ name }) => `${name} selected`,
    videoLoaded: "Video background loaded",
    imageLoaded: "Image background loaded",
    backgroundFailed: "Failed to load background",
    pieceLoaded: ({ name }) => `${name} loaded`,
    piecesLoaded: ({ count }) => `${count} pieces loaded`,
    pieceDeleted: ({ name }) => `${name} deleted`,
    pieceAdded: ({ name }) => `${name} added`,
    maxPieceReached: "You can use up to 3 pieces",
    minPieceRequired: "Keep at least 1 piece",
    startPositionMoved: "Start position moved",
    pieceFailed: "Failed to load piece",
    playing: "Playing",
    recordingUnsupported: "This browser cannot record video",
    recording: "Recording",
    recordDone: "Recording complete. File is ready",
    reachedEnd: "Reached the destination",
    pointAdded: ({ name }) => `Added a route point to ${name}`,
    frameUnsupported: "This browser cannot download the current frame",
    frameDownloaded: ({ type }) => `${type} frame downloaded`,
  },
};

const defaultPieceNamesByLanguage = Object.fromEntries(
  Object.keys(languageMeta).map((language) => [
    language,
    [1, 2, 3].map((id) => translations[language][`pieceName${id}`]),
  ]),
);

const defaultRoutes = [
  [
    { x: 0.325, y: 0.728 },
    { x: 0.275, y: 0.652 },
    { x: 0.212, y: 0.550 },
    { x: 0.270, y: 0.428 },
    { x: 0.332, y: 0.280 },
    { x: 0.407, y: 0.205 },
  ],
  [
    { x: 0.755, y: 0.748 },
    { x: 0.690, y: 0.666 },
    { x: 0.715, y: 0.542 },
    { x: 0.780, y: 0.492 },
    { x: 0.864, y: 0.455 },
    { x: 0.928, y: 0.342 },
  ],
  [
    { x: 0.504, y: 0.820 },
    { x: 0.504, y: 0.688 },
    { x: 0.504, y: 0.560 },
    { x: 0.505, y: 0.432 },
    { x: 0.505, y: 0.292 },
    { x: 0.502, y: 0.112 },
  ],
];

const defaultPieces = [
  {
    id: 1,
    name: "1 号",
    color: "#23c96f",
    crop: { x: 58, y: 70, w: 510, h: 865 },
    curve: "linear",
    delay: 0,
    arrival: 10,
    size: 8.8,
    power: 2,
    pauseAt: 3,
    pauseFor: 1,
    pauseProgress: 45,
  },
  {
    id: 2,
    name: "2 号",
    color: "#f03d5f",
    crop: { x: 594, y: 120, w: 390, h: 825 },
    curve: "easeOut",
    delay: 0.4,
    arrival: 8.7,
    size: 7.5,
    power: 3,
    pauseAt: 2.8,
    pauseFor: 1,
    pauseProgress: 44,
  },
  {
    id: 3,
    name: "3 号",
    color: "#246bff",
    crop: { x: 1025, y: 65, w: 440, h: 865 },
    curve: "pauseSprint",
    delay: 0,
    arrival: 9.6,
    size: 7.8,
    power: 2.6,
    pauseAt: 3.2,
    pauseFor: 1.4,
    pauseProgress: 42,
  },
];

const state = {
  activePiece: 0,
  background: null,
  defaultPieceSheet: null,
  backgroundObjectUrl: "",
  currentTime: 0,
  duration: DEFAULT_DURATION,
  language: "en",
  playing: false,
  playStartedAt: 0,
  recording: false,
  downloadObjectUrl: "",
  statusKey: "loading",
  statusParams: {},
  showRoutes: true,
  editMode: true,
  dpr: 1,
  cssWidth: 1,
  cssHeight: 1,
  bgRect: { x: 0, y: 0, width: 1, height: 1 },
  dragging: null,
};

const pieces = defaultPieces.map((piece, index) => ({
  ...piece,
  name: translations.en[`pieceName${piece.id}`],
  defaultIndex: index,
  route: cloneRoute(defaultRoutes[index]),
  home: { ...defaultRoutes[index][0] },
  visible: true,
  removeWhite: false,
  source: null,
  canvas: null,
}));

init();

async function init() {
  bindEvents();
  applyLanguage();
  renderPieceTabs();
  syncDurationControls();
  updateActiveControls();
  resizeCanvas();

  try {
    const [backgroundImage, pieceSheet] = await Promise.all([
      loadImage(DEFAULT_BACKGROUND),
      loadImage(DEFAULT_PIECES),
    ]);

    state.background = {
      type: "image",
      element: backgroundImage,
      width: backgroundImage.naturalWidth,
      height: backgroundImage.naturalHeight,
    };
    state.defaultPieceSheet = pieceSheet;

    for (const piece of pieces) {
      setPieceSource(piece, pieceSheet, piece.crop, false);
    }

    setStatus("ready");
    updateActiveControls();
  } catch (error) {
    console.error(error);
    setStatus("assetFailed");
  }

  requestAnimationFrame(renderLoop);
}

function bindEvents() {
  ui.playButton.addEventListener("click", () => {
    if (state.playing) {
      stopPlayback();
      setStatus("paused");
    } else {
      startPlayback();
    }
  });

  ui.resetButton.addEventListener("click", () => {
    stopPlayback();
    setCurrentTime(0);
    setStatus("resetDone");
  });

  ui.routeToggleButton.addEventListener("click", () => {
    setShowRoutes(!state.showRoutes);
  });

  ui.helpButton.addEventListener("click", openHelpDialog);
  ui.helpCloseButton.addEventListener("click", closeHelpDialog);
  ui.helpDialog.addEventListener("click", (event) => {
    if (event.target === ui.helpDialog) {
      closeHelpDialog();
    }
  });
  ui.helpDialog.addEventListener("cancel", closeHelpDialog);

  ui.recordButton.addEventListener("click", handleDownload);
  ui.downloadTypeInput.addEventListener("change", updateDownloadControls);

  ui.languageInput.addEventListener("change", () => {
    updateDefaultPieceNames(ui.languageInput.value);
    state.language = ui.languageInput.value;
    applyLanguage();
  });

  ui.timeSlider.addEventListener("input", () => {
    stopPlayback();
    setCurrentTime(Number(ui.timeSlider.value));
  });

  ui.backgroundButton.addEventListener("click", () => ui.backgroundInput.click());
  ui.backgroundInput.addEventListener("change", handleBackgroundUpload);

  ui.pieceButton.addEventListener("click", () => ui.pieceInput.click());
  ui.pieceInput.addEventListener("change", handlePieceUpload);
  ui.addPieceButton.addEventListener("click", addPiece);
  ui.deletePieceButton.addEventListener("click", deleteActivePiece);

  ui.durationInput.addEventListener("input", () => {
    if (ui.durationInput.value.trim() === "") return;
    updateDuration(Number(ui.durationInput.value), { syncDurationInput: false });
  });

  ui.durationInput.addEventListener("change", () => {
    const value = ui.durationInput.value.trim() === "" ? DEFAULT_DURATION : Number(ui.durationInput.value);
    updateDuration(value);
  });

  ui.durationInput.addEventListener("focus", () => {
    ui.durationInput.select();
  });

  ui.durationRangeInput.addEventListener("input", () => {
    updateDuration(Number(ui.durationRangeInput.value));
  });

  ui.showRoutesInput.addEventListener("change", () => {
    setShowRoutes(ui.showRoutesInput.checked);
  });

  ui.editModeInput.addEventListener("change", () => {
    state.editMode = ui.editModeInput.checked;
    canvas.style.cursor = state.editMode ? "crosshair" : "default";
  });

  ui.undoPointButton.addEventListener("click", () => {
    const piece = getActivePiece();
    if (piece.route.length > 0) {
      piece.route.pop();
      setStatus("pointUndone", { name: getPieceName(piece) });
    }
  });

  ui.clearRouteButton.addEventListener("click", () => {
    const piece = getActivePiece();
    piece.route = [];
    setStatus("routeCleared", { name: getPieceName(piece) });
  });

  ui.resetRoutesButton.addEventListener("click", () => {
    pieces.forEach((piece) => {
      const route = defaultRoutes[piece.defaultIndex] || defaultRoutes[0];
      piece.route = cloneRoute(route);
      piece.home = { ...route[0] };
    });
    setStatus("routesReset");
  });

  ui.pieceNameInput.addEventListener("input", () => {
    const piece = getActivePiece();
    piece.name = ui.pieceNameInput.value.trim() || t(`pieceName${piece.id}`);
    renderPieceTabs();
    updateBadge();
  });

  ui.pieceColorInput.addEventListener("input", () => {
    const piece = getActivePiece();
    piece.color = ui.pieceColorInput.value;
    renderPieceTabs();
    updateBadge();
  });

  ui.pieceVisibleInput.addEventListener("change", () => {
    getActivePiece().visible = ui.pieceVisibleInput.checked;
  });

  ui.removeWhiteInput.addEventListener("change", () => {
    const piece = getActivePiece();
    piece.removeWhite = ui.removeWhiteInput.checked;
    rebuildPieceCanvas(piece);
  });

  ui.curveInput.addEventListener("change", () => {
    const piece = getActivePiece();
    piece.curve = ui.curveInput.value;
    updateActiveControls();
  });

  ui.delayInput.addEventListener("input", () => {
    const piece = getActivePiece();
    piece.delay = clamp(Number(ui.delayInput.value) || 0, 0, state.duration - 0.1);
    if (piece.arrival <= piece.delay) {
      piece.arrival = Math.min(state.duration, piece.delay + 0.1);
    }
    updateActiveControls();
  });

  ui.arrivalInput.addEventListener("input", () => {
    const piece = getActivePiece();
    piece.arrival = clamp(Number(ui.arrivalInput.value) || state.duration, 0.1, state.duration);
    if (piece.arrival <= piece.delay) {
      piece.delay = Math.max(0, piece.arrival - 0.1);
    }
    updateActiveControls();
  });

  bindRange(ui.scaleInput, () => {
    getActivePiece().size = Number(ui.scaleInput.value);
    updateRangeOutputs();
  });

  bindRange(ui.powerInput, () => {
    getActivePiece().power = Number(ui.powerInput.value);
    updateRangeOutputs();
  });

  bindRange(ui.pauseAtInput, () => {
    getActivePiece().pauseAt = Number(ui.pauseAtInput.value);
    updateRangeOutputs();
  });

  bindRange(ui.pauseForInput, () => {
    getActivePiece().pauseFor = Number(ui.pauseForInput.value);
    updateRangeOutputs();
  });

  bindRange(ui.pauseProgressInput, () => {
    getActivePiece().pauseProgress = Number(ui.pauseProgressInput.value);
    updateRangeOutputs();
  });

  canvas.addEventListener("pointerdown", handlePointerDown);
  canvas.addEventListener("pointermove", handlePointerMove);
  canvas.addEventListener("pointerup", handlePointerUp);
  canvas.addEventListener("pointercancel", handlePointerUp);

  window.addEventListener("resize", resizeCanvas);
}

function bindRange(input, onInput) {
  input.addEventListener("input", onInput);
}

function updateDuration(value, options = {}) {
  const { syncDurationInput = true } = options;
  state.duration = clamp(Number(value) || DEFAULT_DURATION, MIN_DURATION, MAX_DURATION);
  clampPieceTiming();
  setCurrentTime(Math.min(state.currentTime, state.duration));
  updateActiveControls({ syncDurationInput });
}

function setShowRoutes(showRoutes) {
  state.showRoutes = Boolean(showRoutes);
  updateRouteToggleControls();
}

function openHelpDialog() {
  if (typeof ui.helpDialog.showModal === "function") {
    ui.helpDialog.showModal();
    return;
  }

  ui.helpDialog.setAttribute("open", "");
}

function closeHelpDialog() {
  if (ui.helpDialog.open && typeof ui.helpDialog.close === "function") {
    ui.helpDialog.close();
    return;
  }

  ui.helpDialog.removeAttribute("open");
}

function applyLanguage() {
  const language = state.language;
  document.documentElement.lang = languageMeta[language].htmlLang;
  document.title = t("appTitle");
  ui.languageInput.value = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });

  updatePlaybackControls();
  updateRouteToggleControls();
  updateDownloadControls();
  renderPieceTabs();
  updateActiveControls();
  setStatus(state.statusKey, state.statusParams);
}

function updatePlaybackControls() {
  ui.playButton.textContent = state.playing ? t("pause") : t("play");
  ui.playButton.classList.add("primary-button");
}

function updateRouteToggleControls() {
  ui.showRoutesInput.checked = state.showRoutes;
  ui.routeToggleButton.textContent = t(state.showRoutes ? "routeToggleOn" : "routeToggleOff");
  ui.routeToggleButton.setAttribute("aria-pressed", String(state.showRoutes));
  ui.routeToggleButton.classList.toggle("is-on", state.showRoutes);
  ui.routeToggleButton.classList.toggle("is-off", !state.showRoutes);
}

function updateDownloadControls() {
  const isVideo = ui.downloadTypeInput.value === "webm";
  ui.recordButton.textContent = state.recording ? t("recording") : t(isVideo ? "recordVideo" : "downloadFrame");
  ui.downloadLink.textContent = t("saveFile");
  if (!isVideo) {
    ui.downloadLink.hidden = true;
  }
}

function updateDefaultPieceNames(nextLanguage) {
  pieces.forEach((piece) => {
    if (isDefaultPieceName(piece.name, piece.id)) {
      piece.name = translations[nextLanguage][`pieceName${piece.id}`];
    }
  });
}

function getPieceName(piece) {
  return piece.name || t(`pieceName${piece.id}`);
}

function isDefaultPieceName(name, pieceId) {
  return Object.values(defaultPieceNamesByLanguage).some((names) => names[pieceId - 1] === name);
}

function createPieceFromDefault(defaultIndex) {
  const template = defaultPieces[defaultIndex] || defaultPieces[0];
  const route = defaultRoutes[defaultIndex] || defaultRoutes[0];
  return {
    ...template,
    name: t(`pieceName${template.id}`),
    defaultIndex,
    route: cloneRoute(route),
    home: { ...route[0] },
    visible: true,
    removeWhite: false,
    source: null,
    canvas: null,
  };
}

function ensurePieceCount(count) {
  const targetCount = clamp(Math.round(count), MIN_PIECES, MAX_PIECES);
  while (pieces.length < targetCount) {
    const defaultIndex = findUnusedDefaultIndex();
    pieces.push(createPieceFromDefault(defaultIndex));
  }
  pieces.sort((a, b) => a.defaultIndex - b.defaultIndex);
  state.activePiece = clamp(state.activePiece, 0, pieces.length - 1);
  return pieces.slice(0, targetCount);
}

function findUnusedDefaultIndex() {
  const used = new Set(pieces.map((piece) => piece.defaultIndex));
  for (let index = 0; index < MAX_PIECES; index += 1) {
    if (!used.has(index)) return index;
  }
  return Math.min(pieces.length, MAX_PIECES - 1);
}

function deleteActivePiece() {
  if (pieces.length <= MIN_PIECES) {
    setStatus("minPieceRequired");
    updatePieceCountControls();
    return;
  }

  const [deletedPiece] = pieces.splice(state.activePiece, 1);
  state.activePiece = clamp(state.activePiece, 0, pieces.length - 1);
  state.dragging = null;
  renderPieceTabs();
  updateActiveControls();
  setStatus("pieceDeleted", { name: getPieceName(deletedPiece) });
}

function addPiece() {
  if (pieces.length >= MAX_PIECES) {
    setStatus("maxPieceReached");
    updatePieceCountControls();
    return;
  }

  const piece = createPieceFromDefault(findUnusedDefaultIndex());
  if (state.defaultPieceSheet) {
    setPieceSource(piece, state.defaultPieceSheet, piece.crop, false);
  }
  pieces.push(piece);
  pieces.sort((a, b) => a.defaultIndex - b.defaultIndex);
  state.activePiece = pieces.indexOf(piece);
  renderPieceTabs();
  updateActiveControls();
  setStatus("pieceAdded", { name: getPieceName(piece) });
}

function renderPieceTabs() {
  ui.pieceTabs.innerHTML = "";
  ui.pieceTabs.style.setProperty("--piece-count", String(pieces.length));
  pieces.forEach((piece, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `piece-tab${index === state.activePiece ? " is-active" : ""}`;
    button.style.setProperty("--tab-color", piece.color);
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(index === state.activePiece));
    button.innerHTML = `<span aria-hidden="true"></span>${escapeHtml(getPieceName(piece))}`;
    button.addEventListener("click", () => {
      state.activePiece = index;
      renderPieceTabs();
      updateActiveControls();
      setStatus("pieceSelected", { name: getPieceName(piece) });
    });
    ui.pieceTabs.append(button);
  });
}

function updateActiveControls(options = {}) {
  const { syncDurationInput = true } = options;
  const piece = getActivePiece();
  updatePieceCountControls();
  ui.pieceNameInput.value = getPieceName(piece);
  ui.pieceColorInput.value = piece.color;
  ui.pieceVisibleInput.checked = piece.visible;
  ui.removeWhiteInput.checked = piece.removeWhite;
  ui.curveInput.value = piece.curve;
  ui.delayInput.value = formatNumber(piece.delay);
  ui.arrivalInput.value = formatNumber(piece.arrival);
  ui.scaleInput.value = piece.size;
  ui.powerInput.value = piece.power;
  ui.pauseAtInput.value = piece.pauseAt;
  ui.pauseForInput.value = piece.pauseFor;
  ui.pauseProgressInput.value = piece.pauseProgress;
  ui.pauseControls.hidden = piece.curve !== "pauseSprint";
  updateTimingBounds({ syncDurationInput });
  updateRangeOutputs();
  updateBadge();
}

function updatePieceCountControls() {
  ui.pieceInput.multiple = true;
  ui.addPieceButton.disabled = pieces.length >= MAX_PIECES;
  ui.deletePieceButton.disabled = pieces.length <= MIN_PIECES;
}

function updateTimingBounds(options = {}) {
  const { syncDurationInput = true } = options;
  const active = getActivePiece();
  ui.timeSlider.max = state.duration;
  ui.durationInput.min = MIN_DURATION;
  ui.durationInput.max = MAX_DURATION;
  ui.durationRangeInput.min = MIN_DURATION;
  ui.durationRangeInput.max = MAX_DURATION;
  ui.durationRangeInput.value = state.duration;
  if (syncDurationInput) {
    ui.durationInput.value = formatNumber(state.duration);
  }
  ui.delayInput.max = Math.max(0, state.duration - 0.1);
  ui.arrivalInput.max = state.duration;
  ui.pauseAtInput.max = Math.max(0, active.arrival - active.delay);
  ui.pauseForInput.max = Math.max(0, active.arrival - active.delay);
}

function updateRangeOutputs() {
  const piece = getActivePiece();
  ui.scaleOutput.value = `${piece.size.toFixed(1)}%`;
  ui.powerOutput.value = piece.power.toFixed(1);
  ui.pauseAtOutput.value = piece.pauseAt.toFixed(1);
  ui.pauseForOutput.value = piece.pauseFor.toFixed(1);
  ui.pauseProgressOutput.value = `${Math.round(piece.pauseProgress)}%`;
}

function updateBadge() {
  const piece = getActivePiece();
  ui.activeBadgeDot.style.background = piece.color;
  ui.activeBadgeDot.style.color = piece.color;
  ui.activeBadgeText.textContent = t("routeBadge", { name: getPieceName(piece) });
}

async function handleBackgroundUpload(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;

  try {
    stopPlayback();
    cleanupBackgroundUrl();
    const url = URL.createObjectURL(file);
    state.backgroundObjectUrl = url;

    if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = url;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      await waitForVideoMetadata(video);
      state.background = {
        type: "video",
        element: video,
        width: video.videoWidth,
        height: video.videoHeight,
      };
      setStatus("videoLoaded");
    } else {
      const image = await loadImage(url);
      state.background = {
        type: "image",
        element: image,
        width: image.naturalWidth,
        height: image.naturalHeight,
      };
      setStatus("imageLoaded");
    }

    setCurrentTime(0);
  } catch (error) {
    console.error(error);
    setStatus("backgroundFailed");
  }
}

async function handlePieceUpload(event) {
  const files = Array.from(event.target.files || []).slice(0, MAX_PIECES);
  event.target.value = "";
  if (!files.length) return;

  try {
    const targets = files.length === 1 ? [getActivePiece()] : ensurePieceCount(files.length);
    for (let index = 0; index < files.length; index += 1) {
      const piece = targets[index];
      const url = URL.createObjectURL(files[index]);
      const image = await loadImage(url);
      URL.revokeObjectURL(url);
      const shouldRemoveWhite = hasImageAlpha(image) ? false : piece.removeWhite;
      setPieceSource(
        piece,
        image,
        { x: 0, y: 0, w: image.naturalWidth, h: image.naturalHeight },
        shouldRemoveWhite,
      );
    }
    state.activePiece = clamp(state.activePiece, 0, pieces.length - 1);
    renderPieceTabs();
    updateActiveControls();
    setStatus(
      files.length === 1 ? "pieceLoaded" : "piecesLoaded",
      files.length === 1 ? { name: getPieceName(targets[0]) } : { count: files.length },
    );
  } catch (error) {
    console.error(error);
    setStatus("pieceFailed");
  }
}

function setPieceSource(piece, sourceImage, crop, removeWhite) {
  piece.source = { image: sourceImage, crop: { ...crop } };
  piece.removeWhite = removeWhite;
  rebuildPieceCanvas(piece);
}

function hasImageAlpha(image) {
  const probe = document.createElement("canvas");
  const probeCtx = probe.getContext("2d");
  probe.width = 24;
  probe.height = 24;
  probeCtx.clearRect(0, 0, probe.width, probe.height);
  probeCtx.drawImage(image, 0, 0, probe.width, probe.height);
  const data = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
  for (let index = 3; index < data.length; index += 4) {
    if (data[index] < 255) return true;
  }
  return false;
}

function rebuildPieceCanvas(piece) {
  if (!piece.source) return;
  piece.canvas = createPieceCanvas(piece.source.image, piece.source.crop, piece.removeWhite);
}

function createPieceCanvas(source, crop, removeWhite) {
  const width = Math.max(1, Math.round(crop.w));
  const height = Math.max(1, Math.round(crop.h));
  const work = document.createElement("canvas");
  const workCtx = work.getContext("2d");
  work.width = width;
  work.height = height;
  workCtx.drawImage(source, crop.x, crop.y, crop.w, crop.h, 0, 0, width, height);

  if (removeWhite) {
    removeEdgeWhite(work, workCtx);
  }

  return trimTransparent(work);
}

function removeEdgeWhite(work, workCtx) {
  const { width, height } = work;
  const imageData = workCtx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const total = width * height;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const push = (index) => {
    if (visited[index] || !isWhiteBackgroundPixel(data, index)) return;
    visited[index] = 1;
    queue[tail] = index;
    tail += 1;
  };

  for (let x = 0; x < width; x += 1) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    push(y * width);
    push(y * width + width - 1);
  }

  while (head < tail) {
    const index = queue[head];
    head += 1;
    data[index * 4 + 3] = 0;

    const x = index % width;
    const y = Math.floor(index / width);
    if (x > 0) push(index - 1);
    if (x < width - 1) push(index + 1);
    if (y > 0) push(index - width);
    if (y < height - 1) push(index + width);
  }

  workCtx.putImageData(imageData, 0, 0);
}

function isWhiteBackgroundPixel(data, pixelIndex) {
  const index = pixelIndex * 4;
  const r = data[index];
  const g = data[index + 1];
  const b = data[index + 2];
  const a = data[index + 3];
  if (a < 16) return true;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return r > 244 && g > 244 && b > 244 && max - min < 18;
}

function trimTransparent(source) {
  const sourceCtx = source.getContext("2d");
  const { width, height } = source;
  const data = sourceCtx.getImageData(0, 0, width, height).data;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] > 8) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  if (maxX < minX || maxY < minY) return source;

  const padding = 4;
  minX = Math.max(0, minX - padding);
  minY = Math.max(0, minY - padding);
  maxX = Math.min(width - 1, maxX + padding);
  maxY = Math.min(height - 1, maxY + padding);

  const trimmed = document.createElement("canvas");
  trimmed.width = maxX - minX + 1;
  trimmed.height = maxY - minY + 1;
  trimmed
    .getContext("2d")
    .drawImage(source, minX, minY, trimmed.width, trimmed.height, 0, 0, trimmed.width, trimmed.height);
  return trimmed;
}

function startPlayback() {
  if (!state.background) return;
  state.playing = true;
  state.playStartedAt = performance.now() - state.currentTime * 1000;
  updatePlaybackControls();
  syncVideoToTime(true);
  setStatus("playing");
}

function stopPlayback() {
  state.playing = false;
  updatePlaybackControls();
  if (state.background?.type === "video") {
    state.background.element.pause();
  }
}

function handleDownload() {
  const type = ui.downloadTypeInput.value;
  if (type === "png" || type === "jpeg") {
    downloadCurrentFrame(type);
    return;
  }
  recordAnimation();
}

async function downloadCurrentFrame(type) {
  if (!canvas.toBlob) {
    setStatus("frameUnsupported");
    return;
  }

  stopPlayback();
  drawScene();

  const mimeType = type === "jpeg" ? "image/jpeg" : "image/png";
  const extension = type === "jpeg" ? "jpg" : "png";
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, mimeType, 0.92));

  if (!blob) {
    setStatus("frameUnsupported");
    return;
  }

  const url = URL.createObjectURL(blob);
  triggerDownload(url, `runrun-frame-${formatFileTime(state.currentTime)}.${extension}`);
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  ui.downloadLink.hidden = true;
  setStatus("frameDownloaded", { type: type.toUpperCase() });
}

async function recordAnimation() {
  if (state.recording) return;
  if (!canvas.captureStream || typeof MediaRecorder === "undefined") {
    setStatus("recordingUnsupported");
    return;
  }

  stopPlayback();
  setCurrentTime(0);
  state.recording = true;
  ui.recordButton.disabled = true;
  updateDownloadControls();
  ui.downloadLink.hidden = true;
  setStatus("recording");

  const stream = canvas.captureStream(30);
  const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((type) =>
    MediaRecorder.isTypeSupported(type),
  );
  const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];

  recorder.addEventListener("dataavailable", (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  });

  recorder.addEventListener("stop", () => {
    const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
    cleanupDownloadUrl();
    const url = URL.createObjectURL(blob);
    state.downloadObjectUrl = url;
    ui.downloadLink.href = url;
    ui.downloadLink.download = "runrun-route-animation.webm";
    ui.downloadLink.hidden = false;
    ui.recordButton.disabled = false;
    state.recording = false;
    updateDownloadControls();
    triggerDownload(url, ui.downloadLink.download);
    setStatus("recordDone");
  });

  recorder.start();
  startPlayback();
  window.setTimeout(() => {
    stopPlayback();
    setCurrentTime(state.duration);
    recorder.stop();
    stream.getTracks().forEach((track) => track.stop());
  }, state.duration * 1000 + 220);
}

function renderLoop() {
  resizeCanvas();

  if (state.playing) {
    const nextTime = (performance.now() - state.playStartedAt) / 1000;
    if (nextTime >= state.duration) {
      setCurrentTime(state.duration, { syncVideo: false });
      stopPlayback();
      if (!state.recording) setStatus("reachedEnd");
    } else {
      setCurrentTime(nextTime, { syncVideo: false });
    }
  }

  drawScene();
  requestAnimationFrame(renderLoop);
}

function drawScene() {
  ctx.clearRect(0, 0, state.cssWidth, state.cssHeight);
  drawBackground();

  if (state.showRoutes) {
    for (let index = 0; index < pieces.length; index += 1) {
      drawRoute(pieces[index], index === state.activePiece);
    }
  }

  for (const piece of pieces) {
    drawPiece(piece);
  }
}

function drawBackground() {
  if (!state.background) {
    ctx.fillStyle = "#101114";
    ctx.fillRect(0, 0, state.cssWidth, state.cssHeight);
    return;
  }

  const rect = calculateBackgroundRect();
  state.bgRect = rect;
  ctx.save();
  ctx.fillStyle = "#09090b";
  ctx.fillRect(0, 0, state.cssWidth, state.cssHeight);

  const source = state.background.element;
  if (state.background.type === "video" && source.readyState < 2) {
    ctx.fillStyle = "#17181c";
    ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
  } else {
    ctx.drawImage(source, rect.x, rect.y, rect.width, rect.height);
  }

  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
  ctx.restore();
}

function drawRoute(piece, isActive) {
  const route = piece.route;
  if (route.length === 0) return;

  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = piece.color;
  ctx.fillStyle = piece.color;
  ctx.globalAlpha = piece.visible ? 1 : 0.4;

  if (route.length > 1) {
    ctx.beginPath();
    route.forEach((point, index) => {
      const canvasPoint = toCanvasPoint(point);
      if (index === 0) {
        ctx.moveTo(canvasPoint.x, canvasPoint.y);
      } else {
        ctx.lineTo(canvasPoint.x, canvasPoint.y);
      }
    });
    ctx.shadowColor = piece.color;
    ctx.shadowBlur = isActive ? 14 : 8;
    ctx.lineWidth = isActive ? 6 : 4;
    ctx.strokeStyle = "rgba(0,0,0,0.44)";
    ctx.stroke();

    ctx.shadowBlur = isActive ? 8 : 2;
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.strokeStyle = piece.color;
    ctx.stroke();
    drawArrowHead(route[route.length - 2], route[route.length - 1], piece.color, isActive);
  }

  for (let index = 0; index < route.length; index += 1) {
    const point = toCanvasPoint(route[index]);
    ctx.shadowBlur = isActive ? 8 : 0;
    ctx.shadowColor = piece.color;
    ctx.fillStyle = index === route.length - 1 ? "#fff" : piece.color;
    ctx.strokeStyle = piece.color;
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.beginPath();
    ctx.arc(point.x, point.y, isActive ? 7 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawArrowHead(fromPoint, toPoint, color, isActive) {
  const from = toCanvasPoint(fromPoint);
  const to = toCanvasPoint(toPoint);
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const size = isActive ? 17 : 14;

  ctx.save();
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = isActive ? 12 : 5;
  ctx.beginPath();
  ctx.moveTo(to.x, to.y);
  ctx.lineTo(to.x - Math.cos(angle - Math.PI / 6) * size, to.y - Math.sin(angle - Math.PI / 6) * size);
  ctx.lineTo(to.x - Math.cos(angle + Math.PI / 6) * size, to.y - Math.sin(angle + Math.PI / 6) * size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPiece(piece) {
  if (!piece.visible || !piece.canvas) return;

  const progress = progressForPiece(piece, state.currentTime);
  const routePoint = pointAtProgress(piece.route, progress, piece.home);
  const image = piece.canvas;
  const { canvasPoint, width, height, ringRadiusX, ringRadiusY } = getPieceDrawMetrics(piece, routePoint);

  ctx.save();
  ctx.globalAlpha = piece.visible ? 1 : 0.45;
  ctx.shadowColor = piece.color;
  ctx.shadowBlur = 18;
  ctx.strokeStyle = piece.color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(canvasPoint.x, canvasPoint.y, ringRadiusX, ringRadiusY, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.shadowColor = "rgba(0,0,0,0.46)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.drawImage(image, canvasPoint.x - width / 2, canvasPoint.y - height, width, height);

  ctx.restore();
}

function getPieceDrawMetrics(piece, routePoint) {
  const image = piece.canvas;
  const canvasPoint = toCanvasPoint(routePoint);
  const width = state.bgRect.width * (piece.size / 100);
  const height = width * (image.height / image.width);
  return {
    canvasPoint,
    width,
    height,
    ringRadiusX: width * 0.45,
    ringRadiusY: Math.max(8, width * 0.12),
  };
}

function progressForPiece(piece, time) {
  const delay = clamp(piece.delay, 0, state.duration - 0.1);
  const arrival = clamp(Math.max(piece.arrival, delay + 0.1), 0.1, state.duration);
  if (time <= delay) return 0;
  if (time >= arrival) return 1;

  const elapsed = time - delay;
  const span = arrival - delay;
  const u = clamp(elapsed / span, 0, 1);
  const power = Math.max(1, piece.power);

  if (piece.curve === "easeOut") {
    return 1 - Math.pow(1 - u, power);
  }

  if (piece.curve === "easeIn") {
    return Math.pow(u, power);
  }

  if (piece.curve === "pauseSprint") {
    const pauseAt = clamp(piece.pauseAt, 0, Math.max(0, span - 0.1));
    const pauseFor = clamp(piece.pauseFor, 0, Math.max(0, span - pauseAt - 0.1));
    const pauseProgress = clamp(piece.pauseProgress / 100, 0.05, 0.9);

    if (elapsed < pauseAt) {
      const beforePause = pauseAt <= 0 ? 1 : elapsed / pauseAt;
      return pauseProgress * (1 - Math.pow(1 - beforePause, 1.4));
    }

    if (elapsed < pauseAt + pauseFor) {
      return pauseProgress;
    }

    const sprintSpan = Math.max(0.1, span - pauseAt - pauseFor);
    const sprintU = clamp((elapsed - pauseAt - pauseFor) / sprintSpan, 0, 1);
    return pauseProgress + (1 - pauseProgress) * (1 - Math.pow(1 - sprintU, power));
  }

  return u;
}

function pointAtProgress(route, progress, fallback) {
  if (!route.length) return fallback;
  if (route.length === 1) return route[0];

  const lengths = [];
  let totalLength = 0;

  for (let index = 1; index < route.length; index += 1) {
    const length = distanceInBackground(route[index - 1], route[index]);
    lengths.push(length);
    totalLength += length;
  }

  if (totalLength <= 0) return route[route.length - 1];

  let target = totalLength * clamp(progress, 0, 1);
  for (let index = 0; index < lengths.length; index += 1) {
    if (target <= lengths[index]) {
      const segmentProgress = lengths[index] === 0 ? 0 : target / lengths[index];
      return interpolate(route[index], route[index + 1], segmentProgress);
    }
    target -= lengths[index];
  }

  return route[route.length - 1];
}

function distanceInBackground(a, b) {
  const bgWidth = state.background?.width || 1;
  const bgHeight = state.background?.height || 1;
  const dx = (b.x - a.x) * bgWidth;
  const dy = (b.y - a.y) * bgHeight;
  return Math.hypot(dx, dy);
}

function handlePointerDown(event) {
  if (!state.editMode || state.playing || state.recording) return;
  const pointer = getPointerPosition(event);
  const normalized = toBackgroundPoint(pointer);
  if (!normalized) return;

  const piece = getActivePiece();
  const hitIndex = findRoutePoint(piece, pointer);

  if (hitIndex !== -1) {
    state.dragging = { pieceIndex: state.activePiece, pointIndex: hitIndex, movedStart: hitIndex === 0 };
    canvas.setPointerCapture(event.pointerId);
    return;
  }

  const initialHit = findInitialPieceHit(piece, pointer, normalized);
  if (initialHit) {
    ensureStartPoint(piece);
    state.dragging = {
      pieceIndex: state.activePiece,
      pointIndex: 0,
      offset: initialHit.offset,
      movedStart: true,
    };
    canvas.setPointerCapture(event.pointerId);
    return;
  }

  piece.route.push(normalized);
  if (piece.route.length === 1) piece.home = { ...normalized };
  setStatus("pointAdded", { name: getPieceName(piece) });
  state.dragging = { pieceIndex: state.activePiece, pointIndex: piece.route.length - 1 };
  canvas.setPointerCapture(event.pointerId);
}

function handlePointerMove(event) {
  if (!state.dragging) return;
  const pointer = getPointerPosition(event);
  const normalized = toBackgroundPoint(pointer);
  if (!normalized) return;

  const piece = pieces[state.dragging.pieceIndex];
  const nextPoint = state.dragging.offset
    ? {
        x: clamp(normalized.x - state.dragging.offset.x, 0, 1),
        y: clamp(normalized.y - state.dragging.offset.y, 0, 1),
      }
    : normalized;
  piece.route[state.dragging.pointIndex] = nextPoint;
  if (state.dragging.pointIndex === 0) {
    piece.home = { ...nextPoint };
  }
}

function handlePointerUp(event) {
  if (state.dragging) {
    if (state.dragging.movedStart) {
      setStatus("startPositionMoved");
    }
    canvas.releasePointerCapture(event.pointerId);
    state.dragging = null;
  }
}

function ensureStartPoint(piece) {
  if (!piece.route.length) {
    piece.route.push({ ...piece.home });
  }
}

function findInitialPieceHit(piece, pointer, normalized) {
  if (!piece.visible || !piece.canvas) return null;
  if (progressForPiece(piece, state.currentTime) > 0.04) return null;

  const startPoint = piece.route[0] || piece.home;
  const { canvasPoint, width, height, ringRadiusX, ringRadiusY } = getPieceDrawMetrics(piece, startPoint);
  const insideBody =
    pointer.x >= canvasPoint.x - width / 2 &&
    pointer.x <= canvasPoint.x + width / 2 &&
    pointer.y >= canvasPoint.y - height &&
    pointer.y <= canvasPoint.y + ringRadiusY;
  const ringDx = (pointer.x - canvasPoint.x) / Math.max(1, ringRadiusX);
  const ringDy = (pointer.y - canvasPoint.y) / Math.max(1, ringRadiusY);
  const insideRing = ringDx * ringDx + ringDy * ringDy <= 1.2;

  if (!insideBody && !insideRing) return null;

  return {
    offset: {
      x: normalized.x - startPoint.x,
      y: normalized.y - startPoint.y,
    },
  };
}

function findRoutePoint(piece, pointer) {
  for (let index = piece.route.length - 1; index >= 0; index -= 1) {
    const point = toCanvasPoint(piece.route[index]);
    if (Math.hypot(point.x - pointer.x, point.y - pointer.y) <= 14) {
      return index;
    }
  }
  return -1;
}

function getPointerPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}

function toCanvasPoint(point) {
  return {
    x: state.bgRect.x + point.x * state.bgRect.width,
    y: state.bgRect.y + point.y * state.bgRect.height,
  };
}

function toBackgroundPoint(point) {
  const rect = state.bgRect;
  if (
    point.x < rect.x ||
    point.x > rect.x + rect.width ||
    point.y < rect.y ||
    point.y > rect.y + rect.height
  ) {
    return null;
  }

  return {
    x: clamp((point.x - rect.x) / rect.width, 0, 1),
    y: clamp((point.y - rect.y) / rect.height, 0, 1),
  };
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  const nextWidth = Math.max(1, Math.round(rect.width));
  const nextHeight = Math.max(1, Math.round(rect.height));

  if (nextWidth === state.cssWidth && nextHeight === state.cssHeight && dpr === state.dpr) return;

  state.cssWidth = nextWidth;
  state.cssHeight = nextHeight;
  state.dpr = dpr;
  canvas.width = Math.round(nextWidth * dpr);
  canvas.height = Math.round(nextHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function calculateBackgroundRect() {
  const bgWidth = state.background?.width || 16;
  const bgHeight = state.background?.height || 9;
  const scale = Math.min(state.cssWidth / bgWidth, state.cssHeight / bgHeight);
  const width = bgWidth * scale;
  const height = bgHeight * scale;
  return {
    x: (state.cssWidth - width) / 2,
    y: (state.cssHeight - height) / 2,
    width,
    height,
  };
}

function setCurrentTime(time, options = {}) {
  const { syncVideo = true } = options;
  state.currentTime = clamp(time, 0, state.duration);
  ui.timeSlider.value = String(state.currentTime);
  ui.timeLabel.textContent = `${state.currentTime.toFixed(1)} / ${state.duration.toFixed(1)}s`;
  if (syncVideo) syncVideoToTime(false);
}

function syncVideoToTime(playAfterSync) {
  if (state.background?.type !== "video") return;
  const video = state.background.element;
  if (!Number.isFinite(video.duration) || video.duration <= 0) {
    if (playAfterSync) video.play().catch(() => {});
    return;
  }

  const target = state.currentTime % video.duration;
  if (Math.abs(video.currentTime - target) > 0.18) {
    video.currentTime = target;
  }

  if (playAfterSync) {
    video.play().catch(() => {});
  }
}

function syncDurationControls() {
  ui.durationInput.min = MIN_DURATION;
  ui.durationInput.max = MAX_DURATION;
  ui.durationRangeInput.min = MIN_DURATION;
  ui.durationRangeInput.max = MAX_DURATION;
  ui.durationRangeInput.value = state.duration;
  ui.durationInput.value = formatNumber(state.duration);
  ui.timeSlider.max = state.duration;
  ui.timeLabel.textContent = `${state.currentTime.toFixed(1)} / ${state.duration.toFixed(1)}s`;
}

function clampPieceTiming() {
  for (const piece of pieces) {
    piece.delay = clamp(piece.delay, 0, Math.max(0, state.duration - 0.1));
    piece.arrival = clamp(piece.arrival, piece.delay + 0.1, state.duration);
    piece.pauseAt = clamp(piece.pauseAt, 0, Math.max(0, piece.arrival - piece.delay));
    piece.pauseFor = clamp(piece.pauseFor, 0, Math.max(0, piece.arrival - piece.delay - piece.pauseAt));
  }
}

function getActivePiece() {
  return pieces[state.activePiece];
}

function cloneRoute(route) {
  return route.map((point) => ({ ...point }));
}

function interpolate(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load ${src}`));
    image.src = src;
  });
}

function waitForVideoMetadata(video) {
  return new Promise((resolve, reject) => {
    video.addEventListener("loadedmetadata", () => resolve(), { once: true });
    video.addEventListener("error", () => reject(new Error("Unable to load video")), { once: true });
  });
}

function cleanupBackgroundUrl() {
  if (state.backgroundObjectUrl) {
    URL.revokeObjectURL(state.backgroundObjectUrl);
    state.backgroundObjectUrl = "";
  }
}

function cleanupDownloadUrl() {
  if (state.downloadObjectUrl) {
    URL.revokeObjectURL(state.downloadObjectUrl);
    state.downloadObjectUrl = "";
  }
}

function triggerDownload(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}

function setStatus(key, params = {}) {
  state.statusKey = key;
  state.statusParams = params;
  ui.statusText.textContent = t(key, params);
}

function t(key, params = {}) {
  const value = translations[state.language]?.[key] ?? translations.zh[key] ?? key;
  return typeof value === "function" ? value(params) : value;
}

function formatNumber(value) {
  return Number(value).toFixed(1);
}

function formatFileTime(value) {
  return `${Number(value).toFixed(2).replace(".", "-")}s`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

window.__runrunDebug = {
  get pieces() {
    return pieces;
  },
  get state() {
    return state;
  },
  progressForPiece: (index, time) => progressForPiece(pieces[index], time),
  pointAtProgress: (index, progress) => pointAtProgress(pieces[index].route, progress, pieces[index].home),
  setTime: setCurrentTime,
};
