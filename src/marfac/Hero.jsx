



import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section className="relative h-[600px] overflow-hidden bg-sky-900 sm:h-[700px] lg:h-[885px]">
      {/* Replace with your own water image */}
      <img
        src="https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=1920&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* blue overlay + white fade at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-950/85 via-sky-800/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent lg:h-52" />

      <Navbar />

      <div className="relative z-10 flex h-full items-start justify-center px-6 pt-44 text-center sm:pt-52 lg:pt-[260px]">
        <h1 className="max-w-[1600px] text-4xl font-semibold leading-[1.25] text-white sm:text-6xl lg:text-[80px] lg:leading-[1.3]">
          <span className="text-amber-400">Engineering</span> the Foundations of Sustainable{" "}
          <span className="text-amber-400">Growth</span>
        </h1>
      </div>
    </section>
  );
}