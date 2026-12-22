import { smoothLink } from '../smoothScroll'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 bg-white flex items-center justify-between px-6 h-[68px] shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      {/* Logo */}
      <a href="#home" onClick={smoothLink('home')} className="flex items-center gap-3">
        <div className="shrink-0 h-10 w-10 rounded-full bg-white overflow-hidden flex items-center justify-center">
          <img src="/mw_logo_clean.png" alt="MW" className="w-full h-full object-contain p-1" />
        </div>
        <span className="font-lexend font-bold text-[#334e6f] text-xl hidden md:block">Maya Walsh</span>
      </a>
      {/* Desktop links */}
      <div className="hidden md:flex gap-6 items-center">
        {['Work', 'About', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={smoothLink(l.toLowerCase())} className="font-lexend text-[#334e6f] text-sm tracking-[-0.01em] hover:opacity-70 transition-opacity">{l}</a>
        ))}
        <a href="/maya-walsh-resume.pdf" target="_blank" rel="noopener noreferrer"
          className="font-lexend text-sm font-medium text-white bg-[#334e6f] px-4 py-2 rounded-full hover:bg-[#25405f] transition-colors">Resume</a>
      </div>
      {/* Mobile links */}
      <div className="flex md:hidden gap-4 items-center">
        {['Work', 'About', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={smoothLink(l.toLowerCase())} className="font-lexend font-medium text-[#334e6f] text-xs tracking-[-0.02em]">{l}</a>
        ))}
        <a href="/maya-walsh-resume.pdf" target="_blank" rel="noopener noreferrer"
          className="font-lexend font-medium text-xs text-white bg-[#334e6f] px-3 py-1.5 rounded-full">Resume</a>
      </div>
    </nav>
  )
}
