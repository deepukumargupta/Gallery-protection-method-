import React from 'react';

const Watermark: React.FC = () => {
  // SVG for a single watermark instance. A smaller tile (80x80) and font size
  // ensures the pattern repeats very frequently, resulting in 20+ watermarks.
  const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
    <text
      x="50%"
      y="50%"
      dominant-baseline="middle"
      text-anchor="middle"
      fill="white"
      fill-opacity="0.1"
      font-family="Arial, sans-serif"
      font-size="12"
      font-weight="bold"
      transform="rotate(-30 40 40)"
    >
      Deepu Gupta
    </text>
  </svg>`;

  // Base64 encode the SVG to use it as a data URL.
  // This is more robust than URL-encoding the string.
  const watermarkUrl = `data:image/svg+xml;base64,${typeof window !== 'undefined' ? window.btoa(svgString) : ''}`;

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `url("${watermarkUrl}")`,
        backgroundRepeat: 'repeat',
      }}
      aria-hidden="true"
    />
  );
};

export default Watermark;