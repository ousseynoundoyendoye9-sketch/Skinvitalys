// Bottle/jar/tube placeholder SVGs — stylized silhouettes for product cards.
// Variants pick by category mood; colors come from the category accent.

function BottleSilhouette({
  variant = "bottle",
  accent = "#C97D8C",
  soft = "#E8A4B0",
  label
}) {
  // Different shapes for variety
  const shapes = {
    bottle: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "60",
      y: "40",
      width: "60",
      height: "22",
      rx: "4",
      fill: "#0A0A0A"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "68",
      y: "58",
      width: "44",
      height: "14",
      rx: "2",
      fill: "#1a1a1a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 50 72 Q 50 65 60 65 L 120 65 Q 130 65 130 72 L 130 230 Q 130 248 112 248 L 68 248 Q 50 248 50 230 Z",
      fill: "url(#bottle-grad)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "62",
      y: "140",
      width: "56",
      height: "60",
      rx: "2",
      fill: "rgba(255,255,255,0.08)"
    })),
    tube: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M 55 40 L 125 40 L 125 50 L 55 50 Z",
      fill: "#0A0A0A"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 50 50 L 130 50 L 122 250 Q 121 256 115 256 L 65 256 Q 59 256 58 250 Z",
      fill: "url(#bottle-grad)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 75 250 L 105 250",
      stroke: "#0A0A0A",
      strokeWidth: "2"
    })),
    jar: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "45",
      y: "60",
      width: "90",
      height: "24",
      rx: "3",
      fill: "#0A0A0A"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "40",
      y: "84",
      width: "100",
      height: "160",
      rx: "6",
      fill: "url(#bottle-grad)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "48",
      y: "110",
      width: "84",
      height: "120",
      rx: "2",
      fill: "rgba(255,255,255,0.06)"
    })),
    dropper: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "70",
      y: "20",
      width: "40",
      height: "44",
      rx: "2",
      fill: "#0A0A0A"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "78",
      y: "64",
      width: "24",
      height: "14",
      rx: "1",
      fill: "#1a1a1a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 55 78 L 125 78 L 125 240 Q 125 252 113 252 L 67 252 Q 55 252 55 240 Z",
      fill: "url(#bottle-grad)"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "90",
      y1: "20",
      x2: "90",
      y2: "78",
      stroke: "rgba(255,255,255,0.4)",
      strokeWidth: "1"
    })),
    pump: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "78",
      y: "20",
      width: "24",
      height: "20",
      fill: "#0A0A0A"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "65",
      y: "40",
      width: "50",
      height: "14",
      rx: "2",
      fill: "#0A0A0A"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "72",
      y: "54",
      width: "36",
      height: "12",
      rx: "1",
      fill: "#1a1a1a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 50 66 L 130 66 L 130 244 Q 130 256 118 256 L 62 256 Q 50 256 50 244 Z",
      fill: "url(#bottle-grad)"
    }))
  };
  const variantKey = shapes[variant] ? variant : "bottle";
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 180 280",
    preserveAspectRatio: "xMidYMid meet",
    style: {
      width: "100%",
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "bottle-grad",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: soft,
    stopOpacity: "0.4"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "50%",
    stopColor: accent,
    stopOpacity: "0.85"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: accent,
    stopOpacity: "1"
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: "shine",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "0"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "rgba(255,255,255,0)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "50%",
    stopColor: "rgba(255,255,255,0.25)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "rgba(255,255,255,0)"
  }))), shapes[variantKey], /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "0",
    width: "180",
    height: "280",
    fill: "url(#shine)",
    opacity: "0.5"
  }), label && /*#__PURE__*/React.createElement("text", {
    x: "90",
    y: "180",
    textAnchor: "middle",
    fontFamily: "ui-monospace, monospace",
    fontSize: "8",
    fill: "rgba(255,255,255,0.7)",
    letterSpacing: "2"
  }, label));
}

// Pick a variant deterministically from product id
function variantFor(id) {
  const variants = ["bottle", "tube", "jar", "dropper", "pump"];
  const h = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return variants[h % variants.length];
}
window.BottleSilhouette = BottleSilhouette;
window.variantFor = variantFor;