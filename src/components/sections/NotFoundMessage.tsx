/** Вміст сторінки 404, спільний для `global-not-found.tsx` і `en/not-found.tsx`. */
export function NotFoundMessage() {
  return (
    <section className="flex flex-col items-center gap-4 px-4 py-section text-center">
      <h1 className="text-heading">404</h1>
      <p className="text-body">This page could not be found.</p>
    </section>
  );
}
