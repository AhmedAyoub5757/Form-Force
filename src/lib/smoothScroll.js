const EASE = (progress) =>
  progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2

export function installSmoothScroll() {
  let animationFrame = 0

  const scrollToElement = (element) => {
    cancelAnimationFrame(animationFrame)

    const startY = window.scrollY
    const targetY = startY + element.getBoundingClientRect().top
    const distance = targetY - startY

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, targetY)
      return
    }

    const duration = Math.min(1400, Math.max(420, Math.abs(distance) * 0.65))
    let startTime

    const step = (time) => {
      if (startTime === undefined) startTime = time
      const progress = Math.min((time - startTime) / duration, 1)
      window.scrollTo(0, startY + distance * EASE(progress))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step)
      }
    }

    animationFrame = requestAnimationFrame(step)
  }

  const handleClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
    if (!anchor || anchor.target || anchor.hasAttribute('download')) return

    const destination = new URL(anchor.href, window.location.href)
    if (
      destination.origin !== window.location.origin ||
      destination.pathname !== window.location.pathname ||
      destination.search !== window.location.search ||
      !destination.hash
    ) {
      return
    }

    const element = document.getElementById(destination.hash.slice(1))
    if (!element) return

    event.preventDefault()
    if (window.location.hash !== destination.hash) {
      window.history.pushState(null, '', destination.hash)
    }
    scrollToElement(element)
  }

  const handlePopState = () => {
    if (!window.location.hash) return
    const element = document.getElementById(window.location.hash.slice(1))
    if (element) scrollToElement(element)
  }

  document.addEventListener('click', handleClick, true)
  window.addEventListener('popstate', handlePopState)

  return () => {
    cancelAnimationFrame(animationFrame)
    document.removeEventListener('click', handleClick, true)
    window.removeEventListener('popstate', handlePopState)
  }
}
