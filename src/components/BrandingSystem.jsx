import { useState } from 'react'

// A compact style guide for Maya's own brand: logo, colours (click to copy) and type.
const COLORS = [
  ['Navy', '#334e6f'],
  ['Sky', '#7fa8c9'],
  ['Mist', '#b5cfe0'],
  ['Sand', '#f2e9da'],
]
const WEIGHTS = [[400, 'Regular'], [500, 'Medium'], [700, 'Bold'], [900, 'Black']]

function Swatch({ name, hex }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(hex).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200) })
  }
  return (
    <button onClick={copy} className="brand-swatch group text-left" aria-label={`Copy ${name} ${hex}`}>
      <span className="block w-full aspect-square rounded-xl border border-[rgba(51,78,111,0.12)]" style={{ background: hex }} />
      <span className="block font-lexend text-xs font-medium text-[#334e6f] mt-2">{name}</span>
      <span className="block font-lexend text-xs text-[rgba(51,78,111,0.6)] uppercase">{copied ? 'Copied' : hex}</span>
    </button>
  )
}

export default function BrandingSystem() {
  return (
    <section id="branding" className="bg-white w-full pb-14 md:pb-20 px-6 md:px-[74.5px]">
      <div data-reveal className="rounded-2xl bg-[#f7f2ea] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[1fr_1.3fr_1.2fr] gap-8 lg:gap-12 items-center">

        {/* Logo + intro */}
        <div className="flex flex-col gap-4">
          <p className="font-lexend text-xs font-medium tracking-[0.18em] uppercase text-[rgba(51,78,111,0.55)]">My brand</p>
          <div className="brand-logo w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-[0_6px_20px_-6px_rgba(51,78,111,0.35)]">
            <img src="/mw_logo_clean.png" alt="MW logo" className="w-[80%] h-auto" />
          </div>
          <p className="font-lexend text-sm md:text-base leading-relaxed text-[rgba(51,78,111,0.75)]">
            My own logo, colors and type, used across this whole site.
          </p>
        </div>

        {/* Colors */}
        <div>
          <p className="font-lexend text-sm font-bold text-[#334e6f] mb-3">Color <span className="font-normal text-[rgba(51,78,111,0.5)]">· click to copy</span></p>
          <div className="grid grid-cols-4 gap-3">
            {COLORS.map(([n, h]) => <Swatch key={h} name={n} hex={h} />)}
          </div>
        </div>

        {/* Type */}
        <div>
          <p className="font-lexend text-sm font-bold text-[#334e6f] mb-3">Type</p>
          <div className="flex items-end gap-5">
            <span className="font-lexend font-black text-[#334e6f] text-[72px] md:text-[88px] leading-[0.85]">Aa</span>
            <div className="flex flex-col gap-1 pb-1">
              {WEIGHTS.map(([w, n]) => (
                <span key={w} className="font-lexend text-sm text-[#334e6f]" style={{ fontWeight: w }}>Lexend {n}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
