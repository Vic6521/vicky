// Idea Mapping Explainer: made with Swishy (https://swishy.ai/templates/ml-dynamic-idea-mapping-explainer)
// Generated scene implementation (plain JS). Edit params through the props of ml-dynamic-idea-mapping-explainer.tsx.
import * as React from "react";
import { AbsoluteFill, Img, SwishyPlayer, interpolate, random, spring, useCurrentFrame, useGoogleFonts, usePointer, usePress, useVideoConfig } from "@/lib/swishy-motion";

/** Param definitions from the Swishy scene; values are the defaults */
const PARAM_DEFS = {
  backgroundColor: {
    type: "color",
    label: "Background",
    value: "#faf9f6"
  },
  label1: {
    type: "text",
    label: "Label 1",
    value: "Product"
  },
  label2: {
    type: "text",
    label: "Label 2",
    value: "Users"
  },
  label3: {
    type: "text",
    label: "Label 3",
    value: "Outcome"
  },
  cardTitle1: {
    type: "text",
    label: "Card title 1",
    value: "goal"
  },
  cardTitle2: {
    type: "text",
    label: "Card title 2",
    value: "vision"
  },
  cardTitle3: {
    type: "text",
    label: "Card title 3",
    value: "growth"
  },
  cardNote1: {
    type: "multilineText",
    label: "Card note 1",
    value: "Ship a first release people love"
  },
  cardNote2: {
    type: "multilineText",
    label: "Card note 2",
    value: "Know who we build for and why"
  },
  cardNote3: {
    type: "multilineText",
    label: "Card note 3",
    value: "Turn early fans into a habit"
  },
  logo: {
    type: "image",
    label: "Mark image",
    value: ""
  },
  markColor: {
    type: "color",
    label: "Mark",
    value: "#e07a5f"
  },
  badgeColor: {
    type: "color",
    label: "Badge",
    value: "#111111"
  },
  labelColor: {
    type: "color",
    label: "Label pills",
    value: "#111111"
  },
  cardColor: {
    type: "color",
    label: "Cards",
    value: "#0b3320"
  },
  lineColor: {
    type: "color",
    label: "Connectors",
    value: "#1a1a1a"
  },
  gridOpacity: {
    type: "number",
    label: "Grid",
    value: 1,
    min: 0,
    max: 1,
    step: 0.01
  },
  size: {
    type: "number",
    label: "Size",
    value: 1,
    min: 0.4,
    max: 2.5,
    step: 0.05
  },
  cycles: {
    type: "number",
    label: "Demo loops per clip",
    value: 1,
    min: 1,
    max: 6,
    step: 1
  },
  fontFamily: {
    type: "font",
    label: "Font",
    value: "Playfair Display"
  }
};

/** Values baked in when this component was copied */
const PRESET = {};
const ParamsContext = /*#__PURE__*/React.createContext(PARAM_DEFS);
function useSceneParams() {
  return React.useContext(ParamsContext);
}
function useSceneFont() {
  const params = React.useContext(ParamsContext);
  const font = params.fontFamily && params.fontFamily.value;
  return typeof font === "string" && font ? font : "Playfair Display";
}
function withValues(values) {
  const out = {};
  for (const key of Object.keys(PARAM_DEFS)) {
    const value = values[key] !== undefined ? values[key] : PRESET[key] !== undefined ? PRESET[key] : PARAM_DEFS[key].value;
    out[key] = {
      ...PARAM_DEFS[key],
      value
    };
  }
  return out;
}

