import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="status-page">
      <p className="status-page__index">404 / PAGE NOT FOUND</p>
      <h1 className="font-display uppercase text-ash text-6xl md:text-8xl leading-none">
        This path ends here.
      </h1>
      <Link className="status-page__link" to="/">
        Return to the home page <span aria-hidden="true">↗</span>
      </Link>
    </main>
  )
}
