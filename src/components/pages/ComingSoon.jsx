import { Link } from 'react-router-dom'

export default function ComingSoon() {
  return (
    <main className="status-page">
      <p className="status-page__index">STUDIO / IN PROGRESS</p>
      <h1 className="font-display uppercase text-ash text-6xl md:text-8xl leading-none">
        A new chapter is taking shape.
      </h1>
      <p className="max-w-md text-ash/60 leading-relaxed">
        This destination is not open yet. Return to the home page to explore the
        training floor.
      </p>
      <Link className="status-page__link" to="/">
        Return to the home page <span aria-hidden="true">↗</span>
      </Link>
    </main>
  )
}
