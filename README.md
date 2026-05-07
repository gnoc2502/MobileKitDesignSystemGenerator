# MobileKit DS Generator — v2

## Quick start

1. Extract zip → giữ nguyên tên folder (ví dụ `D:\DS Plugin`)
2. Mở **Figma Desktop** → open a **design file** (không phải FigJam)
3. **Plugins → Manage plugins in development → remove plugin cũ** (nếu đã import v1)
4. **Plugins → Development → Import plugin from manifest…** → chọn `manifest.json`
5. Chạy: **Plugins → Development → MobileKit DS Generator → 🚀 Generate Design System**

## What's new in v2

### 🎯 Full Variable Binding across all components
Mọi property có thể bind giờ đều bind: **fills, strokes, padding, gap, corner radius, font size, line height**. Đổi 1 biến ở Foundations → toàn bộ components tự update.

Ví dụ: Đổi `Brand/Primary` từ Blue sang Green → tất cả primary buttons, focused inputs, active tab bars, progress bars, loaders, selected radios/checkboxes… đều đổi theo.

### 🌓 Light/Dark Mode hoạt động đầy đủ
Chọn bất kỳ component nào → đổi mode của `Semantic Colors` trong Layer panel → toàn bộ component repaints. Trước đây components hardcode hex → mode switching vô tác dụng.

### 🔤 Text Styles bind vào Typography Variables
Mỗi Text Style (Heading/H1, Body/Medium, Button/Large, v.v.) giờ có `fontSize` + `lineHeight` bind vào Typography Variables. Đổi 1 giá trị → cập nhật toàn bộ text dùng style đó.

### 📋 Lookscout-style Showcase Board
Mỗi component giờ có 1 Showcase board đi kèm với:
- Tiêu đề + mô tả design intent
- Bảng: rows = variants chính (hierarchy/state/type), cols = sizes/variations
- Instance thật được render trong mỗi ô → nhìn 1 lần hiểu toàn bộ

### 🔧 Fixed variant overlap bug
Trong v1, tất cả variants bị chồng đè lên nhau ở vị trí (0,0) vì không set x/y trước khi `combineAsVariants`. V2 lay out variants thành grid trước → ComponentSet đẹp và readable.

### 🎛️ Boolean properties cho icons
`Button` component giờ có `Show Lead Icon` và `Show Trail Icon` là boolean props thay vì variant dimension. Giảm từ 192 variants → 48 variants mà linh hoạt hơn.

### ♻️ Re-run safety
Chạy lại plugin trên file đã có variables → không tạo duplicate. Registry hydrate lại và cập nhật values tại chỗ.

## Folder structure

```
manifest.json              ← Plugin manifest
package.json, esbuild.js, copy-ui.js, tsconfig.json
src/
  code.ts                  ← Entry, wrapped in async IIFE
  ui.html                  ← UI panel
  tokens/                  ← Color, typography, spacing tokens
  utils/
    registry.ts            ← NEW: Variable Registry
    binder.ts              ← NEW: Variable binding helpers
    showcase.ts            ← NEW: Lookscout-style showcase builder
    color-utils.ts
    node-utils.ts
  generators/
    foundations/           ← Populate Registry + re-run safe
    components/            ← 100% bound to Registry tokens
    documentation/
dist/
  code.js                  ← ~95KB bundled
  ui.html
```

## Dev workflow

```bash
npm install
npm run build
npm run watch
```

Plugin đã build sẵn trong `dist/` — bạn không cần install gì để test.

## Known limitations

- **FigJam không support**: Variables API chỉ hoạt động trong Figma design files
- **Figma Desktop bản mới**: cần bản 2024+ để support `setBoundVariable` trên TextStyle và `setCurrentPageAsync`
- **Inter font**: Plugin giả định file đang dùng Inter (đủ 4 weights: Regular, Medium, Semi Bold, Bold). Nếu thiếu, fallback về Regular.
