export const portfolioDestinations = {
  video: { queryKey: 'videoCategory', sectionId: 'video-portfolio' },
  photo: { queryKey: 'photoCategory', sectionId: 'photo-portfolio' },
};

export const portfolioNavigationEvent = 'portfolio:navigate';

export function getPortfolioHref(portfolio, category) {
  const destination = portfolioDestinations[portfolio];
  if (!destination) return '#creations';
  const url = new URL(window.location.href);
  if (category === 'All') url.searchParams.delete(destination.queryKey);
  else url.searchParams.set(destination.queryKey, category);
  url.hash = destination.sectionId;
  return `${url.pathname}${url.search}${url.hash}`;
}

// Keep a real href for new tabs, copied links, and browser history.
export function navigateToPortfolio(event, portfolio, category) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const destination = portfolioDestinations[portfolio];
  if (!destination) return;
  event.preventDefault();
  const href = getPortfolioHref(portfolio, category);
  if (`${location.pathname}${location.search}${location.hash}` !== href) window.history.pushState(null, '', href);
  window.dispatchEvent(new Event(portfolioNavigationEvent));
  // Let the filtered grid commit before measuring and scrolling its section.
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
    const target = document.getElementById(destination.sectionId);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }));
}
