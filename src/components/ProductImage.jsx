/**
 * Self-contained SVG product mockups. No external image services.
 * Renders the product in a given colour, with the (placeholder) slogan
 * "printed" on the front. Pass a `color` object from product.colors to
 * recolour the mockup live; defaults to the first colour.
 */

function SloganText({ lines, x, centerY, fill, fontSize = 15, lineHeight = 20 }) {
  const startY = centerY - ((lines.length - 1) * lineHeight) / 2
  return (
    <text
      x={x}
      textAnchor="middle"
      fill={fill}
      fontFamily="ui-sans-serif, system-ui, sans-serif"
      fontSize={fontSize}
      fontWeight="800"
      letterSpacing="0.5"
    >
      {lines.map((line, i) => (
        <tspan key={i} x={x} y={startY + i * lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

function BrandMark({ y, fill }) {
  return (
    <text
      x="100"
      y={y}
      textAnchor="middle"
      fill={fill}
      opacity="0.7"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
      fontSize="9"
      fontWeight="700"
      letterSpacing="2"
    >
      HOLDFAST CO.
    </text>
  )
}

/** Double walled insulated metal bottle (flagship) */
function MetalBottle({ product, color }) {
  return (
    <svg viewBox="0 0 200 300" className="h-full w-auto" role="img" aria-label={`${product.name} in ${color.name}`}>
      <ellipse cx="100" cy="286" rx="48" ry="8" fill="#000" opacity="0.08" />
      {/* cap and collar */}
      <rect x="86" y="14" width="28" height="24" rx="6" fill={color.hexDark} />
      <rect x="82" y="34" width="36" height="8" rx="4" fill={color.hexDark} opacity="0.7" />
      {/* body with rounded shoulders */}
      <path
        d="M56 84 C56 52 72 40 100 40 C128 40 144 52 144 84 V254 a22 22 0 0 1 -22 22 h-44 a22 22 0 0 1 -22 -22 Z"
        fill={color.hex}
        stroke={color.hexDark}
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      {/* metallic sheen */}
      <rect x="64" y="96" width="9" height="150" rx="4.5" fill="#fff" opacity="0.3" />
      <rect x="79" y="96" width="4" height="150" rx="2" fill="#fff" opacity="0.15" />
      <rect x="130" y="96" width="6" height="150" rx="3" fill="#000" opacity="0.06" />
      <SloganText lines={product.sloganLines} x={100} centerY={168} fill={color.textColor} fontSize={14} />
      <BrandMark y={246} fill={color.textColor} />
    </svg>
  )
}

/** Lightweight clear plastic bottle rendered with a translucent tint */
function PlasticBottle({ product, color }) {
  return (
    <svg viewBox="0 0 200 300" className="h-full w-auto" role="img" aria-label={`${product.name} in ${color.name}`}>
      <ellipse cx="100" cy="284" rx="50" ry="8" fill="#000" opacity="0.08" />
      {/* cap */}
      <rect x="80" y="16" width="40" height="26" rx="7" fill={color.hexDark} />
      {/* neck */}
      <rect x="86" y="40" width="28" height="18" fill={color.hexDark} opacity="0.35" />
      {/* translucent body */}
      <path
        d="M86 58 h28 c22 10 31 26 31 48 v122 a22 22 0 0 1 -22 22 h-46 a22 22 0 0 1 -22 -22 v-122 c0 -22 9 -38 31 -48 Z"
        fill={color.hex}
        fillOpacity="0.32"
        stroke={color.hexDark}
        strokeOpacity="0.55"
        strokeWidth="2.5"
      />
      {/* glassy highlight */}
      <rect x="64" y="112" width="9" height="112" rx="4.5" fill="#fff" opacity="0.4" />
      <SloganText lines={product.sloganLines} x={100} centerY={160} fill={color.textColor} />
      <BrandMark y={230} fill={color.textColor} />
    </svg>
  )
}

/** Classic neoprene stubby holder */
function StubbyHolder({ product, color }) {
  return (
    <svg viewBox="0 0 200 260" className="h-full w-auto" role="img" aria-label={`${product.name} in ${color.name}`}>
      <ellipse cx="100" cy="244" rx="62" ry="10" fill="#000" opacity="0.08" />
      {/* body */}
      <path
        d="M45 66 h110 v140 a24 24 0 0 1 -24 24 h-62 a24 24 0 0 1 -24 -24 Z"
        fill={color.hex}
        stroke={color.hexDark}
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* top rim and opening */}
      <ellipse cx="100" cy="66" rx="55" ry="14" fill={color.hexDark} />
      <ellipse cx="100" cy="66" rx="43" ry="10" fill="#1F2937" opacity="0.55" />
      {/* soft highlight */}
      <rect x="56" y="86" width="10" height="118" rx="5" fill="#fff" opacity="0.18" />
      <SloganText lines={product.sloganLines} x={100} centerY={140} fill={color.textColor} />
      <BrandMark y={204} fill={color.textColor} />
    </svg>
  )
}

export default function ProductImage({ product, color }) {
  const c = color ?? product.colors[0]
  if (product.type === 'metal') return <MetalBottle product={product} color={c} />
  if (product.type === 'plastic') return <PlasticBottle product={product} color={c} />
  return <StubbyHolder product={product} color={c} />
}
