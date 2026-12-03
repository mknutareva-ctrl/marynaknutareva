import { Button } from "@/components/Button";
import { RoleChip } from "@/components/RoleChip";

/**
 * Секція «Про мене» (`#about`): картка із заголовком і текстом.
 * Від 1024 заголовок зліва, текст справа; нижче заголовок, під ним текст.
 * Не використовує `Section`, бо той ставить заголовок над вмістом, а тут він у колонці.
 */
export function About() {
  return (
    <section id="about" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-card border border-line bg-surface p-6 md:p-8 lg:flex-row lg:gap-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-16 -right-16 size-glow rounded-full bg-glow blur-glow" />
            <div className="absolute top-8 -left-16 size-glow rounded-full bg-glow opacity-50 blur-glow" />
          </div>
          <div className="relative flex flex-col items-start gap-4 lg:w-1/3 lg:shrink-0">
            <RoleChip>Знайомство</RoleChip>
            <h2 className="text-heading">Про мене</h2>
          </div>
          <div className="relative flex flex-col items-start gap-6 lg:flex-1">
            <p className="text-body">
              Я Марина, UX/UI-дизайнерка. Проєктую структуру й дизайн сайтів для експертів і
              нішевих брендів: від дослідження конкурентів і вайєрфреймів до UI та передачі в
              розробку. До дизайну працювала в маркетингу й тестуванні, тому дивлюся на сайт і з
              боку бізнесу, і з боку того, як ним користуються.
            </p>
            <Button href="#about" variant="link">
              Детальніше про мене →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