// ── Scene (from Swishy) ─────────────────────────────────────────────────
function Scene() {
  const SCENE_PARAMS = useSceneParams();
  const frame = useCurrentFrame();
  const {
    width,
    height,
    fps,
    durationInFrames
  } = useVideoConfig();
  const pointer = usePointer();
  const press = usePress();
  const P = SCENE_PARAMS;
  const minDim = Math.min(width, height);
  const u = minDim / 1080 * P.size.value;
  const cx = width / 2;
  const cy = height / 2;
  const font = P.fontFamily.value + ", system-ui, sans-serif";
  const cycles = Math.max(1, Math.round(P.cycles.value));
  const t = frame / durationInFrames * cycles % 1;
  const clamp01 = function (v) {
    return Math.min(1, Math.max(0, v));
  };
  const lerp = function (a, b, k) {
    return a + (b - a) * k;
  };
  const ease = function (v) {
    const x = clamp01(v);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const hexA = function (hex, a) {
    const h = String(hex).replace("#", "");
    const f = h.length === 3 ? h.split("").map(function (c) {
      return c + c;
    }).join("") : h.slice(0, 6);
    const n = parseInt(f, 16);
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
  };
  const mix = function (a, b, k) {
    const pa = String(a).replace("#", ""),
      pb = String(b).replace("#", "");
    const ca = [0, 2, 4].map(function (i) {
      return parseInt(pa.slice(i, i + 2), 16);
    });
    const cb = [0, 2, 4].map(function (i) {
      return parseInt(pb.slice(i, i + 2), 16);
    });
    return "rgb(" + ca.map(function (v, i) {
      return Math.round(v + (cb[i] - v) * clamp01(k));
    }).join(",") + ")";
  };
  const rnd = function (seed) {
    return random("el-" + seed);
  };
  // Live pointer, eased (exports see the rest value: not over the canvas)
  const S = React.useRef({
    x: 0.5,
    y: 0.5,
    a: 0,
    h: 0,
    p: 0
  }).current;
  S.x += (pointer.x - S.x) * 0.25;
  S.y += (pointer.y - S.y) * 0.25;
  S.a += ((pointer.inside ? 1 : 0) - S.a) * 0.2;
  const demoHover = function () {
    return ease((t - 0.12) / 0.14) * (1 - ease((t - 0.62) / 0.14));
  };
  const hoverOf = function (x0, y0, x1, y1) {
    const px = pointer.x * width,
      py = pointer.y * height;
    const over = pointer.inside && px >= x0 && px <= x1 && py >= y0 && py <= y1 ? 1 : 0;
    S.h += (over - S.h) * 0.18;
    return Math.max(demoHover(), S.h);
  };
  const aim = function (dx, dy) {
    return {
      x: lerp(dx, S.x * width, S.a),
      y: lerp(dy, S.y * height, S.a)
    };
  };
  const pressOf = function () {
    S.p += ((press && press.down ? 1 : 0) - S.p) * 0.35;
    const d = Math.sin(Math.PI * clamp01((t - 0.36) / 0.14));
    return Math.max(d, S.p);
  };
  const DW = 1080,
    DH = 1920;
  const k = Math.min(width / 1080, height / 1920) * P.size.value;
  const TAU = Math.PI * 2;
  const sp = function (f, cfg, dur) {
    return frame < f ? 0 : spring({
      frame: frame - f,
      fps: fps,
      config: cfg || {},
      durationInFrames: dur
    });
  };
  const ip = function (a, b, c, d, e) {
    return interpolate(frame, [a, b], [c === undefined ? 0 : c, d === undefined ? 1 : d], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: e
    });
  };
  const eo = function (x) {
    const v = clamp01(x);
    return 1 - Math.pow(1 - v, 3);
  };
  const io = function (x) {
    const v = clamp01(x);
    return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
  };
  const at = function (p) {
    return Math.floor(durationInFrames * p);
  };
  const spin = interpolate(frame, [0, durationInFrames * 0.7], [0, 1800], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: function (x) {
      return 1 - Math.pow(1 - x, 4);
    }
  });
  const enter = sp(0, {
    damping: 12,
    stiffness: 100
  });
  const mv = at(0.25);
  const rise = sp(mv, {
    damping: 16,
    stiffness: 80
  });
  const zin = interpolate(sp(0, {
    damping: 14,
    stiffness: 80
  }), [0, 1], [1, 1.85]);
  const cam = interpolate(sp(mv, {
    damping: 15,
    stiffness: 60
  }), [0, 1], [zin, 1]);
  const bulbY = interpolate(rise, [0, 1], [DH * 0.45, DH * 0.22]);
  const fl = function (o, a) {
    return Math.sin(frame * 0.05 + o) * a;
  };
  const conn = ip(at(0.35), at(0.45));
  const labS = [sp(at(0.38), {
    damping: 12,
    stiffness: 100
  }), sp(at(0.40), {
    damping: 12,
    stiffness: 100
  }), sp(at(0.42), {
    damping: 12,
    stiffness: 100
  })];
  const cardS = [at(0.44), at(0.47), at(0.50)].map(function (s) {
    return sp(s, {
      damping: 15,
      stiffness: 90
    });
  });
  const vl = [at(0.44), at(0.47), at(0.48)].map(function (s) {
    return ip(s, s + 15);
  });
  const labelY = DH * 0.40,
    cardY = DH * 0.48,
    cols = [DW * 0.22, DW * 0.5, DW * 0.78];
  const cardW = DW * 0.24,
    cardH = DH * 0.24,
    bs = 250,
    th = 10;
  const labBottom = labelY + 50;
  const dash = th * 1.7 + " " + th * 1.7;
  const ants = -frame * 1.5;
  const lc = P.lineColor.value;
  const labels = [P.label1.value, P.label2.value, P.label3.value],
    titles = [P.cardTitle1.value, P.cardTitle2.value, P.cardTitle3.value],
    notes = [P.cardNote1.value, P.cardNote2.value, P.cardNote3.value];
  const by = DH * 0.22;
  const mark = /*#__PURE__*/React.createElement("svg", {
    width: bs * 0.6,
    height: bs * 0.6,
    viewBox: "-50 -50 100 100",
    style: {
      transform: "rotate(" + spin + "deg)"
    }
  }, [0, 1, 2, 3].map(function (i) {
    return /*#__PURE__*/React.createElement("path", {
      key: i,
      d: "M 0 -4 C 0 -30 12 -44 34 -44 C 34 -22 24 -6 0 -4 Z",
      fill: P.markColor.value,
      opacity: i % 2 ? 0.78 : 1,
      transform: "rotate(" + i * 90 + ")"
    });
  }), /*#__PURE__*/React.createElement("circle", {
    r: 8,
    fill: P.badgeColor.value,
    stroke: P.markColor.value,
    strokeWidth: 5
  }));
  return /*#__PURE__*/React.createElement(AbsoluteFill, {
    style: {
      backgroundColor: P.backgroundColor.value,
      fontFamily: font
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: cx - DW / 2,
      top: cy - DH / 2,
      width: DW,
      height: DH,
      transform: "scale(" + k + ")"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: DW,
      height: DH,
      transform: "scale(" + cam + ")",
      transformOrigin: cols[1] + "px " + (bulbY + fl(0, 4)) + "px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-sui-backdrop": "",
    style: {
      position: "absolute",
      left: -DW,
      top: -DH,
      width: DW * 3,
      height: DH * 3,
      opacity: P.gridOpacity.value,
      backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)",
      backgroundSize: "40px 40px",
      backgroundPosition: "20px 0px"
    }
  }), /*#__PURE__*/React.createElement("svg", {
    width: DW,
    height: DH,
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      overflow: "visible"
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
    id: "imx-rev"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: cols[1],
    cy: by,
    r: conn * DW * 0.6
  })), [0, 1, 2].map(function (i) {
    return /*#__PURE__*/React.createElement("clipPath", {
      key: i,
      id: "imx-v" + i
    }, /*#__PURE__*/React.createElement("rect", {
      x: cols[i] - 20,
      y: labBottom,
      width: 40,
      height: Math.max(0, (cardY - labBottom) * vl[i])
    }));
  })), /*#__PURE__*/React.createElement("g", {
    clipPath: "url(#imx-rev)",
    opacity: 0.3
  }, /*#__PURE__*/React.createElement("path", {
    d: "M " + cols[1] + " " + (by + 20) + " C " + cols[1] + " " + DH * 0.31 + " " + cols[0] + " " + DH * 0.31 + " " + cols[0] + " " + (labelY - 15),
    fill: "none",
    stroke: lc,
    strokeWidth: th,
    strokeDasharray: dash,
    strokeDashoffset: ants
  }), /*#__PURE__*/React.createElement("path", {
    d: "M " + cols[1] + " " + (by + 20) + " C " + cols[1] + " " + DH * 0.31 + " " + cols[2] + " " + DH * 0.31 + " " + cols[2] + " " + (labelY - 15),
    fill: "none",
    stroke: lc,
    strokeWidth: th,
    strokeDasharray: dash,
    strokeDashoffset: ants
  }), /*#__PURE__*/React.createElement("path", {
    d: "M " + cols[1] + " " + (by + 20) + " L " + cols[1] + " " + (labelY - 15),
    fill: "none",
    stroke: lc,
    strokeWidth: th,
    strokeDasharray: dash,
    strokeDashoffset: ants
  })), [0, 1, 2].map(function (i) {
    return /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: cols[i],
      y1: labBottom,
      x2: cols[i],
      y2: cardY,
      stroke: lc,
      strokeWidth: th,
      strokeDasharray: dash,
      strokeDashoffset: ants,
      clipPath: "url(#imx-v" + i + ")",
      opacity: 0.25
    });
  })), [0, 1, 2].map(function (i) {
    const s = cardS[i];
    return /*#__PURE__*/React.createElement("div", {
      key: "c" + i,
      style: {
        position: "absolute",
        left: cols[i] - cardW / 2,
        top: cardY + fl(1 + i, 3),
        width: cardW,
        height: cardH,
        boxSizing: "border-box",
        background: "linear-gradient(135deg, " + P.cardColor.value + " 0%, " + mix(P.cardColor.value, "#000000", 0.55) + " 100%)",
        borderRadius: 24,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 15px 35px rgba(0,0,0,0.18)",
        border: "1px solid rgba(255,255,255,0.06)",
        opacity: clamp01(s),
        transform: "translateY(" + (1 - s) * 50 + "px) scale(" + s + ")"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#ffffff",
        fontStyle: "italic",
        fontSize: 60,
        fontWeight: 600,
        lineHeight: 1.1,
        marginBottom: 18
      }
    }, titles[i]), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "rgba(255,255,255,0.72)",
        fontSize: 27,
        lineHeight: 1.35,
        opacity: interpolate(s, [0.5, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        })
      }
    }, notes[i]));
  }), [0, 1, 2].map(function (i) {
    const s = labS[i];
    return /*#__PURE__*/React.createElement("div", {
      key: "l" + i,
      style: {
        position: "absolute",
        left: cols[i],
        top: labelY,
        transform: "translate(-50%, -50%) scale(" + s + ")",
        opacity: clamp01(s),
        minWidth: DW * 0.22,
        height: 100,
        padding: "0 60px",
        boxSizing: "border-box",
        background: P.labelColor.value,
        borderRadius: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        border: "1px solid rgba(255,255,255,0.1)",
        whiteSpace: "nowrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#ffffff",
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: 50,
        lineHeight: 1
      }
    }, labels[i]));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: cols[1] - bs / 2,
      top: bulbY + fl(0, 4) - bs / 2,
      width: bs,
      height: bs,
      boxSizing: "border-box",
      background: P.badgeColor.value,
      borderRadius: 24,
      transform: "scale(" + enter + ")",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "2px solid rgba(255,255,255,0.1)",
      boxShadow: "0 15px 35px rgba(0,0,0,0.22), 0 0 25px rgba(251,191,36," + interpolate(enter, [0.5, 1], [0, 0.45], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      }) + ")"
    }
  }, P.logo.value ? /*#__PURE__*/React.createElement(Img, {
    src: P.logo.value,
    style: {
      width: bs * 0.6,
      height: bs * 0.6,
      objectFit: "contain",
      transform: "rotate(" + spin + "deg)"
    }
  }) : mark))), /*#__PURE__*/React.createElement("svg", {
    "data-sui-backdrop": "",
    width: width,
    height: height,
    style: {
      position: "absolute",
      left: 0,
      top: 0
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
    id: "imx-vig",
    cx: "50%",
    cy: "50%",
    r: "75%"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0.6",
    stopColor: "#000000",
    stopOpacity: 0
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#000000",
    stopOpacity: 0.05
  }))), /*#__PURE__*/React.createElement("rect", {
    width: width,
    height: height,
    fill: "url(#imx-vig)"
  })));
}
// ────────────────────────────────────────────────────────────────────────

const FONTS = ["Playfair Display"];
function SceneFont({
  children
}) {
  // Like Swishy, the scene font applies to every element without its own font
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      fontFamily: useSceneFont() + ", system-ui, sans-serif"
    }
  }, children);
}
export function MlDynamicIdeaMappingExplainerImpl({
  fit,
  loop,
  autoplay,
  frame,
  loadFonts = true,
  className,
  style,
  ...values
}) {
  const key = JSON.stringify(values);
  const params = React.useMemo(() => withValues(values), [key]);
  const font = params.fontFamily && typeof params.fontFamily.value === "string" ? params.fontFamily.value : null;
  useGoogleFonts(font ? [font, ...FONTS.filter(f => f !== font)] : FONTS, loadFonts);
  return /*#__PURE__*/React.createElement(SwishyPlayer, {
    width: 1080,
    height: 1920,
    fps: 30,
    durationInFrames: 300,
    fit: fit,
    loop: loop,
    autoplay: autoplay,
    frame: frame,
    className: className,
    style: style
  }, /*#__PURE__*/React.createElement(ParamsContext.Provider, {
    value: params
  }, /*#__PURE__*/React.createElement(SceneFont, null, /*#__PURE__*/React.createElement(Scene, null))));
}
