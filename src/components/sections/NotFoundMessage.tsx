import { IntroAnimation } from "@/components/motion/IntroAnimation";
/** Вміст сторінки 404, спільний для `global-not-found.tsx` і `en/not-found.tsx`. */
export function NotFoundMessage() {
  return (
    <IntroAnimation>
      <section className="flex flex-col items-center gap-4 px-4 py-section text-center">
        <h1 data-intro="title" className="text-heading">404</h1>
        <p data-intro="item" className="text-body">This page could not be found.</p>
      </section>
    </IntroAnimation>
  );
}
