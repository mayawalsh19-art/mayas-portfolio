// Shown at the bottom of every case study: a big link to the next project, so viewers keep browsing.
// FeaturedWork decides the order (the same order as the home page) and passes this in as `next`.
export default function NextProject({ title, desc, onOpen, onClose }) {
  return (
    <div className="font-lexend bg-[#f2e9da] text-[#334e6f]">
      <button onClick={onOpen} className="next-project group w-full text-left cursor-pointer">
        <div className="cs-container py-14 md:py-20">
          <div className="text-sm font-medium text-[rgba(51,78,111,0.6)]">Next project</div>
          <div className="flex items-center justify-between gap-6 mt-2">
            <h2 className="font-black text-[34px] md:text-[56px] leading-none">{title}</h2>
            <span aria-hidden="true" className="next-arrow text-[34px] md:text-[56px] leading-none">→</span>
          </div>
          {desc && <div className="text-base md:text-lg leading-relaxed text-[rgba(51,78,111,0.75)] mt-4 cs-solo">{desc}</div>}
        </div>
      </button>
      <div className="cs-container pb-10 flex justify-between items-center gap-4 border-t border-[rgba(51,78,111,0.15)] pt-6">
        <button onClick={onClose} className="text-sm hover:opacity-60 transition-opacity">← All work</button>
        <span className="text-sm text-[rgba(51,78,111,0.6)]">Maya Walsh · bymayawalsh.design</span>
      </div>
    </div>
  )
}
