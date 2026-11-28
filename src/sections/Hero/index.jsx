const Hero = () => {
  return (
    <section className="md:h-120 lg:h-146.5 flex flex-col items-center md:flex-row rounded-2xl overflow-hidden bg-brand-beige">
      <img src="/heroImg.png" alt="hero img" className="md:hidden" />

      <div className="md:w-6/12 h-full shrink-0 p-4 md:py-8 flex flex-col justify-center gap-16">
        <div className="flex flex-col gap-6 lg:gap-10">
          <p className="text-xs lg:text-base font-semibold">
            THE EVERYDAY, ELEVATED
          </p>
          <h1 className="max-w-150 text-2xl md:text-4xl lg:text-6xl font-bold">
            Timeless Comfort, Modern Craft
          </h1>
          <p className="max-w-150 text-xs md:text-base lg:text-xl text-brand-slate font-semibold">
            Good design never goes out of style. Discover thoughtfully crafted
            footwear for wherever the day takes you.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <a
            href="/shop"
            className="w-full md:w-fit px-8 py-3 rounded-md text-center text-brand-white font-normal bg-brand-navy hover:bg-brand-navy-hover"
          >
            Shop Collection →
          </a>
          <p className="text-xs lg:text-base text-brand-slate">
            Thoughtfully made. Effortlessly worn.
          </p>
        </div>
      </div>

      <div className="w-6/12 h-full">
        <img
          src="/heroImg.png"
          alt="hero img"
          className="hidden md:block w-full h-full object-cover object-bottom"
        />
      </div>
    </section>
  );
};

export default Hero;
