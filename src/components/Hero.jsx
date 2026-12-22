// The MW shapes, then a navy band that gives the art a clean bottom edge and says who Maya is.
export default function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#f2e9da]">
      <img
        src="/hero_bg.png"
        alt="The MW logo surrounded by playful blue shapes"
        draggable={false}
        className="w-full h-auto block hero-in"
      />
      <div className="hero-band relative -mt-[3px] bg-[#334e6f] px-6 md:px-[74.5px] py-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="font-lexend text-sm md:text-base font-medium text-[#b5cfe0]">Maya Walsh</p>
          <h1 className="font-lexend font-black text-white text-[32px] md:text-[48px] leading-none mt-1">UI/UX Designer</h1>
          <div className="font-lexend text-sm md:text-base text-white/75 leading-relaxed mt-3 max-w-xl">
            Senior at the University of Kansas, graduating May 2027. Recent UI/UX intern at Delta Dental of Missouri.
          </div>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a href="#work" className="font-lexend text-sm md:text-base font-medium bg-white text-[#334e6f] px-6 py-3 rounded-full hover:bg-[#f2e9da] transition-colors">
            See my work ↓
          </a>
          <a href="/maya-walsh-resume.pdf" target="_blank" rel="noopener noreferrer"
            className="font-lexend text-sm md:text-base font-medium text-white border border-white/60 px-6 py-3 rounded-full hover:bg-white/10 transition-colors">
            Resume
          </a>
        </div>
      </div>
    </section>
  )
}
