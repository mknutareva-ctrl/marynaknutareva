import Image from "next/image";
import portrait from "@/assets/hero-portrait.jpg";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { RoleChip } from "@/components/RoleChip";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Services } from "@/components/sections/Services";
import { Works } from "@/components/sections/Works";

// Окремих сторінок ще немає, тому пункти ведуть на якорі секцій цієї сторінки.
const navItems = [
  { label: "Роботи", href: "#works" },
  { label: "Послуги", href: "#services" },
  { label: "Про мене", href: "#about" },
  { label: "Контакти", href: "#contact" },
];

export default function Home() {
  return (
    <>
      <Header name="Maryna Knutareva" items={navItems} />
      <main className="flex flex-col gap-section bg-canvas font-sans text-ink">
        <section id="hero" className="relative overflow-hidden px-4 md:px-8 lg:px-page-x bg-canvas font-sans text-ink">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-16 -left-20 size-glow rounded-full bg-glow blur-glow" />
            <div className="absolute bottom-16 left-1/3 size-glow rounded-full bg-glow blur-glow" />
            <div className="absolute top-16 right-0 size-glow rounded-full bg-glow blur-glow" />
          </div>
          <div className="relative mx-auto flex max-w-page flex-col gap-8 py-8 lg:flex-row lg:gap-6 lg:py-page-x">
            <div className="flex flex-1 flex-col gap-16">
              <div className="flex flex-col items-start gap-6">
                <RoleChip>UX/UI-дизайнерка</RoleChip>
                <h1 className="text-heading lg:text-display-sm xl:text-display">
                  Проєктую структуру та дизайн сайтів для експертів і нішевих брендів
                </h1>
              </div>
              <p className="text-lead">
                Від дослідження конкурентів і вайєрфреймів до UI і передачі в розробку
              </p>
              <div className="grid grid-cols-1 gap-4 md:flex md:flex-wrap">
                <Button href="#works" size="lg" className="w-full md:w-auto">
                  Дивитись роботи
                </Button>
                <Button href="#contact" variant="secondary" size="lg" className="w-full md:w-auto">
                  Написати
                </Button>
              </div>
            </div>
            <div className="relative aspect-portrait w-full overflow-hidden rounded-card bg-surface shadow-card lg:w-5/12 lg:shrink-0 lg:self-start">
              <Image
                src={portrait}
                alt="Акварельний портрет Марини Кнутарєвої"
                fill
                priority
                sizes="(min-width: 1024px) 526px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
        <Works />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
