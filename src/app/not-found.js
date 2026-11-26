export const metadata = { title: 'Page not found | Vinyas Elegance' };

export default function NotFound() {
  return (
    <section className="booking" id="top" style={{ minHeight: '100svh', display: 'flex', alignItems: 'center' }}>
      <span className="booking__ghost" aria-hidden="true">Elegance</span>
      <div className="container">
        <p className="eyebrow eyebrow--light">404</p>
        <h1 className="booking__title" tabIndex={-1}>This page isn’t here.</h1>
        <a className="btn btn--light" href="/">Back to home</a>
      </div>
    </section>
  );
}
