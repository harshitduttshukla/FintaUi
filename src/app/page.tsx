import { Container } from "@/componets/container";
import Hero from "@/componets/hero";
import Navbar from "@/componets/navbar";
import Image from "next/image";


export default function Home() {
  return (
  <div className="  h-screen relative bg-blue-50 [background:radial-gradient(125%_100%_at_50%_0%,_#FFF_6.32%,_#E0F0FF_29.28%,_#E7EFFD_68.68%,_#FFF_100%)]">

    <div className="max-w-5xl mx-auto absolute inset-0 h-full w-full">
      <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent" />
      <div className="absolute inset-y-0 right-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent" />
    </div>
    <Container >
      <Navbar/>
      <Hero/>
    </Container>
      <div className="relative w-full">
  {/* Gradient overlay line (decorative line at the top or overlay effect) */}
  <div
    className="h-px w-full absolute inset-x-0 bg-gradient-to-r 
               from-neutral-300/50 via-neutral-200 to-transparent 
               pointer-events-none z-0"
  />

  {/* Image container */}
  <div className="max-w-5xl mx-auto p-4">
    <Image
      src="/banner.webp"
      alt="banner image"
      width={1000}
      height={1000}
      className="rounded-xl w-full object-cover object-left-top
                 border border-neutral-200 shadow-md 
                 mask-b-from-0% mask-b-to-100%"
    />
      </div>
    </div>

  </div>
  );
}
