const paragraphs = [
  `Hi, I'm Maya Walsh, a UI/UX designer from St. Louis. I'm studying UI/UX Design with a minor in Business at the University of Kansas, and I graduate in May 2027.`,
  `This past summer I was a UI/UX intern at Delta Dental of Missouri, where I redesigned their dental portals and delivered a full style sheet for the company. In school I've designed and built multiplayer web apps, a Chrome extension, a card game with a phone scorekeeper, and an interactive installation, and I test my work with real people early and often.`,
  `Years as a baker, barista and server taught me to notice what people actually need. I love working on teams, and I use AI tools like Claude and Figma's AI features to get from an idea to something people can try, fast.`,
]

export default function AboutMe() {
  return (
    <section id="about" className="bg-white w-full py-14 md:py-24">
      <div className="px-6 md:px-16 lg:px-24 grid grid-cols-1 md:grid-cols-[minmax(0,340px)_1fr] gap-10 md:gap-16 items-center">
        <img data-reveal src="/about/maya-walsh-portrait.webp" alt="Maya Walsh"
          className="w-full max-w-[300px] md:max-w-none mx-auto aspect-[4/5] object-cover object-top rounded-2xl shadow-[0_10px_30px_-8px_rgba(51,78,111,0.3)]" />
        <div>
          <h2 data-reveal className="font-lexend font-black text-[#334e6f] text-[30px] md:text-[48px] leading-none mb-8">
            About Me
          </h2>
          <div className="flex flex-col gap-5 md:gap-6">
            {paragraphs.map((p, i) => (
              <p key={i} data-reveal style={{ '--d': `${(i + 1) * 110}ms` }} className="font-lexend text-base md:text-[18px] leading-relaxed text-[rgba(51,78,111,0.8)]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
