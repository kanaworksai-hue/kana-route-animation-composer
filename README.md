# KANA Route Animation Composer

[English](#english) | [日本語](#日本語) | [中文](#中文)

## English

KANA Route Animation Composer is a browser-based canvas tool for creating route animations with a custom background and up to three moving pieces.

### Features

- Upload an image or video as the background.
- Use 1 to 3 pieces, replace their images, and adjust each piece independently.
- Draw routes manually on the canvas.
- Move each piece's start position by dragging the piece or the first route point at 0 seconds.
- Adjust duration from 5 to 15 seconds.
- Choose speed curves: linear, fast then slow, slow then fast, or pause then sprint.
- Toggle route visibility during playback.
- Download the result as WebM video, PNG frame, or JPEG frame.
- Switch the interface between English, Japanese, and Chinese.

### Run Locally

```bash
node server.mjs
```

Then open `http://127.0.0.1:5173/`.

### Usage

1. Upload or keep the default background.
2. Select a piece and draw its route by clicking the canvas.
3. Adjust the piece size, timing, and speed curve.
4. Preview with Play.
5. Choose the download type and export the result.

## 日本語

KANA Route Animation Composer は、好きな背景と最大3つの駒を使ってルートアニメーションを作成できるブラウザ向けキャンバスツールです。

### 主な機能

- 画像または動画を背景としてアップロードできます。
- 駒は1〜3個まで使用でき、それぞれ画像や設定を個別に調整できます。
- キャンバス上でクリックしてルートを手描きできます。
- 0秒の状態で駒または最初のルート点をドラッグし、初期位置を移動できます。
- 全体時間は5秒から15秒まで調整できます。
- 速度カーブは、一定速度、速く出てゆっくり、ゆっくり出て速く、途中停止してダッシュから選べます。
- 再生中のルート表示をオン/オフできます。
- WebM動画、PNGフレーム、JPEGフレームとして保存できます。
- UIは英語、日本語、中国語に切り替えられます。

### ローカルで起動

```bash
node server.mjs
```

その後、`http://127.0.0.1:5173/` を開いてください。

### 使い方

1. 背景をアップロードするか、初期背景をそのまま使います。
2. 駒を選択し、キャンバスをクリックしてルートを描きます。
3. 駒のサイズ、タイミング、速度カーブを調整します。
4. Playでプレビューします。
5. 保存形式を選んで書き出します。

## 中文

KANA Route Animation Composer 是一个在浏览器中运行的画布工具，可以用自定义背景和最多三个棋子制作路线动画。

### 功能

- 可以上传图片或视频作为背景。
- 可以使用 1 到 3 个棋子，并分别替换图片和调整设置。
- 可以在画布上手动画路线。
- 时间在 0 秒时，可以拖动棋子或第一个路线点来移动初始位置。
- 总时长可以在 5 秒到 15 秒之间调整。
- 速度曲线支持匀速、先快后慢、先慢后快、中途停顿再冲刺。
- 播放时可以切换是否显示路线。
- 可以下载为 WebM 视频、PNG 当前画面或 JPEG 当前画面。
- 界面支持英文、日文、中文切换。

### 本地运行

```bash
node server.mjs
```

然后打开 `http://127.0.0.1:5173/`。

### 使用方法

1. 上传背景，或直接使用默认背景。
2. 选择一个棋子，在画布上点击绘制路线。
3. 调整棋子的尺寸、时间和速度曲线。
4. 点击 Play 预览。
5. 选择下载类型并导出结果。
