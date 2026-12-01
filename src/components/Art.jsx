import React from "react";
const h = React.createElement;

function rnd(i) {
  var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function Sparkle(p) {
  return h(
    "svg",
    {
      width: p.s,
      height: p.s,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": true,
      className: p.c,
    },
    h("path", {
      d: "M12 0c.6 6.7 4.9 11.4 12 12-7.1.6-11.4 5.3-12 12-.6-6.7-4.9-11.4-12-12C7.1 11.4 11.4 6.7 12 0z",
    }),
  );
}
export function Arrow(p) {
  return h(
    "svg",
    {
      width: p.s || 14,
      height: p.s || 14,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.3,
      "aria-hidden": true,
      className: p.c,
    },
    h("path", { d: "M3 13L13 3M5 3h8v8" }),
  );
}

/* iris artwork: skin, lashes and a procedurally drawn iris */
export function Eye() {
  var top = function (t) {
    var u = 1 - t;
    return [
      u * u * u * 350 +
        3 * u * u * t * 560 +
        3 * u * t * t * 1000 +
        t * t * t * 1450,
      u * u * u * 420 +
        3 * u * u * t * 200 +
        3 * u * t * t * 130 +
        t * t * t * 330,
    ];
  };
  var dtop = function (t) {
    var u = 1 - t;
    return [
      3 * u * u * 210 + 6 * u * t * 440 + 3 * t * t * 450,
      3 * u * u * -220 + 6 * u * t * -70 + 3 * t * t * 200,
    ];
  };
  var lashes = [],
    i,
    fibers = [];
  for (i = 0; i < 78; i++) {
    var t = 0.04 + (i / 78) * 0.92,
      p = top(t),
      d = dtop(t),
      l = Math.hypot(d[0], d[1]),
      n = [d[1] / l, -d[0] / l],
      len = 34 + rnd(i) * 48,
      e = [
        p[0] + n[0] * len + (d[0] / l) * len * 0.55,
        p[1] + n[1] * len + (d[1] / l) * len * 0.55,
      ],
      c = [p[0] + n[0] * len * 0.7, p[1] + n[1] * len * 0.7];
    lashes.push(
      h("path", {
        key: "l" + i,
        d:
          "M" +
          p[0] +
          " " +
          p[1] +
          "Q" +
          c[0] +
          " " +
          c[1] +
          " " +
          e[0] +
          " " +
          e[1],
        stroke: "#0b0705",
        strokeWidth: 1.6 + rnd(i + 9) * 2,
        fill: "none",
        strokeLinecap: "round",
      }),
    );
  }
  for (i = 0; i < 190; i++) {
    var a = (i / 190) * Math.PI * 2,
      r0 = 46 + rnd(i) * 14,
      r1 = 118 + rnd(i + 5) * 34;
    fibers.push(
      h("line", {
        key: "f" + i,
        x1: Math.cos(a) * r0,
        y1: Math.sin(a) * r0,
        x2: Math.cos(a) * r1,
        y2: Math.sin(a) * r1,
        stroke:
          "hsl(" +
          (168 + rnd(i + 2) * 28) +
          "," +
          (55 + rnd(i) * 30) +
          "%," +
          (26 + rnd(i + 7) * 34) +
          "%)",
        strokeWidth: 1 + rnd(i + 3) * 2.2,
        opacity: 0.85,
      }),
    );
  }
  var almond = "M350 420C560 200 1000 130 1450 330C1200 570 700 610 350 420Z";
  return h(
    "svg",
    {
      viewBox: "0 0 1600 1500",
      preserveAspectRatio: "xMidYMid slice",
      "aria-hidden": true,
    },
    h(
      "defs",
      null,
      h(
        "radialGradient",
        { id: "skin", cx: "55%", cy: "28%", r: "75%" },
        h("stop", { offset: 0, stopColor: "#c9966b" }),
        h("stop", { offset: 0.5, stopColor: "#8a5a3c" }),
        h("stop", { offset: 1, stopColor: "#2a1a16" }),
      ),
      h(
        "radialGradient",
        { id: "ir", cx: "50%", cy: "50%", r: "50%" },
        h("stop", { offset: 0, stopColor: "#0b1216" }),
        h("stop", { offset: 0.3, stopColor: "#0f6b73" }),
        h("stop", { offset: 0.75, stopColor: "#3fb2b3" }),
        h("stop", { offset: 1, stopColor: "#0a323c" }),
      ),
      h(
        "linearGradient",
        { id: "sc", x1: 0, y1: 0, x2: 0, y2: 1 },
        h("stop", { offset: 0, stopColor: "#8fa6a6" }),
        h("stop", { offset: 0.4, stopColor: "#e6efec" }),
        h("stop", { offset: 1, stopColor: "#b9c8c4" }),
      ),
      h(
        "filter",
        { id: "noise", x: 0, y: 0, width: "100%", height: "100%" },
        h("feTurbulence", {
          type: "fractalNoise",
          baseFrequency: ".75",
          numOctaves: 3,
          seed: 4,
        }),
        h("feColorMatrix", {
          values: ".33 .33 .33 0 0 .33 .33 .33 0 0 .33 .33 .33 0 0 0 0 0 0 1",
        }),
      ),
      h(
        "filter",
        { id: "blur", x: "-50%", y: "-50%", width: "200%", height: "200%" },
        h("feGaussianBlur", { stdDeviation: 50 }),
      ),
      h("clipPath", { id: "eye" }, h("path", { d: almond })),
    ),
    h("rect", { width: 1600, height: 1500, fill: "url(#skin)" }),
    h(
      "g",
      { filter: "url(#blur)" },
      h("ellipse", {
        cx: 560,
        cy: 40,
        rx: 230,
        ry: 150,
        fill: "#1d8f93",
        opacity: 0.9,
      }),
      h("circle", {
        cx: 1350,
        cy: 1150,
        r: 130,
        fill: "#2aa5b1",
        opacity: 0.8,
      }),
      h("circle", { cx: 1180, cy: 1320, r: 90, fill: "#3dc3cc", opacity: 0.7 }),
      h("circle", { cx: 200, cy: 900, r: 150, fill: "#0f5560", opacity: 0.8 }),
    ),
    h("rect", {
      width: 1600,
      height: 1500,
      filter: "url(#noise)",
      opacity: 0.38,
      style: { mixBlendMode: "overlay" },
    }),
    h("path", { d: almond, fill: "url(#sc)" }),
    h(
      "g",
      { clipPath: "url(#eye)" },
      h(
        "g",
        { transform: "translate(890 385)" },
        h("circle", { r: 156, fill: "url(#ir)" }),
        fibers,
        h("circle", { r: 50, fill: "#05080b" }),
        h("circle", {
          r: 154,
          fill: "none",
          stroke: "#082a33",
          strokeWidth: 16,
        }),
      ),
      h("ellipse", {
        cx: 830,
        cy: 320,
        rx: 42,
        ry: 20,
        fill: "#fff",
        opacity: 0.85,
        transform: "rotate(-18 830 320)",
      }),
      h("path", {
        d: almond,
        fill: "none",
        stroke: "#1a0e0a",
        strokeWidth: 46,
        opacity: 0.55,
        filter: "url(#blur)",
      }),
    ),
    h("path", {
      d: "M350 420C560 200 1000 130 1450 330",
      fill: "none",
      stroke: "#0b0705",
      strokeWidth: 9,
    }),
    lashes,
    h("path", {
      d: "M350 420C560 200 1000 130 1450 330",
      transform: "translate(0 -70)",
      fill: "none",
      stroke: "#2a1710",
      strokeWidth: 5,
      opacity: 0.4,
    }),
  );
}
