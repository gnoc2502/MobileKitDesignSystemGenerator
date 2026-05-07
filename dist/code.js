"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

  // src/tokens/color-tokens.ts
  var PRIMITIVE_COLORS = {
    Gray: {
      "50": "#FAFAFA",
      "100": "#F5F5F5",
      "200": "#E5E5E5",
      "300": "#D4D4D4",
      "400": "#A3A3A3",
      "500": "#737373",
      "600": "#525252",
      "700": "#404040",
      "800": "#262626",
      "900": "#171717"
    },
    Blue: {
      "50": "#EFF6FF",
      "100": "#DBEAFE",
      "200": "#BFDBFE",
      "300": "#93C5FD",
      "400": "#60A5FA",
      "500": "#3B82F6",
      "600": "#2563EB",
      "700": "#1D4ED8",
      "800": "#1E40AF",
      "900": "#1E3A8A"
    },
    Green: {
      "50": "#F0FDF4",
      "100": "#DCFCE7",
      "200": "#BBF7D0",
      "300": "#86EFAC",
      "400": "#4ADE80",
      "500": "#22C55E",
      "600": "#16A34A",
      "700": "#15803D",
      "800": "#166534",
      "900": "#14532D"
    },
    Red: {
      "50": "#FEF2F2",
      "100": "#FEE2E2",
      "200": "#FECACA",
      "300": "#FCA5A5",
      "400": "#F87171",
      "500": "#EF4444",
      "600": "#DC2626",
      "700": "#B91C1C",
      "800": "#991B1B",
      "900": "#7F1D1D"
    },
    Orange: {
      "50": "#FFF7ED",
      "100": "#FFEDD5",
      "200": "#FED7AA",
      "300": "#FDBA74",
      "400": "#FB923C",
      "500": "#F97316",
      "600": "#EA580C",
      "700": "#C2410C",
      "800": "#9A3412",
      "900": "#7C2D12"
    },
    Purple: {
      "50": "#FAF5FF",
      "100": "#F3E8FF",
      "200": "#E9D5FF",
      "300": "#D8B4FE",
      "400": "#C084FC",
      "500": "#A855F7",
      "600": "#9333EA",
      "700": "#7E22CE",
      "800": "#6B21A8",
      "900": "#581C87"
    },
    White: {
      "0": "#FFFFFF"
    },
    Black: {
      "0": "#000000"
    }
  };
  var SEMANTIC_COLORS = {
    // Brand
    "Brand/Primary": { lightAlias: "Blue/600", darkAlias: "Blue/400" },
    "Brand/Secondary": { lightAlias: "Purple/600", darkAlias: "Purple/400" },
    "Brand/Primary Hover": { lightAlias: "Blue/700", darkAlias: "Blue/300" },
    "Brand/Primary Pressed": { lightAlias: "Blue/800", darkAlias: "Blue/200" },
    // Surface
    "Surface/Background": { lightAlias: "White/0", darkAlias: "Gray/900" },
    "Surface/Card": { lightAlias: "Gray/50", darkAlias: "Gray/800" },
    "Surface/Elevated": { lightAlias: "White/0", darkAlias: "Gray/700" },
    "Surface/Overlay": { lightAlias: "Black/0", darkAlias: "Black/0" },
    // Text
    "Text/Primary": { lightAlias: "Gray/900", darkAlias: "Gray/50" },
    "Text/Secondary": { lightAlias: "Gray/600", darkAlias: "Gray/400" },
    "Text/Tertiary": { lightAlias: "Gray/400", darkAlias: "Gray/600" },
    "Text/Disabled": { lightAlias: "Gray/300", darkAlias: "Gray/700" },
    "Text/OnBrand": { lightAlias: "White/0", darkAlias: "White/0" },
    // Status — Success
    "Success/Default": { lightAlias: "Green/600", darkAlias: "Green/400" },
    "Success/Surface": { lightAlias: "Green/50", darkAlias: "Green/900" },
    "Success/Text": { lightAlias: "Green/700", darkAlias: "Green/300" },
    // Status — Error
    "Error/Default": { lightAlias: "Red/600", darkAlias: "Red/400" },
    "Error/Surface": { lightAlias: "Red/50", darkAlias: "Red/900" },
    "Error/Text": { lightAlias: "Red/700", darkAlias: "Red/300" },
    // Status — Warning
    "Warning/Default": { lightAlias: "Orange/500", darkAlias: "Orange/400" },
    "Warning/Surface": { lightAlias: "Orange/50", darkAlias: "Orange/900" },
    "Warning/Text": { lightAlias: "Orange/700", darkAlias: "Orange/300" },
    // Border
    "Border/Default": { lightAlias: "Gray/200", darkAlias: "Gray/700" },
    "Border/Strong": { lightAlias: "Gray/400", darkAlias: "Gray/500" },
    "Border/Focused": { lightAlias: "Blue/500", darkAlias: "Blue/400" },
    // Icon
    "Icon/Primary": { lightAlias: "Gray/900", darkAlias: "Gray/50" },
    "Icon/Secondary": { lightAlias: "Gray/500", darkAlias: "Gray/400" },
    "Icon/OnBrand": { lightAlias: "White/0", darkAlias: "White/0" },
    "Icon/Disabled": { lightAlias: "Gray/300", darkAlias: "Gray/700" }
  };

  // src/utils/color-utils.ts
  function hexToFigmaRGB(hex) {
    const fallback = { r: 0, g: 0, b: 0 };
    if (typeof hex !== "string") return fallback;
    let h = hex.trim().replace(/^#/, "");
    if (h.length === 3) {
      h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    }
    if (h.length === 8) h = h.substring(0, 6);
    if (h.length !== 6 || !/^[0-9A-Fa-f]{6}$/.test(h)) {
      console.warn(`[MobileKit] Invalid hex "${hex}", using black fallback`);
      return fallback;
    }
    const r = parseInt(h.substring(0, 2), 16) / 255;
    const g = parseInt(h.substring(2, 4), 16) / 255;
    const b = parseInt(h.substring(4, 6), 16) / 255;
    if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) {
      return fallback;
    }
    return { r, g, b };
  }
  function hexToFigmaRGBA(hex, alpha = 1) {
    const rgb = hexToFigmaRGB(hex);
    return __spreadProps(__spreadValues({}, rgb), { a: alpha });
  }
  var resolvedStyles = {};
  async function resolveInterStyle(desiredStyle) {
    if (resolvedStyles[desiredStyle]) return resolvedStyles[desiredStyle];
    const candidates = getCandidates(desiredStyle);
    for (const style of candidates) {
      try {
        await figma.loadFontAsync({ family: "Inter", style });
        resolvedStyles[desiredStyle] = style;
        return style;
      } catch (_) {
      }
    }
    console.warn(`Could not resolve Inter style "${desiredStyle}", falling back to Regular`);
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    resolvedStyles[desiredStyle] = "Regular";
    return "Regular";
  }
  function getCandidates(style) {
    switch (style) {
      case "Semi Bold":
        return ["Semi Bold", "SemiBold", "Semibold"];
      case "SemiBold":
        return ["SemiBold", "Semi Bold", "Semibold"];
      case "Extra Bold":
        return ["Extra Bold", "ExtraBold", "Extrabold"];
      case "ExtraBold":
        return ["ExtraBold", "Extra Bold", "Extrabold"];
      default:
        return [style];
    }
  }
  async function loadInterFont(style) {
    const resolved = await resolveInterStyle(style);
    return { family: "Inter", style: resolved };
  }

  // src/utils/registry.ts
  var registry = {
    primitiveColor: {},
    // e.g. "Blue/600" → Variable
    semanticColor: {},
    // e.g. "Brand/Primary" → Variable
    spacing: {},
    // e.g. "Spacing/4" → Variable
    radiusPrim: {},
    // e.g. "Radius/Medium" → Variable
    radiusSem: {},
    // e.g. "Radius/Button" → Variable
    typoSize: {},
    // e.g. "Body/Medium/Size" → Variable
    typoLine: {}
    // e.g. "Body/Medium/LineHeight" → Variable
  };
  async function hydrateRegistry() {
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    const vars = await figma.variables.getLocalVariablesAsync();
    const idToVar = {};
    for (const v of vars) idToVar[v.id] = v;
    for (const col of collections) {
      let bucket = null;
      switch (col.name) {
        case "Primitive Colors":
          bucket = registry.primitiveColor;
          break;
        case "Semantic Colors":
          bucket = registry.semanticColor;
          break;
        case "Spacing":
          bucket = registry.spacing;
          break;
        case "Radius":
          bucket = registry.radiusPrim;
          break;
        case "Radius Semantic":
          bucket = registry.radiusSem;
          break;
        case "Typography":
          bucket = null;
          break;
        default:
          continue;
      }
      if (bucket) {
        for (const vid of col.variableIds) {
          const v = idToVar[vid];
          if (v) bucket[v.name] = v;
        }
      }
      if (col.name === "Typography") {
        for (const vid of col.variableIds) {
          const v = idToVar[vid];
          if (!v) continue;
          if (v.name.endsWith("/Size")) registry.typoSize[v.name] = v;
          if (v.name.endsWith("/LineHeight")) registry.typoLine[v.name] = v;
        }
      }
    }
  }
  var getSemanticColor = (name) => registry.semanticColor[name];
  var getSpacing = (name) => registry.spacing[name];
  var getRadiusSem = (name) => registry.radiusSem[name];
  var getRadiusPrim = (name) => registry.radiusPrim[name];

  // src/generators/foundations/colors.ts
  async function generateColors(onProgress) {
    onProgress == null ? void 0 : onProgress("Creating Primitive Colors collection\u2026");
    await createPrimitiveColors();
    onProgress == null ? void 0 : onProgress("Creating Semantic Colors collection (Light/Dark)\u2026");
    await createSemanticColors();
    onProgress == null ? void 0 : onProgress("\u2705 Colors done!");
  }
  async function createPrimitiveColors() {
    const existing = await findCollection("Primitive Colors");
    if (existing) {
      await hydrateFromCollection(existing, registry.primitiveColor);
      return;
    }
    const collection = figma.variables.createVariableCollection("Primitive Colors");
    const defaultModeId = collection.modes[0].modeId;
    collection.renameMode(defaultModeId, "Value");
    for (const [hue, shades] of Object.entries(PRIMITIVE_COLORS)) {
      for (const [shade, hex] of Object.entries(shades)) {
        const varName = `${hue}/${shade}`;
        const variable = figma.variables.createVariable(varName, collection, "COLOR");
        variable.setValueForMode(defaultModeId, hexToFigmaRGBA(hex));
        registry.primitiveColor[varName] = variable;
      }
    }
  }
  async function createSemanticColors() {
    const existing = await findCollection("Semantic Colors");
    if (existing) {
      await hydrateFromCollection(existing, registry.semanticColor);
      return;
    }
    const collection = figma.variables.createVariableCollection("Semantic Colors");
    const lightModeId = collection.modes[0].modeId;
    collection.renameMode(lightModeId, "Light");
    const darkModeId = collection.addMode("Dark");
    for (const [tokenPath, token] of Object.entries(SEMANTIC_COLORS)) {
      const variable = figma.variables.createVariable(tokenPath, collection, "COLOR");
      const lightPrimVar = registry.primitiveColor[token.lightAlias];
      const darkPrimVar = registry.primitiveColor[token.darkAlias];
      if (lightPrimVar && darkPrimVar) {
        variable.setValueForMode(lightModeId, {
          type: "VARIABLE_ALIAS",
          id: lightPrimVar.id
        });
        variable.setValueForMode(darkModeId, {
          type: "VARIABLE_ALIAS",
          id: darkPrimVar.id
        });
      } else {
        const lightHex = getPrimitiveHex(token.lightAlias);
        const darkHex = getPrimitiveHex(token.darkAlias);
        variable.setValueForMode(lightModeId, hexToFigmaRGBA(lightHex));
        variable.setValueForMode(darkModeId, hexToFigmaRGBA(darkHex));
      }
      registry.semanticColor[tokenPath] = variable;
    }
  }
  function getPrimitiveHex(path) {
    var _a, _b;
    const [hue, shade] = path.split("/");
    return (_b = (_a = PRIMITIVE_COLORS[hue]) == null ? void 0 : _a[shade]) != null ? _b : "#FF00FF";
  }
  async function findCollection(name) {
    var _a;
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    return (_a = cols.find((c) => c.name === name)) != null ? _a : null;
  }
  async function hydrateFromCollection(col, bucket) {
    for (const vid of col.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(vid);
      if (v) bucket[v.name] = v;
    }
  }

  // src/tokens/typo-tokens.ts
  var TYPOGRAPHY_TOKENS = {
    // Headings
    "Heading/H1": {
      family: "Inter",
      style: "Bold",
      size: 48,
      lineHeight: 56,
      letterSpacing: -0.96
      // -0.02em * 48
    },
    "Heading/H2": {
      family: "Inter",
      style: "Bold",
      size: 36,
      lineHeight: 44,
      letterSpacing: -0.72
      // -0.02em * 36
    },
    "Heading/H3": {
      family: "Inter",
      style: "Semi Bold",
      size: 30,
      lineHeight: 38,
      letterSpacing: -0.3
      // -0.01em * 30
    },
    "Heading/H4": {
      family: "Inter",
      style: "Semi Bold",
      size: 24,
      lineHeight: 32,
      letterSpacing: -0.24
    },
    "Heading/H5": {
      family: "Inter",
      style: "Medium",
      size: 20,
      lineHeight: 28,
      letterSpacing: 0
    },
    "Heading/H6": {
      family: "Inter",
      style: "Medium",
      size: 16,
      lineHeight: 24,
      letterSpacing: 0
    },
    // Body
    "Body/Large": {
      family: "Inter",
      style: "Regular",
      size: 18,
      lineHeight: 28,
      letterSpacing: 0
    },
    "Body/Medium": {
      family: "Inter",
      style: "Regular",
      size: 16,
      lineHeight: 24,
      letterSpacing: 0
    },
    "Body/Small": {
      family: "Inter",
      style: "Regular",
      size: 14,
      lineHeight: 20,
      letterSpacing: 0
    },
    // Caption
    "Caption/Default": {
      family: "Inter",
      style: "Regular",
      size: 12,
      lineHeight: 16,
      letterSpacing: 0.12
      // 0.01em * 12
    },
    // Button text
    "Button/Large": {
      family: "Inter",
      style: "Semi Bold",
      size: 16,
      lineHeight: 24,
      letterSpacing: 0.16
    },
    "Button/Medium": {
      family: "Inter",
      style: "Semi Bold",
      size: 14,
      lineHeight: 20,
      letterSpacing: 0.14
    },
    "Button/Small": {
      family: "Inter",
      style: "Medium",
      size: 12,
      lineHeight: 16,
      letterSpacing: 0.24
    },
    // Label
    "Label/Large": {
      family: "Inter",
      style: "Medium",
      size: 14,
      lineHeight: 20,
      letterSpacing: 0
    },
    "Label/Medium": {
      family: "Inter",
      style: "Medium",
      size: 12,
      lineHeight: 16,
      letterSpacing: 0
    }
  };

  // src/utils/binder.ts
  function boundFill(semanticName, fallbackHex = "#FF00FF") {
    const rgb = hexToFigmaRGB(fallbackHex);
    const safe = {
      r: Number.isFinite(rgb.r) ? rgb.r : 0,
      g: Number.isFinite(rgb.g) ? rgb.g : 0,
      b: Number.isFinite(rgb.b) ? rgb.b : 0
    };
    const base = { type: "SOLID", color: safe };
    const v = getSemanticColor(semanticName);
    if (!v) return base;
    try {
      return figma.variables.setBoundVariableForPaint(base, "color", v);
    } catch (e) {
      console.warn(`[MobileKit] setBoundVariableForPaint failed for "${semanticName}":`, e);
      return base;
    }
  }
  function bindRadius(node, semanticName, fallbackPx = 8) {
    var _a;
    const v = (_a = getRadiusSem(semanticName)) != null ? _a : getRadiusPrim(semanticName);
    if (v) {
      node.setBoundVariable("topLeftRadius", v);
      node.setBoundVariable("topRightRadius", v);
      node.setBoundVariable("bottomLeftRadius", v);
      node.setBoundVariable("bottomRightRadius", v);
    } else {
      node.cornerRadius = fallbackPx;
    }
  }
  function bindPaddingAll(node, spacingName, fallbackPx) {
    const v = getSpacing(spacingName);
    if (v) {
      node.setBoundVariable("paddingTop", v);
      node.setBoundVariable("paddingRight", v);
      node.setBoundVariable("paddingBottom", v);
      node.setBoundVariable("paddingLeft", v);
    } else {
      node.paddingTop = fallbackPx;
      node.paddingRight = fallbackPx;
      node.paddingBottom = fallbackPx;
      node.paddingLeft = fallbackPx;
    }
  }
  function bindPaddingEach(node, pads, fallback) {
    const bind = (prop, name, fallPx) => {
      const v = getSpacing(name);
      if (v) {
        node.setBoundVariable(prop, v);
      } else {
        node[prop] = fallPx;
      }
    };
    bind("paddingTop", pads.top, fallback.top);
    bind("paddingRight", pads.right, fallback.right);
    bind("paddingBottom", pads.bottom, fallback.bottom);
    bind("paddingLeft", pads.left, fallback.left);
  }
  function bindGap(node, spacingName, fallbackPx) {
    const v = getSpacing(spacingName);
    if (v) {
      node.setBoundVariable("itemSpacing", v);
    } else {
      node.itemSpacing = fallbackPx;
    }
  }
  var textStyleCache = null;
  async function ensureTextStyleCache() {
    if (textStyleCache) return textStyleCache;
    const styles = await figma.getLocalTextStylesAsync();
    const map = {};
    for (const s of styles) map[s.name] = s;
    textStyleCache = map;
    return map;
  }
  async function applyTextStyle(text, styleName) {
    const cache = await ensureTextStyleCache();
    const style = cache[styleName];
    if (!style) return false;
    await text.setTextStyleIdAsync(style.id);
    return true;
  }
  function invalidateTextStyleCache() {
    textStyleCache = null;
  }

  // src/generators/foundations/typography.ts
  async function generateTypography(onProgress) {
    var _a;
    onProgress == null ? void 0 : onProgress("Loading Inter font variants\u2026");
    const stylesNeeded = /* @__PURE__ */ new Set();
    for (const t of Object.values(TYPOGRAPHY_TOKENS)) {
      stylesNeeded.add(t.style);
    }
    const fontNameMap = {};
    for (const style of stylesNeeded) {
      fontNameMap[style] = await loadInterFont(style);
    }
    onProgress == null ? void 0 : onProgress("Creating Typography variable collection\u2026");
    let collection = await findCollection2("Typography");
    let modeId;
    if (collection) {
      modeId = collection.modes[0].modeId;
      for (const vid of collection.variableIds) {
        const v = await figma.variables.getVariableByIdAsync(vid);
        if (!v) continue;
        if (v.name.endsWith("/Size")) registry.typoSize[v.name] = v;
        if (v.name.endsWith("/LineHeight")) registry.typoLine[v.name] = v;
      }
    } else {
      collection = figma.variables.createVariableCollection("Typography");
      modeId = collection.modes[0].modeId;
      collection.renameMode(modeId, "Value");
    }
    onProgress == null ? void 0 : onProgress("Creating Text Styles + binding to variables\u2026");
    const existingStyles = await figma.getLocalTextStylesAsync();
    const styleByName = {};
    for (const s of existingStyles) styleByName[s.name] = s;
    for (const [name, token] of Object.entries(TYPOGRAPHY_TOKENS)) {
      let sizeVar = registry.typoSize[`${name}/Size`];
      if (!sizeVar) {
        sizeVar = figma.variables.createVariable(`${name}/Size`, collection, "FLOAT");
        registry.typoSize[`${name}/Size`] = sizeVar;
      }
      sizeVar.setValueForMode(modeId, token.size);
      let lineVar = registry.typoLine[`${name}/LineHeight`];
      if (!lineVar) {
        lineVar = figma.variables.createVariable(`${name}/LineHeight`, collection, "FLOAT");
        registry.typoLine[`${name}/LineHeight`] = lineVar;
      }
      lineVar.setValueForMode(modeId, token.lineHeight);
      const style = (_a = styleByName[name]) != null ? _a : figma.createTextStyle();
      style.name = name;
      style.fontName = fontNameMap[token.style];
      style.fontSize = token.size;
      style.lineHeight = { value: token.lineHeight, unit: "PIXELS" };
      if (token.letterSpacing !== 0) {
        style.letterSpacing = { value: token.letterSpacing, unit: "PIXELS" };
      }
      try {
        style.setBoundVariable("fontSize", sizeVar);
        style.setBoundVariable("lineHeight", lineVar);
      } catch (e) {
        console.warn(`Could not bind variables on style "${name}":`, e);
      }
    }
    invalidateTextStyleCache();
    onProgress == null ? void 0 : onProgress("\u2705 Typography done!");
  }
  async function findCollection2(name) {
    var _a;
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    return (_a = cols.find((c) => c.name === name)) != null ? _a : null;
  }

  // src/tokens/spacing-tokens.ts
  var SPACING_TOKENS = {
    "Spacing/0": 0,
    "Spacing/1": 4,
    "Spacing/2": 8,
    "Spacing/3": 12,
    "Spacing/4": 16,
    "Spacing/5": 20,
    "Spacing/6": 24,
    "Spacing/8": 32,
    "Spacing/10": 40,
    "Spacing/12": 48,
    "Spacing/16": 64,
    "Spacing/20": 80
  };
  var GRID_TOKENS = {
    "Grid/Columns": 4,
    "Grid/Gutter": 16,
    "Grid/Margin": 16
  };
  var RADIUS_PRIMITIVE = {
    "Radius/None": 0,
    "Radius/XSmall": 4,
    "Radius/Small": 8,
    "Radius/Medium": 12,
    "Radius/Large": 16,
    "Radius/XLarge": 24,
    "Radius/Full": 9999
  };
  var RADIUS_SEMANTIC = {
    "Radius/Button": "Radius/Medium",
    // 12px
    "Radius/Card": "Radius/XLarge",
    // 24px
    "Radius/Input": "Radius/Small",
    // 8px
    "Radius/Badge": "Radius/Full",
    // 9999px (pill)
    "Radius/Modal": "Radius/XLarge",
    // 24px
    "Radius/Avatar": "Radius/Full"
    // circle
  };

  // src/generators/foundations/spacing.ts
  async function generateSpacing(onProgress) {
    onProgress == null ? void 0 : onProgress("Creating Spacing variables\u2026");
    await ensureSpacingCollection();
    onProgress == null ? void 0 : onProgress("Creating Grid variables\u2026");
    await ensureGridCollection();
    onProgress == null ? void 0 : onProgress("\u2705 Spacing & Grid done!");
  }
  async function ensureSpacingCollection() {
    const existing = await findCollection3("Spacing");
    let collection;
    let modeId;
    if (existing) {
      collection = existing;
      modeId = collection.modes[0].modeId;
      for (const vid of collection.variableIds) {
        const v = await figma.variables.getVariableByIdAsync(vid);
        if (v) registry.spacing[v.name] = v;
      }
    } else {
      collection = figma.variables.createVariableCollection("Spacing");
      modeId = collection.modes[0].modeId;
      collection.renameMode(modeId, "Value");
    }
    for (const [name, value] of Object.entries(SPACING_TOKENS)) {
      let v = registry.spacing[name];
      if (!v) {
        v = figma.variables.createVariable(name, collection, "FLOAT");
        registry.spacing[name] = v;
      }
      v.setValueForMode(modeId, value);
    }
  }
  async function ensureGridCollection() {
    var _a;
    const existing = await findCollection3("Grid");
    let collection;
    let modeId;
    if (existing) {
      collection = existing;
      modeId = collection.modes[0].modeId;
    } else {
      collection = figma.variables.createVariableCollection("Grid");
      modeId = collection.modes[0].modeId;
      collection.renameMode(modeId, "Value");
    }
    const existingIds = new Set(collection.variableIds);
    const existingByName = {};
    for (const vid of existingIds) {
      const v = await figma.variables.getVariableByIdAsync(vid);
      if (v) existingByName[v.name] = v;
    }
    for (const [name, value] of Object.entries(GRID_TOKENS)) {
      const v = (_a = existingByName[name]) != null ? _a : figma.variables.createVariable(name, collection, "FLOAT");
      v.setValueForMode(modeId, value);
    }
  }
  async function findCollection3(name) {
    var _a;
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    return (_a = cols.find((c) => c.name === name)) != null ? _a : null;
  }

  // src/generators/foundations/radius.ts
  async function generateRadius(onProgress) {
    var _a;
    onProgress == null ? void 0 : onProgress("Creating Radius variables\u2026");
    const existing = await findCollection4("Radius");
    let collection;
    let modeId;
    if (existing) {
      collection = existing;
      modeId = collection.modes[0].modeId;
      for (const vid of collection.variableIds) {
        const v = await figma.variables.getVariableByIdAsync(vid);
        if (!v) continue;
        if (v.name in RADIUS_PRIMITIVE) registry.radiusPrim[v.name] = v;
        if (v.name in RADIUS_SEMANTIC) registry.radiusSem[v.name] = v;
      }
    } else {
      collection = figma.variables.createVariableCollection("Radius");
      modeId = collection.modes[0].modeId;
      collection.renameMode(modeId, "Value");
    }
    for (const [name, value] of Object.entries(RADIUS_PRIMITIVE)) {
      let v = registry.radiusPrim[name];
      if (!v) {
        v = figma.variables.createVariable(name, collection, "FLOAT");
        registry.radiusPrim[name] = v;
      }
      v.setValueForMode(modeId, value);
    }
    for (const [name, aliasTarget] of Object.entries(RADIUS_SEMANTIC)) {
      let v = registry.radiusSem[name];
      if (!v) {
        v = figma.variables.createVariable(name, collection, "FLOAT");
        registry.radiusSem[name] = v;
      }
      const target = registry.radiusPrim[aliasTarget];
      if (target) {
        v.setValueForMode(modeId, {
          type: "VARIABLE_ALIAS",
          id: target.id
        });
      } else {
        v.setValueForMode(modeId, (_a = RADIUS_PRIMITIVE[aliasTarget]) != null ? _a : 0);
      }
    }
    onProgress == null ? void 0 : onProgress("\u2705 Radius done!");
  }
  async function findCollection4(name) {
    var _a;
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    return (_a = cols.find((c) => c.name === name)) != null ? _a : null;
  }

  // src/utils/node-utils.ts
  async function getOrCreatePage(name) {
    await figma.loadAllPagesAsync();
    for (const child of figma.root.children) {
      if (child.name === name) return child;
    }
    const page = figma.createPage();
    page.name = name;
    return page;
  }

  // src/utils/showcase.ts
  var CARD_PAD = 48;
  var GUTTER = 24;
  var ROW_LABEL_W = 120;
  async function buildShowcase(opts) {
    var _a, _b;
    await loadInterFont("Bold");
    await loadInterFont("Semi Bold");
    await loadInterFont("Medium");
    await loadInterFont("Regular");
    const card = figma.createFrame();
    card.name = `\u{1F4CB} ${opts.title} \u2014 Showcase`;
    card.layoutMode = "VERTICAL";
    card.primaryAxisSizingMode = "AUTO";
    card.counterAxisSizingMode = "AUTO";
    card.itemSpacing = 32;
    bindPaddingEach(
      card,
      { top: "Spacing/12", right: "Spacing/12", bottom: "Spacing/12", left: "Spacing/12" },
      { top: CARD_PAD, right: CARD_PAD, bottom: CARD_PAD, left: CARD_PAD }
    );
    card.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    bindRadius(card, "Radius/Card", 24);
    card.effects = [{
      type: "DROP_SHADOW",
      color: { r: 0, g: 0, b: 0, a: 0.06 },
      offset: { x: 0, y: 2 },
      radius: 8,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    }];
    card.x = (_a = opts.x) != null ? _a : 0;
    card.y = (_b = opts.y) != null ? _b : 0;
    const header = figma.createFrame();
    header.name = "Header";
    header.layoutMode = "VERTICAL";
    header.primaryAxisSizingMode = "AUTO";
    header.counterAxisSizingMode = "AUTO";
    header.layoutAlign = "STRETCH";
    header.itemSpacing = 4;
    header.fills = [];
    const titleText = figma.createText();
    titleText.fontName = { family: "Inter", style: "Bold" };
    titleText.characters = opts.title;
    titleText.fontSize = 28;
    titleText.fills = [boundFill("Text/Primary", "#171717")];
    header.appendChild(titleText);
    if (opts.subtitle) {
      const sub = figma.createText();
      sub.fontName = { family: "Inter", style: "Regular" };
      sub.characters = opts.subtitle;
      sub.fontSize = 14;
      sub.fills = [boundFill("Text/Secondary", "#525252")];
      header.appendChild(sub);
    }
    card.appendChild(header);
    const grid = figma.createFrame();
    grid.name = "Grid";
    grid.layoutMode = "VERTICAL";
    grid.primaryAxisSizingMode = "AUTO";
    grid.counterAxisSizingMode = "AUTO";
    grid.layoutAlign = "STRETCH";
    grid.itemSpacing = 16;
    grid.fills = [];
    grid.appendChild(await buildHeaderRow(opts.colLabels));
    for (const rowLabel of opts.rowLabels) {
      grid.appendChild(await buildDataRow(rowLabel, opts.colLabels, opts.cell));
    }
    card.appendChild(grid);
    return card;
  }
  async function buildHeaderRow(colLabels) {
    const row = figma.createFrame();
    row.name = "Column Headers";
    row.layoutMode = "HORIZONTAL";
    row.primaryAxisSizingMode = "AUTO";
    row.counterAxisSizingMode = "AUTO";
    row.layoutAlign = "STRETCH";
    row.itemSpacing = GUTTER;
    row.fills = [];
    const spacer = figma.createFrame();
    spacer.name = "Spacer";
    spacer.resize(ROW_LABEL_W, 1);
    spacer.fills = [];
    row.appendChild(spacer);
    for (const col of colLabels) {
      const cell = figma.createFrame();
      cell.name = `Col: ${col}`;
      cell.layoutMode = "HORIZONTAL";
      cell.primaryAxisSizingMode = "AUTO";
      cell.counterAxisSizingMode = "AUTO";
      cell.primaryAxisAlignItems = "CENTER";
      cell.counterAxisAlignItems = "CENTER";
      cell.layoutGrow = 1;
      cell.fills = [];
      const t = figma.createText();
      t.fontName = { family: "Inter", style: "Medium" };
      t.characters = col;
      t.fontSize = 12;
      t.fills = [boundFill("Text/Tertiary", "#A3A3A3")];
      cell.appendChild(t);
      row.appendChild(cell);
    }
    return row;
  }
  async function buildDataRow(rowLabel, colLabels, cellFactory) {
    const row = figma.createFrame();
    row.name = `Row: ${rowLabel}`;
    row.layoutMode = "HORIZONTAL";
    row.primaryAxisSizingMode = "AUTO";
    row.counterAxisSizingMode = "AUTO";
    row.layoutAlign = "STRETCH";
    row.counterAxisAlignItems = "CENTER";
    row.itemSpacing = GUTTER;
    row.fills = [];
    const labelBox = figma.createFrame();
    labelBox.name = "Row Label";
    labelBox.resize(ROW_LABEL_W, 1);
    labelBox.layoutMode = "HORIZONTAL";
    labelBox.primaryAxisSizingMode = "FIXED";
    labelBox.counterAxisSizingMode = "AUTO";
    labelBox.primaryAxisAlignItems = "MIN";
    labelBox.counterAxisAlignItems = "CENTER";
    labelBox.fills = [];
    const lt = figma.createText();
    lt.fontName = { family: "Inter", style: "Medium" };
    lt.characters = rowLabel;
    lt.fontSize = 13;
    lt.fills = [boundFill("Text/Secondary", "#525252")];
    labelBox.appendChild(lt);
    row.appendChild(labelBox);
    for (const col of colLabels) {
      const cell = figma.createFrame();
      cell.name = `Cell: ${rowLabel}/${col}`;
      cell.layoutMode = "HORIZONTAL";
      cell.primaryAxisSizingMode = "AUTO";
      cell.counterAxisSizingMode = "AUTO";
      cell.primaryAxisAlignItems = "CENTER";
      cell.counterAxisAlignItems = "CENTER";
      cell.layoutGrow = 1;
      cell.fills = [];
      try {
        const node = cellFactory(rowLabel, col);
        if (node) cell.appendChild(node);
      } catch (e) {
        console.warn(`Showcase cell [${rowLabel}/${col}] failed:`, e);
      }
      row.appendChild(cell);
    }
    return row;
  }

  // src/generators/components/buttons.ts
  var HIERARCHIES = ["Primary", "Secondary", "Tertiary", "Ghost"];
  var SIZES = ["Large", "Medium", "Small"];
  var STATES = ["Default", "Hover", "Pressed", "Disabled"];
  var SIZE_MAP = {
    Large: { height: 48, padH: "Spacing/6", padV: "Spacing/3", padHFall: 24, padVFall: 12, gap: "Spacing/2", gapFall: 8, textStyle: "Button/Large", iconSize: 20 },
    Medium: { height: 40, padH: "Spacing/5", padV: "Spacing/2", padHFall: 20, padVFall: 10, gap: "Spacing/1", gapFall: 6, textStyle: "Button/Medium", iconSize: 18 },
    Small: { height: 32, padH: "Spacing/4", padV: "Spacing/1", padHFall: 16, padVFall: 6, gap: "Spacing/1", gapFall: 4, textStyle: "Button/Small", iconSize: 16 }
  };
  function getStyle(h, s) {
    if (s === "Disabled") {
      return {
        bg: h === "Ghost" || h === "Tertiary" ? null : "Surface/Card",
        text: "Text/Disabled",
        border: h === "Tertiary" ? "Border/Default" : null,
        bgHex: "#F5F5F5",
        textHex: "#D4D4D4",
        borderHex: "#E5E5E5"
      };
    }
    switch (h) {
      case "Primary":
        return {
          bg: s === "Default" ? "Brand/Primary" : s === "Hover" ? "Brand/Primary Hover" : "Brand/Primary Pressed",
          text: "Text/OnBrand",
          border: null,
          bgHex: "#2563EB",
          textHex: "#FFFFFF",
          borderHex: "#000000"
        };
      case "Secondary":
        return {
          bg: s === "Default" ? "Success/Surface" : s === "Hover" ? "Success/Surface" : "Success/Surface",
          text: "Brand/Primary",
          border: null,
          bgHex: "#DBEAFE",
          textHex: "#2563EB",
          borderHex: "#000000"
        };
      case "Tertiary":
        return {
          bg: s === "Default" ? null : s === "Hover" ? "Surface/Card" : "Surface/Card",
          text: "Text/Primary",
          border: "Border/Default",
          bgHex: "#FFFFFF",
          textHex: "#171717",
          borderHex: "#E5E5E5"
        };
      case "Ghost":
        return {
          bg: s === "Default" ? null : s === "Hover" ? "Surface/Card" : "Surface/Card",
          text: "Text/Primary",
          border: null,
          bgHex: "#FFFFFF",
          textHex: "#171717",
          borderHex: "#000000"
        };
    }
    return {
      bg: "Brand/Primary",
      text: "Text/OnBrand",
      border: null,
      bgHex: "#2563EB",
      textHex: "#FFFFFF",
      borderHex: "#000000"
    };
  }
  async function generateButtons(onProgress) {
    onProgress == null ? void 0 : onProgress("Loading fonts for buttons\u2026");
    await loadInterFont("Semi Bold");
    await loadInterFont("Medium");
    await loadInterFont("Regular");
    const page = await getOrCreatePage("\u269B\uFE0F Components");
    await figma.setCurrentPageAsync(page);
    onProgress == null ? void 0 : onProgress("Creating button variants\u2026");
    const variants = [];
    let gx = 0;
    let gy = 0;
    const GRID_STEP_X = 220;
    const GRID_STEP_Y = 80;
    for (const h of HIERARCHIES) {
      for (const s of SIZES) {
        for (const st of STATES) {
          const comp = await createButton(h, s, st);
          comp.x = gx;
          comp.y = gy;
          variants.push(comp);
          gx += GRID_STEP_X;
        }
        gx = 0;
        gy += GRID_STEP_Y;
      }
    }
    onProgress == null ? void 0 : onProgress("Combining as ComponentSet\u2026");
    const set = figma.combineAsVariants(variants, page);
    set.name = "Button";
    set.x = 0;
    set.y = 0;
    onProgress == null ? void 0 : onProgress("Building showcase board\u2026");
    const showcase = await buildShowcase({
      title: "Buttons",
      subtitle: "Variants: 4 hierarchies \xD7 3 sizes \xD7 4 states. Uses Brand/*, Surface/*, Text/* semantic tokens with auto Light/Dark switching.",
      rowLabels: [...HIERARCHIES],
      colLabels: [...SIZES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        setVariantProps(inst, {
          Hierarchy: row,
          Size: col,
          State: "Default"
        });
        try {
          inst.setProperties({ "Show Lead Icon": "true" });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + 120,
      y: 0
    });
    page.appendChild(showcase);
    onProgress == null ? void 0 : onProgress("\u2705 Buttons done!");
  }
  function setVariantProps(inst, props) {
    try {
      inst.setProperties(props);
    } catch (e) {
      console.warn("Failed to set variant props", props, e);
    }
  }
  async function createButton(h, s, st) {
    const sz = SIZE_MAP[s];
    const style = getStyle(h, st);
    const comp = figma.createComponent();
    comp.name = `Hierarchy=${h}, Size=${s}, State=${st}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "AUTO";
    comp.counterAxisSizingMode = "AUTO";
    comp.primaryAxisAlignItems = "CENTER";
    comp.counterAxisAlignItems = "CENTER";
    bindPaddingEach(
      comp,
      { top: sz.padV, right: sz.padH, bottom: sz.padV, left: sz.padH },
      { top: sz.padVFall, right: sz.padHFall, bottom: sz.padVFall, left: sz.padHFall }
    );
    bindGap(comp, sz.gap, sz.gapFall);
    bindRadius(comp, "Radius/Button", 12);
    if (style.bg) {
      comp.fills = [boundFill(style.bg, style.bgHex)];
    } else {
      comp.fills = [];
    }
    if (style.border) {
      comp.strokes = [boundFill(style.border, style.borderHex)];
      comp.strokeWeight = 1;
      comp.strokeAlign = "INSIDE";
    }
    const leadIcon = buildIcon("Lead Icon", sz.iconSize, style.text, style.textHex);
    comp.appendChild(leadIcon);
    const label = figma.createText();
    label.name = "Label";
    label.fontName = { family: "Inter", style: "Semi Bold" };
    label.characters = "Button";
    label.fills = [boundFill(style.text, style.textHex)];
    label.fontSize = s === "Large" ? 16 : s === "Medium" ? 14 : 12;
    const styleApplied = await applyTextStyle(label, sz.textStyle);
    if (!styleApplied) {
    }
    comp.appendChild(label);
    const trailIcon = buildIcon("Trail Icon", sz.iconSize, style.text, style.textHex);
    comp.appendChild(trailIcon);
    leadIcon.visible = false;
    trailIcon.visible = true;
    try {
      comp.addComponentProperty("Show Lead Icon", "BOOLEAN", false);
      comp.addComponentProperty("Show Trail Icon", "BOOLEAN", true);
    } catch (e) {
    }
    const propNames = Object.keys(comp.componentPropertyDefinitions);
    const leadProp = propNames.find((n) => n.startsWith("Show Lead Icon"));
    const trailProp = propNames.find((n) => n.startsWith("Show Trail Icon"));
    if (leadProp) leadIcon.componentPropertyReferences = { visible: leadProp };
    if (trailProp) trailIcon.componentPropertyReferences = { visible: trailProp };
    return comp;
  }
  function buildIcon(name, size, colorSem, fallback) {
    const frame = figma.createFrame();
    frame.name = name;
    frame.resize(size, size);
    frame.fills = [];
    frame.clipsContent = false;
    const circle = figma.createEllipse();
    circle.resize(size * 0.7, size * 0.7);
    circle.x = size * 0.15;
    circle.y = size * 0.15;
    circle.fills = [boundFill(colorSem, fallback)];
    frame.appendChild(circle);
    return frame;
  }

  // src/generators/components/inputs.ts
  var COL_X_START = 0;
  var SHOWCASE_GAP = 120;
  async function generateInputs(onProgress) {
    onProgress == null ? void 0 : onProgress("Loading fonts for inputs\u2026");
    await loadInterFont("Regular");
    await loadInterFont("Medium");
    await loadInterFont("Semi Bold");
    const page = await getOrCreatePage("\u269B\uFE0F Components");
    await figma.setCurrentPageAsync(page);
    let yCursor = 1200;
    onProgress == null ? void 0 : onProgress("Creating Text Input\u2026");
    yCursor = await createTextInputSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Checkbox\u2026");
    yCursor = await createCheckboxSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Radio\u2026");
    yCursor = await createRadioSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Switch\u2026");
    yCursor = await createSwitchSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Search Bar\u2026");
    yCursor = await createSearchBarSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("\u2705 Inputs & Forms done!");
  }
  var INPUT_STATES = ["Default", "Focused", "Filled", "Error", "Disabled"];
  var INPUT_SIZES = ["Large", "Medium"];
  async function createTextInputSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    const STEP_X = 380, STEP_Y = 110;
    for (const size of INPUT_SIZES) {
      for (const state of INPUT_STATES) {
        const comp = await createTextInput(size, state);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += STEP_X;
      }
      gx = 0;
      gy += STEP_Y;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Text Input";
    set.x = COL_X_START;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Text Input",
      subtitle: "With label + helper text. Default / Focused / Filled / Error / Disabled states using Border/*, Text/*, Surface/* tokens.",
      rowLabels: [...INPUT_STATES],
      colLabels: [...INPUT_SIZES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Size: col, State: row });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createTextInput(size, state) {
    const isLarge = size === "Large";
    const height = isLarge ? 48 : 40;
    const comp = figma.createComponent();
    comp.name = `Size=${size}, State=${state}`;
    comp.layoutMode = "VERTICAL";
    comp.primaryAxisSizingMode = "AUTO";
    comp.counterAxisSizingMode = "FIXED";
    comp.resize(320, 10);
    bindGap(comp, "Spacing/1", 6);
    comp.fills = [];
    const label = figma.createText();
    label.name = "Label";
    label.fontName = { family: "Inter", style: "Medium" };
    label.characters = "Label";
    label.fills = [boundFill(state === "Disabled" ? "Text/Disabled" : "Text/Secondary", "#525252")];
    await applyTextStyle(label, "Label/Large");
    label.layoutAlign = "STRETCH";
    comp.appendChild(label);
    const field = figma.createFrame();
    field.name = "Input Field";
    field.layoutMode = "HORIZONTAL";
    field.primaryAxisSizingMode = "FIXED";
    field.counterAxisSizingMode = "FIXED";
    field.layoutAlign = "STRETCH";
    field.resize(320, height);
    field.primaryAxisAlignItems = "SPACE_BETWEEN";
    field.counterAxisAlignItems = "CENTER";
    bindPaddingEach(
      field,
      { top: "Spacing/3", right: "Spacing/4", bottom: "Spacing/3", left: "Spacing/4" },
      { top: 12, right: 16, bottom: 12, left: 16 }
    );
    bindGap(field, "Spacing/2", 8);
    bindRadius(field, "Radius/Input", 8);
    switch (state) {
      case "Default":
        field.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
        field.strokes = [boundFill("Border/Default", "#D4D4D4")];
        field.strokeWeight = 1;
        break;
      case "Focused":
        field.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
        field.strokes = [boundFill("Border/Focused", "#3B82F6")];
        field.strokeWeight = 2;
        break;
      case "Filled":
        field.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
        field.strokes = [boundFill("Border/Default", "#D4D4D4")];
        field.strokeWeight = 1;
        break;
      case "Error":
        field.fills = [boundFill("Error/Surface", "#FEF2F2")];
        field.strokes = [boundFill("Error/Default", "#DC2626")];
        field.strokeWeight = 2;
        break;
      case "Disabled":
        field.fills = [boundFill("Surface/Card", "#F5F5F5")];
        field.strokes = [boundFill("Border/Default", "#E5E5E5")];
        field.strokeWeight = 1;
        break;
    }
    field.strokeAlign = "INSIDE";
    const val = figma.createText();
    val.name = "Value";
    val.fontName = { family: "Inter", style: "Regular" };
    val.layoutGrow = 1;
    await applyTextStyle(val, isLarge ? "Body/Medium" : "Body/Small");
    if (state === "Default" || state === "Focused") {
      val.characters = "Placeholder";
      val.fills = [boundFill("Text/Tertiary", "#A3A3A3")];
    } else if (state === "Filled") {
      val.characters = "Input text";
      val.fills = [boundFill("Text/Primary", "#171717")];
    } else if (state === "Error") {
      val.characters = "Input text";
      val.fills = [boundFill("Error/Text", "#B91C1C")];
    } else {
      val.characters = "Disabled";
      val.fills = [boundFill("Text/Disabled", "#D4D4D4")];
    }
    field.appendChild(val);
    comp.appendChild(field);
    const helper = figma.createText();
    helper.name = "Helper Text";
    helper.fontName = { family: "Inter", style: "Regular" };
    helper.characters = state === "Error" ? "Error message here" : "Helper text";
    await applyTextStyle(helper, "Caption/Default");
    helper.fills = [boundFill(state === "Error" ? "Error/Text" : "Text/Tertiary", "#737373")];
    helper.layoutAlign = "STRETCH";
    comp.appendChild(helper);
    try {
      comp.addComponentProperty("Show Label", "BOOLEAN", true);
      comp.addComponentProperty("Show Helper", "BOOLEAN", true);
    } catch (e) {
    }
    const props = Object.keys(comp.componentPropertyDefinitions);
    const labelProp = props.find((n) => n.startsWith("Show Label"));
    const helperProp = props.find((n) => n.startsWith("Show Helper"));
    if (labelProp) label.componentPropertyReferences = { visible: labelProp };
    if (helperProp) helper.componentPropertyReferences = { visible: helperProp };
    return comp;
  }
  var CHECK_STATES = ["Unchecked", "Checked", "Indeterminate"];
  var STATUSES = ["Default", "Disabled"];
  async function createCheckboxSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    const STEP_X = 200, STEP_Y = 60;
    for (const check of CHECK_STATES) {
      for (const status of STATUSES) {
        const comp = await createCheckbox(check, status);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += STEP_X;
      }
      gx = 0;
      gy += STEP_Y;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Checkbox";
    set.x = COL_X_START;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Checkbox",
      subtitle: "Three check states \xD7 two statuses. Uses Brand/Primary for checked state.",
      rowLabels: [...CHECK_STATES],
      colLabels: [...STATUSES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ State: row, Status: col });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createCheckbox(check, status) {
    const comp = figma.createComponent();
    comp.name = `State=${check}, Status=${status}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "AUTO";
    comp.counterAxisSizingMode = "AUTO";
    comp.counterAxisAlignItems = "CENTER";
    bindGap(comp, "Spacing/2", 8);
    comp.fills = [];
    const isDisabled = status === "Disabled";
    const isChecked = check === "Checked" || check === "Indeterminate";
    const box = figma.createFrame();
    box.name = "Box";
    box.resize(20, 20);
    bindRadius(box, "Radius/XSmall", 4);
    if (isChecked) {
      box.fills = [boundFill(isDisabled ? "Text/Disabled" : "Brand/Primary", isDisabled ? "#D4D4D4" : "#2563EB")];
      box.strokes = [];
      const mark = figma.createRectangle();
      mark.name = "Mark";
      if (check === "Checked") {
        mark.resize(10, 6);
        mark.x = 5;
        mark.y = 7;
      } else {
        mark.resize(10, 2);
        mark.x = 5;
        mark.y = 9;
      }
      mark.fills = [boundFill("Text/OnBrand", "#FFFFFF")];
      mark.cornerRadius = 1;
      box.appendChild(mark);
    } else {
      box.fills = [boundFill(isDisabled ? "Surface/Card" : "Surface/Elevated", isDisabled ? "#F5F5F5" : "#FFFFFF")];
      box.strokes = [boundFill(isDisabled ? "Border/Default" : "Border/Strong", isDisabled ? "#E5E5E5" : "#A3A3A3")];
      box.strokeWeight = 1.5;
      box.strokeAlign = "INSIDE";
    }
    comp.appendChild(box);
    const label = figma.createText();
    label.name = "Label";
    label.fontName = { family: "Inter", style: "Regular" };
    label.characters = "Checkbox label";
    await applyTextStyle(label, "Body/Small");
    label.fills = [boundFill(isDisabled ? "Text/Disabled" : "Text/Primary", isDisabled ? "#A3A3A3" : "#171717")];
    comp.appendChild(label);
    return comp;
  }
  var RADIO_STATES = ["Unselected", "Selected"];
  async function createRadioSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const r of RADIO_STATES) {
      for (const s of STATUSES) {
        const comp = await createRadio(r, s);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 200;
      }
      gx = 0;
      gy += 60;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Radio";
    set.x = COL_X_START;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Radio",
      subtitle: "Single-select choice. Selected state uses Brand/Primary ring.",
      rowLabels: [...RADIO_STATES],
      colLabels: [...STATUSES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ State: row, Status: col });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createRadio(state, status) {
    const comp = figma.createComponent();
    comp.name = `State=${state}, Status=${status}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "AUTO";
    comp.counterAxisSizingMode = "AUTO";
    comp.counterAxisAlignItems = "CENTER";
    bindGap(comp, "Spacing/2", 8);
    comp.fills = [];
    const isDisabled = status === "Disabled";
    const isSelected = state === "Selected";
    const outer = figma.createEllipse();
    outer.name = "Ring";
    outer.resize(20, 20);
    outer.fills = [boundFill(isDisabled ? "Surface/Card" : "Surface/Elevated", isDisabled ? "#F5F5F5" : "#FFFFFF")];
    outer.strokes = [boundFill(
      isSelected ? isDisabled ? "Text/Disabled" : "Brand/Primary" : isDisabled ? "Border/Default" : "Border/Strong",
      isSelected ? isDisabled ? "#D4D4D4" : "#2563EB" : isDisabled ? "#E5E5E5" : "#A3A3A3"
    )];
    outer.strokeWeight = isSelected ? 6 : 1.5;
    outer.strokeAlign = "INSIDE";
    comp.appendChild(outer);
    const label = figma.createText();
    label.name = "Label";
    label.fontName = { family: "Inter", style: "Regular" };
    label.characters = "Radio label";
    await applyTextStyle(label, "Body/Small");
    label.fills = [boundFill(isDisabled ? "Text/Disabled" : "Text/Primary", isDisabled ? "#A3A3A3" : "#171717")];
    comp.appendChild(label);
    return comp;
  }
  var SWITCH_STATES = ["Off", "On"];
  async function createSwitchSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const ss of SWITCH_STATES) {
      for (const st of STATUSES) {
        const comp = createSwitch(ss, st);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 120;
      }
      gx = 0;
      gy += 60;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Switch";
    set.x = COL_X_START;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Switch",
      subtitle: "Binary toggle. On state uses Brand/Primary track with white thumb.",
      rowLabels: [...SWITCH_STATES],
      colLabels: [...STATUSES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ State: row, Status: col });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  function createSwitch(state, status) {
    const comp = figma.createComponent();
    comp.name = `State=${state}, Status=${status}`;
    comp.resize(52, 32);
    comp.fills = [];
    const isOn = state === "On";
    const isDisabled = status === "Disabled";
    const track = figma.createRectangle();
    track.name = "Track";
    track.resize(52, 32);
    track.cornerRadius = 16;
    track.fills = [boundFill(
      isOn ? isDisabled ? "Text/Disabled" : "Brand/Primary" : isDisabled ? "Border/Default" : "Border/Strong",
      isOn ? isDisabled ? "#D4D4D4" : "#2563EB" : isDisabled ? "#E5E5E5" : "#A3A3A3"
    )];
    comp.appendChild(track);
    const thumb = figma.createEllipse();
    thumb.name = "Thumb";
    thumb.resize(24, 24);
    thumb.y = 4;
    thumb.x = isOn ? 24 : 4;
    thumb.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    thumb.effects = [{
      type: "DROP_SHADOW",
      color: { r: 0, g: 0, b: 0, a: 0.15 },
      offset: { x: 0, y: 1 },
      radius: 3,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    }];
    comp.appendChild(thumb);
    return comp;
  }
  var SEARCH_STATES = ["Default", "Focused", "Filled"];
  async function createSearchBarSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const size of INPUT_SIZES) {
      for (const state of SEARCH_STATES) {
        const comp = await createSearchBar(size, state);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 380;
      }
      gx = 0;
      gy += 80;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Search Bar";
    set.x = COL_X_START;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Search Bar",
      subtitle: "Pill-shaped search field with icon. Uses Surface/Card background by default, Surface/Elevated when focused.",
      rowLabels: [...SEARCH_STATES],
      colLabels: [...INPUT_SIZES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Size: col, State: row });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createSearchBar(size, state) {
    const isLarge = size === "Large";
    const height = isLarge ? 48 : 40;
    const comp = figma.createComponent();
    comp.name = `Size=${size}, State=${state}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "FIXED";
    comp.counterAxisSizingMode = "FIXED";
    comp.resize(343, height);
    comp.counterAxisAlignItems = "CENTER";
    bindPaddingEach(
      comp,
      { top: "Spacing/3", right: "Spacing/4", bottom: "Spacing/3", left: "Spacing/4" },
      { top: 12, right: 16, bottom: 12, left: 16 }
    );
    bindGap(comp, "Spacing/2", 8);
    bindRadius(comp, "Radius/Full", 9999);
    comp.fills = [boundFill(state === "Focused" ? "Surface/Elevated" : "Surface/Card", state === "Focused" ? "#FFFFFF" : "#F5F5F5")];
    if (state === "Focused") {
      comp.strokes = [boundFill("Border/Focused", "#3B82F6")];
      comp.strokeWeight = 2;
      comp.strokeAlign = "INSIDE";
    }
    const iconFrame = figma.createFrame();
    iconFrame.name = "Search Icon";
    iconFrame.resize(20, 20);
    iconFrame.fills = [];
    const circle = figma.createEllipse();
    circle.resize(12, 12);
    circle.x = 2;
    circle.y = 2;
    circle.fills = [];
    circle.strokes = [boundFill("Icon/Secondary", "#737373")];
    circle.strokeWeight = 2;
    iconFrame.appendChild(circle);
    comp.appendChild(iconFrame);
    const text = figma.createText();
    text.name = "Text";
    text.fontName = { family: "Inter", style: "Regular" };
    text.layoutGrow = 1;
    await applyTextStyle(text, isLarge ? "Body/Medium" : "Body/Small");
    if (state === "Filled") {
      text.characters = "Search query";
      text.fills = [boundFill("Text/Primary", "#171717")];
    } else {
      text.characters = "Search\u2026";
      text.fills = [boundFill("Text/Tertiary", "#A3A3A3")];
    }
    comp.appendChild(text);
    return comp;
  }

  // src/generators/components/navigation.ts
  var SHOWCASE_GAP2 = 120;
  async function generateNavigation(onProgress) {
    onProgress == null ? void 0 : onProgress("Loading fonts for navigation\u2026");
    await loadInterFont("Regular");
    await loadInterFont("Medium");
    await loadInterFont("Semi Bold");
    await loadInterFont("Bold");
    const page = await getOrCreatePage("\u269B\uFE0F Components");
    await figma.setCurrentPageAsync(page);
    let yCursor = 3600;
    onProgress == null ? void 0 : onProgress("Creating Tab Bar\u2026");
    yCursor = await createTabBarSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Navigation Bar\u2026");
    yCursor = await createNavBarSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Stepper\u2026");
    yCursor = await createStepperSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("\u2705 Navigation done!");
  }
  var TAB_ITEM_COUNTS = [3, 4, 5];
  async function createTabBarSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const count of TAB_ITEM_COUNTS) {
      for (let active = 0; active < count; active++) {
        const comp = await createTabBar(count, active);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 420;
      }
      gx = 0;
      gy += 100;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Tab Bar";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Tab Bar",
      subtitle: "Bottom navigation. Active tab uses Brand/Primary, inactive tabs use Icon/Secondary + Text/Tertiary.",
      rowLabels: ["3 Items", "4 Items", "5 Items"],
      colLabels: ["Home", "Search", "Middle", "Profile", "Settings"],
      cell: (row, col) => {
        const count = row === "3 Items" ? 3 : row === "4 Items" ? 4 : 5;
        const labelOrder = ["Home", "Search", "Middle", "Profile", "Settings"];
        const activeIdx = labelOrder.indexOf(col);
        if (activeIdx < 0 || activeIdx >= count) return null;
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Items: String(count), Active: String(activeIdx + 1) });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP2,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createTabBar(itemCount, activeIndex) {
    const comp = figma.createComponent();
    comp.name = `Items=${itemCount}, Active=${activeIndex + 1}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "FIXED";
    comp.counterAxisSizingMode = "AUTO";
    comp.resize(375, 10);
    bindPaddingEach(
      comp,
      { top: "Spacing/2", right: "Spacing/0", bottom: "Spacing/2", left: "Spacing/0" },
      { top: 8, right: 0, bottom: 8, left: 0 }
    );
    comp.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    comp.effects = [{
      type: "DROP_SHADOW",
      color: { r: 0, g: 0, b: 0, a: 0.08 },
      offset: { x: 0, y: -1 },
      radius: 8,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    }];
    const labels = ["Home", "Search", "Activity", "Profile", "Settings"];
    for (let i = 0; i < itemCount; i++) {
      const isActive = i === activeIndex;
      const tab = figma.createFrame();
      tab.name = labels[i];
      tab.layoutMode = "VERTICAL";
      tab.primaryAxisSizingMode = "AUTO";
      tab.counterAxisSizingMode = "AUTO";
      tab.layoutGrow = 1;
      tab.counterAxisAlignItems = "CENTER";
      bindGap(tab, "Spacing/1", 4);
      bindPaddingEach(
        tab,
        { top: "Spacing/1", right: "Spacing/0", bottom: "Spacing/1", left: "Spacing/0" },
        { top: 4, right: 0, bottom: 4, left: 0 }
      );
      tab.fills = [];
      const icon = figma.createEllipse();
      icon.name = "Icon";
      icon.resize(24, 24);
      icon.fills = [boundFill(isActive ? "Brand/Primary" : "Icon/Secondary", isActive ? "#2563EB" : "#737373")];
      tab.appendChild(icon);
      const label = figma.createText();
      label.name = "Label";
      label.fontName = { family: "Inter", style: isActive ? "Medium" : "Regular" };
      label.characters = labels[i];
      label.fontSize = 10;
      await applyTextStyle(label, "Label/Medium");
      label.fills = [boundFill(isActive ? "Brand/Primary" : "Text/Tertiary", isActive ? "#2563EB" : "#A3A3A3")];
      tab.appendChild(label);
      comp.appendChild(tab);
    }
    return comp;
  }
  var NAVBAR_TYPES = ["Default", "Search", "LargeTitle"];
  async function createNavBarSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const type of NAVBAR_TYPES) {
      for (const hasBack of [true, false]) {
        const comp = await createNavBar(type, hasBack);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 420;
      }
      gx = 0;
      gy += 140;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Navigation Bar";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Navigation Bar",
      subtitle: "Top bar with title, optional back button, and optional search. Uses Surface/Elevated background.",
      rowLabels: [...NAVBAR_TYPES],
      colLabels: ["With Back", "No Back"],
      cell: (row, col) => {
        const hasBack = col === "With Back";
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Type: row, Back: String(hasBack) });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP2,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createNavBar(type, hasBack) {
    const comp = figma.createComponent();
    comp.name = `Type=${type}, Back=${hasBack}`;
    comp.layoutMode = "VERTICAL";
    comp.primaryAxisSizingMode = "AUTO";
    comp.counterAxisSizingMode = "FIXED";
    comp.resize(375, 10);
    comp.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    const spacer = figma.createFrame();
    spacer.name = "Status Bar";
    spacer.resize(375, 44);
    spacer.layoutAlign = "STRETCH";
    spacer.fills = [];
    comp.appendChild(spacer);
    const row = figma.createFrame();
    row.name = "Content";
    row.layoutMode = "HORIZONTAL";
    row.primaryAxisSizingMode = "FIXED";
    row.counterAxisSizingMode = "AUTO";
    row.layoutAlign = "STRETCH";
    bindPaddingEach(
      row,
      { top: "Spacing/2", right: "Spacing/4", bottom: "Spacing/3", left: "Spacing/4" },
      { top: 8, right: 16, bottom: 12, left: 16 }
    );
    row.primaryAxisAlignItems = "SPACE_BETWEEN";
    row.counterAxisAlignItems = "CENTER";
    bindGap(row, "Spacing/3", 12);
    row.fills = [];
    const backFrame = figma.createFrame();
    backFrame.name = hasBack ? "Back" : "Spacer";
    backFrame.resize(24, 24);
    backFrame.fills = [];
    if (hasBack) {
      const arrow = figma.createRectangle();
      arrow.resize(12, 2);
      arrow.x = 4;
      arrow.y = 11;
      arrow.fills = [boundFill("Icon/Primary", "#171717")];
      arrow.cornerRadius = 1;
      backFrame.appendChild(arrow);
    }
    row.appendChild(backFrame);
    if (type === "Search") {
      const sf = figma.createFrame();
      sf.name = "Search Field";
      sf.layoutMode = "HORIZONTAL";
      sf.layoutGrow = 1;
      sf.counterAxisSizingMode = "AUTO";
      bindPaddingEach(
        sf,
        { top: "Spacing/2", right: "Spacing/3", bottom: "Spacing/2", left: "Spacing/3" },
        { top: 10, right: 12, bottom: 10, left: 12 }
      );
      bindRadius(sf, "Radius/Full", 20);
      bindGap(sf, "Spacing/2", 8);
      sf.counterAxisAlignItems = "CENTER";
      sf.fills = [boundFill("Surface/Card", "#F5F5F5")];
      const sText = figma.createText();
      sText.fontName = { family: "Inter", style: "Regular" };
      sText.characters = "Search\u2026";
      await applyTextStyle(sText, "Body/Small");
      sText.fills = [boundFill("Text/Tertiary", "#A3A3A3")];
      sf.appendChild(sText);
      row.appendChild(sf);
    } else {
      const title = figma.createText();
      title.name = "Title";
      title.fontName = { family: "Inter", style: type === "LargeTitle" ? "Bold" : "Semi Bold" };
      title.characters = "Page Title";
      await applyTextStyle(title, type === "LargeTitle" ? "Heading/H2" : "Heading/H6");
      title.fills = [boundFill("Text/Primary", "#171717")];
      title.layoutGrow = 1;
      title.textAlignHorizontal = type === "LargeTitle" ? "LEFT" : "CENTER";
      row.appendChild(title);
    }
    const action = figma.createEllipse();
    action.name = "Action";
    action.resize(24, 24);
    action.fills = [boundFill("Icon/Secondary", "#525252")];
    row.appendChild(action);
    comp.appendChild(row);
    return comp;
  }
  var STEPPER_TOTALS = [3, 4, 5];
  async function createStepperSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const total of STEPPER_TOTALS) {
      for (let cur = 1; cur <= total; cur++) {
        const comp = await createStepper(total, cur);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 360;
      }
      gx = 0;
      gy += 80;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Stepper";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Stepper",
      subtitle: "Multi-step progress indicator. Completed steps filled with Brand/Primary, active step outlined, upcoming steps gray.",
      rowLabels: ["3 Steps", "4 Steps", "5 Steps"],
      colLabels: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
      cell: (row, col) => {
        const total = row === "3 Steps" ? 3 : row === "4 Steps" ? 4 : 5;
        const step = parseInt(col.replace("Step ", ""), 10);
        if (step > total) return null;
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Steps: String(total), Current: String(step) });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP2,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createStepper(total, current) {
    const comp = figma.createComponent();
    comp.name = `Steps=${total}, Current=${current}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "FIXED";
    comp.counterAxisSizingMode = "AUTO";
    comp.resize(320, 10);
    comp.counterAxisAlignItems = "CENTER";
    comp.itemSpacing = 0;
    comp.fills = [];
    for (let i = 1; i <= total; i++) {
      const done = i < current;
      const active = i === current;
      const sf = figma.createFrame();
      sf.name = `Step ${i}`;
      sf.resize(32, 32);
      sf.fills = [];
      const circle = figma.createEllipse();
      circle.resize(32, 32);
      circle.fills = [boundFill(
        done ? "Brand/Primary" : active ? "Surface/Elevated" : "Surface/Card",
        done ? "#2563EB" : active ? "#FFFFFF" : "#E5E5E5"
      )];
      if (active) {
        circle.strokes = [boundFill("Brand/Primary", "#2563EB")];
        circle.strokeWeight = 2;
        circle.strokeAlign = "INSIDE";
      }
      sf.appendChild(circle);
      const num = figma.createText();
      num.fontName = { family: "Inter", style: "Semi Bold" };
      num.characters = done ? "\u2713" : `${i}`;
      await applyTextStyle(num, "Label/Large");
      num.fills = [boundFill(
        done ? "Text/OnBrand" : active ? "Brand/Primary" : "Text/Tertiary",
        done ? "#FFFFFF" : active ? "#2563EB" : "#A3A3A3"
      )];
      num.x = i >= 10 ? 7 : 11;
      num.y = 8;
      sf.appendChild(num);
      comp.appendChild(sf);
      if (i < total) {
        const line = figma.createRectangle();
        line.name = "Connector";
        line.resize(30, 2);
        line.fills = [boundFill(done ? "Brand/Primary" : "Border/Default", done ? "#2563EB" : "#E5E5E5")];
        line.cornerRadius = 1;
        comp.appendChild(line);
      }
    }
    return comp;
  }

  // src/generators/components/feedback.ts
  var SHOWCASE_GAP3 = 120;
  async function generateFeedback(onProgress) {
    onProgress == null ? void 0 : onProgress("Loading fonts for feedback\u2026");
    await loadInterFont("Regular");
    await loadInterFont("Medium");
    await loadInterFont("Semi Bold");
    const page = await getOrCreatePage("\u269B\uFE0F Components");
    await figma.setCurrentPageAsync(page);
    let yCursor = 5600;
    onProgress == null ? void 0 : onProgress("Creating Toast\u2026");
    yCursor = await createToastSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Modal\u2026");
    yCursor = await createModalSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Progress Bar\u2026");
    yCursor = await createProgressBarSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("Creating Loader\u2026");
    yCursor = await createLoaderSection(page, yCursor);
    onProgress == null ? void 0 : onProgress("\u2705 Feedback done!");
  }
  var TOAST_TYPES = ["Success", "Error", "Warning", "Info"];
  var TOAST_TOKENS = {
    Success: { bg: "Success/Surface", bgHex: "#F0FDF4", icon: "Success/Default", iconHex: "#16A34A", text: "Success/Text", textHex: "#15803D" },
    Error: { bg: "Error/Surface", bgHex: "#FEF2F2", icon: "Error/Default", iconHex: "#DC2626", text: "Error/Text", textHex: "#B91C1C" },
    Warning: { bg: "Warning/Surface", bgHex: "#FFF7ED", icon: "Warning/Default", iconHex: "#F97316", text: "Warning/Text", textHex: "#C2410C" },
    Info: { bg: "Brand/Primary", bgHex: "#EFF6FF", icon: "Brand/Primary", iconHex: "#2563EB", text: "Brand/Primary", textHex: "#1D4ED8" }
  };
  async function createToastSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const type of TOAST_TYPES) {
      for (const hasAction of [true, false]) {
        const comp = await createToast(type, hasAction);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += 400;
      }
      gx = 0;
      gy += 80;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Toast";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Toast",
      subtitle: "Inline status messages. Uses Success / Error / Warning semantic color families with light surface background.",
      rowLabels: [...TOAST_TYPES],
      colLabels: ["With Dismiss", "No Dismiss"],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        const hasAction = col === "With Dismiss";
        try {
          inst.setProperties({ Type: row, Action: String(hasAction) });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP3,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createToast(type, hasAction) {
    const tk = TOAST_TOKENS[type];
    const comp = figma.createComponent();
    comp.name = `Type=${type}, Action=${hasAction}`;
    comp.layoutMode = "HORIZONTAL";
    comp.primaryAxisSizingMode = "FIXED";
    comp.counterAxisSizingMode = "AUTO";
    comp.resize(343, 10);
    comp.counterAxisAlignItems = "CENTER";
    bindPaddingEach(
      comp,
      { top: "Spacing/3", right: "Spacing/4", bottom: "Spacing/3", left: "Spacing/4" },
      { top: 12, right: 16, bottom: 12, left: 16 }
    );
    bindGap(comp, "Spacing/3", 12);
    bindRadius(comp, "Radius/Medium", 12);
    comp.fills = [boundFill(tk.bg, tk.bgHex)];
    comp.strokes = [boundFill(tk.icon, tk.iconHex)];
    comp.strokeWeight = 1;
    comp.strokeAlign = "INSIDE";
    comp.effects = [{
      type: "DROP_SHADOW",
      color: { r: 0, g: 0, b: 0, a: 0.08 },
      offset: { x: 0, y: 4 },
      radius: 12,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    }];
    const icon = figma.createEllipse();
    icon.name = "Icon";
    icon.resize(20, 20);
    icon.fills = [boundFill(tk.icon, tk.iconHex)];
    comp.appendChild(icon);
    const msg = figma.createText();
    msg.name = "Message";
    msg.fontName = { family: "Inter", style: "Medium" };
    msg.characters = `${type} message here`;
    await applyTextStyle(msg, "Body/Small");
    msg.fills = [boundFill(tk.text, tk.textHex)];
    msg.layoutGrow = 1;
    comp.appendChild(msg);
    if (hasAction) {
      const dismiss = figma.createFrame();
      dismiss.name = "Dismiss";
      dismiss.resize(20, 20);
      dismiss.fills = [];
      const x1 = figma.createRectangle();
      x1.resize(14, 2);
      x1.x = 3;
      x1.y = 9;
      x1.rotation = 45;
      x1.fills = [boundFill(tk.icon, tk.iconHex)];
      x1.cornerRadius = 1;
      dismiss.appendChild(x1);
      comp.appendChild(dismiss);
    }
    return comp;
  }
  var MODAL_TYPES = ["Alert", "Confirmation", "Custom"];
  async function createModalSection(page, yStart) {
    const variants = [];
    let gx = 0;
    for (const type of MODAL_TYPES) {
      const comp = await createModal(type);
      comp.x = gx;
      comp.y = 0;
      variants.push(comp);
      gx += 400;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Modal";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Modal",
      subtitle: "Centered dialog with title, body, and actions. Uses Surface/Elevated card + Brand/Primary for primary action.",
      rowLabels: ["Dialog"],
      colLabels: [...MODAL_TYPES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Type: col });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP3,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  async function createModal(type) {
    const comp = figma.createComponent();
    comp.name = `Type=${type}`;
    comp.layoutMode = "VERTICAL";
    comp.primaryAxisSizingMode = "AUTO";
    comp.counterAxisSizingMode = "FIXED";
    comp.resize(320, 10);
    bindPaddingAll(comp, "Spacing/6", 24);
    bindGap(comp, "Spacing/4", 16);
    bindRadius(comp, "Radius/Modal", 24);
    comp.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    comp.effects = [{
      type: "DROP_SHADOW",
      color: { r: 0, g: 0, b: 0, a: 0.16 },
      offset: { x: 0, y: 8 },
      radius: 24,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    }];
    if (type === "Alert") {
      const iconBg = figma.createEllipse();
      iconBg.name = "Icon Background";
      iconBg.resize(48, 48);
      iconBg.fills = [boundFill("Warning/Surface", "#FFEDD5")];
      comp.appendChild(iconBg);
    }
    const title = figma.createText();
    title.name = "Title";
    title.fontName = { family: "Inter", style: "Semi Bold" };
    title.characters = type === "Alert" ? "Alert Title" : type === "Confirmation" ? "Are you sure?" : "Modal Title";
    await applyTextStyle(title, "Heading/H5");
    title.fills = [boundFill("Text/Primary", "#171717")];
    title.layoutAlign = "STRETCH";
    title.textAlignHorizontal = type === "Alert" ? "CENTER" : "LEFT";
    comp.appendChild(title);
    const body = figma.createText();
    body.name = "Body";
    body.fontName = { family: "Inter", style: "Regular" };
    body.characters = "This is a description text for the modal dialog. It provides context.";
    await applyTextStyle(body, "Body/Small");
    body.fills = [boundFill("Text/Secondary", "#525252")];
    body.layoutAlign = "STRETCH";
    body.textAlignHorizontal = type === "Alert" ? "CENTER" : "LEFT";
    comp.appendChild(body);
    const actions = figma.createFrame();
    actions.name = "Actions";
    actions.layoutMode = type === "Confirmation" ? "HORIZONTAL" : "VERTICAL";
    actions.primaryAxisSizingMode = "AUTO";
    actions.counterAxisSizingMode = "AUTO";
    actions.layoutAlign = "STRETCH";
    bindGap(actions, "Spacing/3", 12);
    actions.fills = [];
    const primary = figma.createFrame();
    primary.name = "Primary Action";
    primary.layoutMode = "HORIZONTAL";
    primary.primaryAxisSizingMode = type === "Confirmation" ? "AUTO" : "FIXED";
    primary.counterAxisSizingMode = "AUTO";
    if (type === "Confirmation") primary.layoutGrow = 1;
    primary.layoutAlign = "STRETCH";
    bindPaddingEach(
      primary,
      { top: "Spacing/3", right: "Spacing/5", bottom: "Spacing/3", left: "Spacing/5" },
      { top: 12, right: 20, bottom: 12, left: 20 }
    );
    primary.primaryAxisAlignItems = "CENTER";
    primary.counterAxisAlignItems = "CENTER";
    bindRadius(primary, "Radius/Button", 12);
    primary.fills = [boundFill("Brand/Primary", "#2563EB")];
    const pText = figma.createText();
    pText.fontName = { family: "Inter", style: "Semi Bold" };
    pText.characters = type === "Alert" ? "OK" : "Confirm";
    await applyTextStyle(pText, "Button/Medium");
    pText.fills = [boundFill("Text/OnBrand", "#FFFFFF")];
    primary.appendChild(pText);
    actions.appendChild(primary);
    if (type !== "Alert") {
      const secondary = figma.createFrame();
      secondary.name = "Secondary Action";
      secondary.layoutMode = "HORIZONTAL";
      secondary.primaryAxisSizingMode = type === "Confirmation" ? "AUTO" : "FIXED";
      secondary.counterAxisSizingMode = "AUTO";
      if (type === "Confirmation") secondary.layoutGrow = 1;
      secondary.layoutAlign = "STRETCH";
      bindPaddingEach(
        secondary,
        { top: "Spacing/3", right: "Spacing/5", bottom: "Spacing/3", left: "Spacing/5" },
        { top: 12, right: 20, bottom: 12, left: 20 }
      );
      secondary.primaryAxisAlignItems = "CENTER";
      secondary.counterAxisAlignItems = "CENTER";
      bindRadius(secondary, "Radius/Button", 12);
      secondary.fills = [boundFill("Surface/Card", "#F5F5F5")];
      const sText = figma.createText();
      sText.fontName = { family: "Inter", style: "Semi Bold" };
      sText.characters = "Cancel";
      await applyTextStyle(sText, "Button/Medium");
      sText.fills = [boundFill("Text/Secondary", "#525252")];
      secondary.appendChild(sText);
      actions.appendChild(secondary);
    }
    comp.appendChild(actions);
    return comp;
  }
  var PROGRESS_TYPES = ["Linear", "Circular"];
  var PROGRESS_PERCENTS = [0, 25, 50, 75, 100];
  async function createProgressBarSection(page, yStart) {
    const variants = [];
    let gx = 0, gy = 0;
    for (const type of PROGRESS_TYPES) {
      for (const pct of PROGRESS_PERCENTS) {
        const comp = createProgressBar(type, pct);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += type === "Linear" ? 320 : 100;
      }
      gx = 0;
      gy += type === "Linear" ? 80 : 100;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Progress Bar";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Progress Bar",
      subtitle: "Linear and circular variants at 0 / 25 / 50 / 75 / 100%. Fill uses Brand/Primary, track uses Border/Default.",
      rowLabels: [...PROGRESS_TYPES],
      colLabels: ["0%", "25%", "50%", "75%", "100%"],
      cell: (row, col) => {
        const pct = parseInt(col.replace("%", ""), 10);
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Type: row, Progress: String(pct) });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP3,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  function createProgressBar(type, percent) {
    const comp = figma.createComponent();
    comp.name = `Type=${type}, Progress=${percent}`;
    if (type === "Linear") {
      comp.layoutMode = "VERTICAL";
      comp.primaryAxisSizingMode = "AUTO";
      comp.counterAxisSizingMode = "FIXED";
      comp.resize(280, 10);
      bindGap(comp, "Spacing/2", 8);
      comp.fills = [];
      const stack = figma.createFrame();
      stack.name = "Bar";
      stack.resize(280, 8);
      stack.layoutAlign = "STRETCH";
      stack.clipsContent = true;
      stack.fills = [boundFill("Border/Default", "#E5E5E5")];
      bindRadius(stack, "Radius/XSmall", 4);
      const fill = figma.createRectangle();
      fill.name = "Fill";
      const w = Math.max(0, 280 * percent / 100);
      fill.resize(w, 8);
      fill.fills = [boundFill("Brand/Primary", "#2563EB")];
      fill.cornerRadius = 4;
      fill.x = 0;
      fill.y = 0;
      stack.appendChild(fill);
      comp.appendChild(stack);
      const label = figma.createText();
      label.name = "Label";
      label.fontName = { family: "Inter", style: "Medium" };
      label.characters = `${percent}%`;
      label.fontSize = 12;
      label.fills = [boundFill("Text/Secondary", "#525252")];
      comp.appendChild(label);
    } else {
      comp.resize(64, 64);
      comp.fills = [];
      const bgCircle = figma.createEllipse();
      bgCircle.name = "Track";
      bgCircle.resize(64, 64);
      bgCircle.fills = [];
      bgCircle.strokes = [boundFill("Border/Default", "#E5E5E5")];
      bgCircle.strokeWeight = 6;
      comp.appendChild(bgCircle);
      const arcCircle = figma.createEllipse();
      arcCircle.name = "Progress";
      arcCircle.resize(64, 64);
      arcCircle.fills = [];
      arcCircle.strokes = [boundFill("Brand/Primary", "#2563EB")];
      arcCircle.strokeWeight = 6;
      arcCircle.arcData = {
        startingAngle: -Math.PI / 2,
        endingAngle: -Math.PI / 2 + 2 * Math.PI * percent / 100,
        innerRadius: 0.8
      };
      comp.appendChild(arcCircle);
      const label = figma.createText();
      label.name = "Label";
      label.fontName = { family: "Inter", style: "Semi Bold" };
      label.characters = `${percent}%`;
      label.fontSize = 14;
      label.fills = [boundFill("Text/Primary", "#171717")];
      label.textAlignHorizontal = "CENTER";
      label.x = percent === 100 ? 14 : 18;
      label.y = 23;
      comp.appendChild(label);
    }
    return comp;
  }
  var LOADER_SIZES = ["Large", "Medium", "Small"];
  async function createLoaderSection(page, yStart) {
    const variants = [];
    let gx = 0;
    for (const size of LOADER_SIZES) {
      const comp = createLoader(size);
      comp.x = gx;
      comp.y = 0;
      variants.push(comp);
      gx += 100;
    }
    const set = figma.combineAsVariants(variants, page);
    set.name = "Loader";
    set.x = 0;
    set.y = yStart;
    const showcase = await buildShowcase({
      title: "Loader",
      subtitle: "Indeterminate spinner in three sizes. Ring uses Brand/Primary, track uses Border/Default.",
      rowLabels: ["Spinner"],
      colLabels: [...LOADER_SIZES],
      cell: (row, col) => {
        const inst = set.defaultVariant.createInstance();
        try {
          inst.setProperties({ Size: col });
        } catch (e) {
        }
        return inst;
      },
      x: set.width + SHOWCASE_GAP3,
      y: yStart
    });
    page.appendChild(showcase);
    return yStart + Math.max(set.height, showcase.height) + 120;
  }
  function createLoader(size) {
    const s = size === "Large" ? 48 : size === "Medium" ? 32 : 20;
    const sw = size === "Large" ? 4 : size === "Medium" ? 3 : 2;
    const comp = figma.createComponent();
    comp.name = `Size=${size}`;
    comp.resize(s, s);
    comp.fills = [];
    const bg = figma.createEllipse();
    bg.name = "Track";
    bg.resize(s, s);
    bg.fills = [];
    bg.strokes = [boundFill("Border/Default", "#E5E5E5")];
    bg.strokeWeight = sw;
    comp.appendChild(bg);
    const arc = figma.createEllipse();
    arc.name = "Spinner";
    arc.resize(s, s);
    arc.fills = [];
    arc.strokes = [boundFill("Brand/Primary", "#2563EB")];
    arc.strokeWeight = sw;
    arc.arcData = {
      startingAngle: -Math.PI / 2,
      endingAngle: Math.PI / 4,
      innerRadius: 0.85
    };
    comp.appendChild(arc);
    return comp;
  }

  // src/generators/documentation/docs.ts
  var gray = PRIMITIVE_COLORS.Gray;
  var blue = PRIMITIVE_COLORS.Blue;
  async function generateDocs(onProgress) {
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    await figma.loadFontAsync({ family: "Inter", style: "Medium" });
    await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    onProgress == null ? void 0 : onProgress("Creating documentation pages\u2026");
    const page = await getOrCreatePage("\u{1F4CB} Documentation");
    await figma.setCurrentPageAsync(page);
    await createVariablesGuide(page);
    await createNamingConventionGuide(page);
    onProgress == null ? void 0 : onProgress("\u2705 Documentation done!");
  }
  async function createVariablesGuide(page) {
    const frame = figma.createFrame();
    frame.name = "\u{1F4CB} How to Use Variables";
    frame.layoutMode = "VERTICAL";
    frame.primaryAxisSizingMode = "AUTO";
    frame.counterAxisSizingMode = "FIXED";
    frame.resize(800, 100);
    frame.paddingTop = 48;
    frame.paddingBottom = 48;
    frame.paddingLeft = 48;
    frame.paddingRight = 48;
    frame.itemSpacing = 32;
    frame.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    bindRadius(frame, "Radius/Card", 16);
    frame.x = 0;
    frame.y = 0;
    const title = figma.createText();
    title.fontName = { family: "Inter", style: "Bold" };
    title.characters = "\u{1F4CB} How to Use Variables";
    title.fontSize = 32;
    title.fills = [boundFill("Text/Primary", "#171717")];
    title.layoutAlign = "STRETCH";
    frame.appendChild(title);
    const sub = figma.createText();
    sub.fontName = { family: "Inter", style: "Regular" };
    sub.characters = "A guide to customizing the MobileKit Design System using Figma Variables.";
    sub.fontSize = 16;
    sub.fills = [boundFill("Text/Secondary", "#525252")];
    sub.layoutAlign = "STRETCH";
    frame.appendChild(sub);
    const div1 = figma.createRectangle();
    div1.name = "Divider";
    div1.resize(704, 1);
    div1.fills = [boundFill("Border/Default", "#E5E5E5")];
    div1.layoutAlign = "STRETCH";
    frame.appendChild(div1);
    await addSection(frame, "\u{1F3A8} How to Change Brand Color", [
      "1. Open the Variables panel (right sidebar \u2192 Local Variables)",
      '2. Find the "Primitive Colors" collection',
      "3. Edit the Blue/600 value to your desired brand color",
      "4. All Semantic tokens referencing Blue will auto-update",
      '5. Check both Light and Dark modes in "Semantic Colors"'
    ]);
    await addSection(frame, "\u{1F313} How to Switch Light/Dark Mode", [
      "1. Select any frame in your design",
      '2. In the right panel, find "Layer" section',
      "3. Click the Variable Mode selector",
      '4. Choose "Semantic Colors" \u2192 Switch between Light/Dark',
      "5. All child elements using Semantic variables will update"
    ]);
    await addSection(frame, "\u{1F524} How to Change Font Family", [
      "1. Go to Assets panel \u2192 Local Styles \u2192 Text Styles",
      '2. Right-click any text style \u2192 "Edit Style"',
      "3. Change the font family from Inter to your choice",
      "4. All text using that style will update across your file",
      "",
      "\u{1F4A1} Tip: Load the Google Font in Figma first via menu:",
      "   Type a text \u2192 Select it \u2192 Pick your font from font picker"
    ]);
    await addSection(frame, "\u{1F4CF} How to Use Spacing Variables", [
      "1. Select a frame with Auto Layout",
      "2. Click the spacing/padding value field",
      '3. Click the "Apply variable" icon (hexagon)',
      '4. Browse "Spacing" collection \u2192 Pick the token',
      "5. The frame will use the variable value",
      "",
      "Available: Spacing/0 (0px) through Spacing/20 (80px)"
    ]);
    page.appendChild(frame);
  }
  async function createNamingConventionGuide(page) {
    const frame = figma.createFrame();
    frame.name = "\u{1F4D0} Naming Convention";
    frame.layoutMode = "VERTICAL";
    frame.primaryAxisSizingMode = "AUTO";
    frame.counterAxisSizingMode = "FIXED";
    frame.resize(800, 100);
    frame.paddingTop = 48;
    frame.paddingBottom = 48;
    frame.paddingLeft = 48;
    frame.paddingRight = 48;
    frame.itemSpacing = 32;
    frame.fills = [boundFill("Surface/Elevated", "#FFFFFF")];
    bindRadius(frame, "Radius/Card", 16);
    frame.x = 900;
    frame.y = 0;
    const title = figma.createText();
    title.fontName = { family: "Inter", style: "Bold" };
    title.characters = "\u{1F4D0} Naming Convention";
    title.fontSize = 32;
    title.fills = [boundFill("Text/Primary", "#171717")];
    title.layoutAlign = "STRETCH";
    frame.appendChild(title);
    const sub = figma.createText();
    sub.fontName = { family: "Inter", style: "Regular" };
    sub.characters = "Rules for clean layer naming in MobileKit Design System.";
    sub.fontSize = 16;
    sub.fills = [boundFill("Text/Secondary", "#525252")];
    sub.layoutAlign = "STRETCH";
    frame.appendChild(sub);
    const div1 = figma.createRectangle();
    div1.name = "Divider";
    div1.resize(704, 1);
    div1.fills = [boundFill("Border/Default", "#E5E5E5")];
    div1.layoutAlign = "STRETCH";
    frame.appendChild(div1);
    await addSection(frame, "\u{1F4C1} Layer Naming Rules", [
      "\u2705 DO:",
      '  \u2022 Use descriptive names: "Primary Button", "Search Input"',
      '  \u2022 Use PascalCase for components: "NavigationBar"',
      '  \u2022 Use "/" for hierarchy: "Icon/Arrow/Left"',
      '  \u2022 Use "=" for variants: "Type=Primary, State=Default"',
      "",
      "\u274C DON'T:",
      '  \u2022 Leave default names: "Frame 123", "Rectangle 45"',
      '  \u2022 Use vague names: "Group 1", "Layer copy"',
      "  \u2022 Mix languages in naming"
    ]);
    await addSection(frame, "\u{1F5C2}\uFE0F Component Structure", [
      "Components/",
      "\u251C\u2500\u2500 Button",
      "\u2502   \u2514\u2500\u2500 Type=Primary, Size=Medium, State=Default",
      "\u251C\u2500\u2500 Text Input",
      "\u2502   \u2514\u2500\u2500 Size=Large, State=Default, Label=true",
      "\u251C\u2500\u2500 Checkbox",
      "\u2502   \u2514\u2500\u2500 State=Checked, Status=Default",
      "\u251C\u2500\u2500 Tab Bar",
      "\u2502   \u2514\u2500\u2500 Items=4, Active=1",
      "\u251C\u2500\u2500 Toast",
      "\u2502   \u2514\u2500\u2500 Type=Success, Action=true",
      "\u2514\u2500\u2500 Modal",
      "    \u2514\u2500\u2500 Type=Confirmation"
    ]);
    await addSection(frame, "\u{1F3F7}\uFE0F Variable Naming", [
      'Colors:   Primitive \u2192 "Blue/600", Semantic \u2192 "Brand/Primary"',
      'Spacing:  "Spacing/4" = 16px',
      'Radius:   Primitive \u2192 "Radius/Medium", Semantic \u2192 "Radius/Button"',
      'Typography: "Heading/H1/Size", "Body/Medium/LineHeight"',
      "",
      '\u{1F4A1} Always use "/" as separator for grouping.'
    ]);
    page.appendChild(frame);
  }
  async function addSection(parent, heading, lines) {
    const section = figma.createFrame();
    section.name = heading;
    section.layoutMode = "VERTICAL";
    section.primaryAxisSizingMode = "AUTO";
    section.counterAxisSizingMode = "AUTO";
    section.layoutAlign = "STRETCH";
    section.itemSpacing = 12;
    section.fills = [];
    const h = figma.createText();
    h.fontName = { family: "Inter", style: "Semi Bold" };
    h.characters = heading;
    h.fontSize = 20;
    h.fills = [boundFill("Text/Primary", "#171717")];
    h.layoutAlign = "STRETCH";
    section.appendChild(h);
    for (const line of lines) {
      if (line === "") {
        const spacer = figma.createFrame();
        spacer.name = "Spacer";
        spacer.resize(10, 8);
        spacer.fills = [];
        section.appendChild(spacer);
        continue;
      }
      const t = figma.createText();
      t.fontName = { family: "Inter", style: "Regular" };
      t.characters = line;
      t.fontSize = 14;
      t.fills = [boundFill("Text/Secondary", "#404040")];
      t.layoutAlign = "STRETCH";
      section.appendChild(t);
    }
    parent.appendChild(section);
  }

  // src/code.ts
  var GENERATORS = {
    colors: { fn: generateColors, label: "Color System" },
    typography: { fn: generateTypography, label: "Typography" },
    spacing: { fn: generateSpacing, label: "Spacing & Grid" },
    radius: { fn: generateRadius, label: "Corner Radius" },
    buttons: { fn: generateButtons, label: "Buttons" },
    inputs: { fn: generateInputs, label: "Inputs & Forms" },
    navigation: { fn: generateNavigation, label: "Navigation" },
    feedback: { fn: generateFeedback, label: "Feedback" },
    docs: { fn: generateDocs, label: "Documentation" }
  };
  var command = figma.command;
  (async () => {
    var _a;
    await figma.loadAllPagesAsync();
    await hydrateRegistry();
    if (command && command !== "generate-all") {
      const moduleKey = command.replace("generate-", "");
      const gen = GENERATORS[moduleKey];
      if (gen) {
        try {
          await gen.fn((msg) => figma.notify(msg));
          figma.notify(`\u2705 ${gen.label} generated!`);
        } catch (err) {
          figma.notify(`\u274C Error: ${(_a = err.message) != null ? _a : err}`, { error: true });
          console.error(err);
        }
        figma.closePlugin();
      } else {
        figma.notify(`Unknown command: ${command}`, { error: true });
        figma.closePlugin();
      }
    } else {
      figma.showUI(__html__, { width: 340, height: 640, themeColors: true });
      figma.ui.onmessage = async (msg) => {
        var _a2;
        if (msg.type === "generate" && msg.modules) {
          const modules = msg.modules;
          const total = modules.length;
          try {
            for (let i = 0; i < total; i++) {
              const key = modules[i];
              const gen = GENERATORS[key];
              if (!gen) continue;
              const percent = Math.round(i / total * 100);
              figma.ui.postMessage({
                type: "progress",
                percent,
                message: `Generating ${gen.label}\u2026 (${i + 1}/${total})`
              });
              await gen.fn((detail) => {
                figma.ui.postMessage({
                  type: "progress",
                  percent: Math.round((i + 0.5) / total * 100),
                  message: detail
                });
              });
            }
            figma.ui.postMessage({ type: "done" });
            figma.notify("\u2705 MobileKit Design System generated successfully!");
          } catch (err) {
            console.error(err);
            figma.ui.postMessage({
              type: "error",
              message: err.message || "An unknown error occurred"
            });
            figma.notify(`\u274C Error: ${(_a2 = err.message) != null ? _a2 : err}`, { error: true });
          }
        }
      };
    }
  })().catch((err) => {
    var _a;
    console.error(err);
    figma.notify(`\u274C Plugin failed to start: ${(_a = err == null ? void 0 : err.message) != null ? _a : err}`, { error: true });
    figma.closePlugin();
  });
})();
