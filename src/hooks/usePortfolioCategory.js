import { useCallback, useEffect, useState } from 'react';
import { portfolioDestinations, portfolioNavigationEvent } from '../lib/portfolioNavigation';

export default function usePortfolioCategory(portfolio, categories) {
  const { queryKey, sectionId } = portfolioDestinations[portfolio];
  const readCategory = useCallback(() => {
    const value = new URLSearchParams(window.location.search).get(queryKey);
    return categories.includes(value) ? value : 'All';
  }, [categories, queryKey]);
  const [category, setCategory] = useState(readCategory);

  useEffect(() => {
    const sync = () => setCategory(readCategory());
    window.addEventListener('popstate', sync);
    window.addEventListener(portfolioNavigationEvent, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(portfolioNavigationEvent, sync);
    };
  }, [readCategory]);

  function selectCategory(nextCategory) {
    const value = categories.includes(nextCategory) ? nextCategory : 'All';
    const url = new URL(window.location.href);
    if (value === 'All') url.searchParams.delete(queryKey);
    else url.searchParams.set(queryKey, value);
    url.hash = sectionId;
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    setCategory(value);
    window.dispatchEvent(new Event(portfolioNavigationEvent));
  }

  return [category, selectCategory];
}
