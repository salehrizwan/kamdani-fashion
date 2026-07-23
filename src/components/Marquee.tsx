export default function Marquee() {
  const text = "Made and Designed With Care In Australia";
  // Duplicate enough times to fill ultra-wide screens twice over for smooth looping
  const items = Array(12).fill(text);

  return (
    <div className="bg-black text-white py-3 overflow-hidden whitespace-nowrap flex">
      <div className="animate-marquee flex space-x-8 text-xs md:text-[13px] tracking-wider font-light">
        {items.map((item, i) => (
          <span key={i} className="inline-block px-4">{item}</span>
        ))}
      </div>
      {/* Duplicate block for seamless scrolling */}
      <div className="animate-marquee flex space-x-8 text-xs md:text-[13px] tracking-wider font-light" aria-hidden="true">
        {items.map((item, i) => (
          <span key={i} className="inline-block px-4">{item}</span>
        ))}
      </div>
    </div>
  );
}
