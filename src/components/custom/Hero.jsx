import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/heroImage.jpg"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-right"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero Text */}
      <div className="flex h-full items-center px-8 md:px-28">
        <h1 className="md:text-black text-5xl text-white md:text-9xl font-bold leading-tight max-w-xl">
          Human awareness and universal knowledge
        </h1>
      </div>
    </section>
  );
}
