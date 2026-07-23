import image3 from "../assets/images/image3.jpeg";

export default function Hero() {
  return (
    <div className="relative h-[65vh] md:h-[85vh] w-full bg-gray-100 overflow-hidden">
      <img 
        src={image3} 
        alt="Browse our latest collection" 
        className="w-full h-full object-cover object-[50%_25%]"
      />
      <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white space-y-6 md:space-y-8 px-4">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-center drop-shadow-md leading-tight">
          Browse our latest<br className="hidden md:block" /> collection
        </h1>
        <button 
          onClick={() => document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-8 py-3 md:px-12 md:py-4 border border-white hover:bg-white hover:text-black transition-all duration-300 text-[10px] md:text-xs tracking-[0.2em] uppercase backdrop-blur-sm bg-black/10"
        >
          Shop all
        </button>
      </div>
    </div>
  );
}
