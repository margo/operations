// When someone arrives from a search result, open the collapsed sections
// that contain the highlighted search term so they can see it straight away.
export function onRouteDidUpdate({location}) {
  if (typeof window === 'undefined' || !location.search.includes('_highlight=')) return;
  setTimeout(() => {
    document.querySelectorAll('details').forEach((d) => {
      if (!d.open && d.querySelector('mark')) {
        const s = d.querySelector(':scope > summary');
        if (s) s.click();
      }
    });
  }, 600);
}
