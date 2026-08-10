const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 20);
});

function isLoggedIn() {
  return localStorage.getItem('sipspot_logged_in') === 'true';
}

function ensureExploreAccess(event) {
  if (isLoggedIn()) {
    return true;
  }

  event.preventDefault();
  window.location.href = 'login.html?next=explore.html';
  return false;
}

function onAuthSuccess() {
  localStorage.setItem('sipspot_logged_in', 'true');
  const params = new URLSearchParams(window.location.search);
  const next = params.get('next') || 'explore.html';
  window.location.href = next;
}

function ensurePageAccess() {
  if (window.location.pathname.endsWith('explore.html') && !isLoggedIn()) {
    window.location.href = 'login.html?next=explore.html';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  ensurePageAccess();
  if (window.location.pathname.endsWith('explore.html')) {
    initExplorePage();
  } else if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
    initHomePage();
  }
});

function initHomePage() {
  startIntroSequence();
  wireHomepageSearch();
}

function initExplorePage() {
  wireExploreSearch();
  renderCafeGallery(getSearchQuery());
}

function getSearchQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get('search')?.trim() || '';
}

function wireHomepageSearch() {
  const searchInput = document.getElementById('hero-search-input');
  const searchButton = document.getElementById('hero-search-button');
  if (!searchInput || !searchButton) return;

  const navigateWithQuery = () => {
    const query = searchInput.value.trim();
    const searchPath = query ? `explore.html?search=${encodeURIComponent(query)}` : 'explore.html';
    window.location.href = searchPath;
  };

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      navigateWithQuery();
    }
  });

  searchButton.addEventListener('click', () => {
    navigateWithQuery();
  });
}

function wireExploreSearch() {
  const searchInput = document.getElementById('explore-search-input');
  if (!searchInput) return;

  const initialQuery = getSearchQuery();
  searchInput.value = initialQuery;

  const updateResults = () => renderCafeGallery(searchInput.value);

  searchInput.addEventListener('input', updateResults);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      updateResults();
    }
  });
}

function startIntroSequence() {
  const intro = document.getElementById('intro-screen');
  if (!intro) return;

  document.body.classList.add('intro-active');

  const hideOverlay = () => {
    intro.classList.add('intro-hidden');

    const cleanup = () => {
      if (intro.parentElement) {
        intro.parentElement.removeChild(intro);
      }
      document.body.classList.remove('intro-active');
    };

    intro.addEventListener(
      'transitionend',
      () => {
        cleanup();
      },
      { once: true }
    );

    setTimeout(cleanup, 900);
  };

  setTimeout(hideOverlay, 4700);
}

// The explore listing uses the cafe name, vibe, and directions URL only.
const cafeLocations = [
  {
    name: 'Pepito',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Pepito+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pepito+Ahmedabad',
  },
  {
    name: 'Z27 Coffee Bar',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Z27+Coffee+Bar+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Z27+Coffee+Bar+Ahmedabad',
  },
  {
    name: 'Sly Granny',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Sly+Granny+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sly+Granny+Ahmedabad',
  },
  {
    name: 'Ares Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Ares+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ares+Cafe+Ahmedabad',
  },
  {
    name: 'Caffix - The Tech Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Caffix+The+Tech+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Caffix+The+Tech+Cafe+Ahmedabad',
  },
  {
    name: 'Bubblepop Café SBR',
    address: 'Sindhu Bhavan Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Bubblepop+Cafe+SBR+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bubblepop+Cafe+SBR+Ahmedabad',
  },
  {
    name: 'Taan Jhaam, Sindhu Bhavan Road',
    address: 'Sindhu Bhavan Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Taan+Jhaam+Sindhu+Bhavan+Road+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taan+Jhaam+Sindhu+Bhavan+Road+Ahmedabad',
  },
  {
    name: 'Gwalbhog SBR',
    address: 'Sindhu Bhavan Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Gwalbhog+SBR+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gwalbhog+SBR+Ahmedabad',
  },
  {
    name: '@Mango',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=%40Mango+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=%40Mango+Ahmedabad',
  },
  {
    name: 'Mi Casa Cafe and Resto',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Mi+Casa+Cafe+and+Resto+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mi+Casa+Cafe+and+Resto+Ahmedabad',
  },
  {
    name: 'Kaffa Coffee Roaster SBR',
    address: 'Sindhu Bhavan Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Kaffa+Coffee+Roaster+SBR+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kaffa+Coffee+Roaster+SBR+Ahmedabad',
  },
  {
    name: 'Banjara - Gourmet Dining',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Gourmet+Dining+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Gourmet+Dining+Ahmedabad',
  },
  {
    name: 'The Theory of Nine | Cafe in Ahmedabad',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=The+Theory+of+Nine+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Theory+of+Nine+Cafe+Ahmedabad',
  },
  {
    name: 'TRITON',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=TRITON+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=TRITON+Ahmedabad',
  },
  {
    name: 'K\'s Charcoal Ahmedabad',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=K%27s+Charcoal+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=K%27s+Charcoal+Ahmedabad',
  },
  {
    name: 'K\'s Verandah Ahmedabad',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=K%27s+Verandah+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=K%27s+Verandah+Ahmedabad',
  },
  {
    name: 'Table Tales - Sindhu Bhavan Road',
    address: 'Sindhu Bhavan Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Table+Tales+Sindhu+Bhavan+Road+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Table+Tales+Sindhu+Bhavan+Road+Ahmedabad',
  },
  {
    name: 'Kliya Cafe',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Kliya+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kliya+Cafe+Ahmedabad',
  },
  {
    name: 'Lithosphere',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Lithosphere+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Lithosphere+Ahmedabad',
  },
  {
    name: 'Pep House',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Pep+House+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pep+House+Ahmedabad',
  },
  {
    name: 'Xia Rooftop Bistro',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Xia+Rooftop+Bistro+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Xia+Rooftop+Bistro+Ahmedabad',
  },
  {
    name: 'ZOZI CAFE',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=ZOZI+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=ZOZI+Cafe+Ahmedabad',
  },
  {
    name: 'Amala',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Amala+Ahmedabad+Bodakdev',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Amala+Ahmedabad+Bodakdev',
  },
  {
    name: 'Under The Neem Trees',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Under+The+Neem+Trees+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Under+The+Neem+Trees+Ahmedabad',
  },
  {
    name: 'Gordhan Thal',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Gordhan+Thal+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gordhan+Thal+Ahmedabad',
  },
  {
    name: 'Mocha Bodakdev',
    address: 'Bodakdev, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Mocha+Bodakdev+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mocha+Bodakdev+Ahmedabad',
  },
  {
    name: 'Cafe Affogato',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Affogato+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Affogato+Ahmedabad',
  },
  {
    name: 'Monkey Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Monkey+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Monkey+Cafe+Ahmedabad',
  },
  {
    name: 'Cocoa Dramma',
    address: 'Vastrapur, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Cocoa+Dramma+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cocoa+Dramma+Ahmedabad',
  },
  {
    name: 'Amor Design Institute - Upri Manzil - The Rooftop Restro Cafe',
    address: 'Vastrapur, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Amor+Design+Institute+Upri+Manzil+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Amor+Design+Institute+Upri+Manzil+Ahmedabad',
  },
  {
    name: 'Sproute Cafe',
    address: 'Vastrapur, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Sproute+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sproute+Cafe+Ahmedabad',
  },
  {
    name: 'Roastery Cultür - The Coffee Company',
    address: 'Vastrapur, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Roastery+Culture+The+Coffee+Company+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Roastery+Culture+The+Coffee+Company+Ahmedabad',
  },
  {
    name: 'Kaffa Coffee Roasters',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Kaffa+Coffee+Roasters+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kaffa+Coffee+Roasters+Ahmedabad',
  },
  {
    name: 'Cafe Quibble by La Quench',
    address: 'University Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Quibble+by+La+Quench+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Quibble+by+La+Quench+Ahmedabad',
  },
  {
    name: 'The Mad House',
    address: 'University Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=The+Mad+House+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Mad+House+Ahmedabad',
  },
  {
    name: 'The Messy Door Cafe - HL College Road',
    address: 'HL College Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=The+Messy+Door+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Messy+Door+Cafe+Ahmedabad',
  },
  {
    name: 'Mocha CG Road',
    address: 'CG Road, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Mocha+CG+Road+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mocha+CG+Road+Ahmedabad',
  },
  {
    name: 'Coffee By Di Bella',
    address: 'Navrangpura, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Coffee+By+Di+Bella+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Coffee+By+Di+Bella+Ahmedabad',
  },
  {
    name: 'Unlocked Cafe',
    address: 'Navrangpura, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Unlocked+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Unlocked+Cafe+Ahmedabad',
  },
  {
    name: 'Tea Post',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Tea+Post+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tea+Post+Ahmedabad',
  },
  {
    name: 'Sandoitchi',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Sandoitchi+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sandoitchi+Ahmedabad',
  },
  {
    name: 'The Project Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=The+Project+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Project+Cafe+Ahmedabad',
  },
  {
    name: 'Mleko Specialty Coffee House and Bakery',
    address: 'Navrangpura, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Mleko+Specialty+Coffee+House+and+Bakery+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mleko+Specialty+Coffee+House+and+Bakery+Ahmedabad',
  },
  {
    name: 'La\' Patron Cafe',
    address: 'South Bopal, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=La+Patron+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=La+Patron+Cafe+Ahmedabad',
  },
  {
    name: 'Campanella - Rooftop Restro-Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Campanella+Rooftop+Restro+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Campanella+Rooftop+Restro+Cafe+Ahmedabad',
  },
  {
    name: 'Surkhi Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Surkhi+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Surkhi+Cafe+Ahmedabad',
  },
  {
    name: 'Cafe De Italiano',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+De+Italiano+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+De+Italiano+Ahmedabad',
  },
  {
    name: 'OOROO Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=OOROO+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=OOROO+Cafe+Ahmedabad',
  },
  {
    name: 'Sea Salt Cafe',
    address: 'Mumatpura, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Sea+Salt+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sea+Salt+Cafe+Ahmedabad',
  },
  {
    name: 'Cavo Restro Cafe',
    address: 'Mumatpura, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Cavo+Restro+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cavo+Restro+Cafe+Ahmedabad',
  },
  {
    name: 'The Orbis Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=The+Orbis+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Orbis+Cafe+Ahmedabad',
  },
  {
    name: 'Java+',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Java%2B+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Java%2B+Ahmedabad',
  },
  {
    name: 'Cafe Natarani',
    address: 'Usmanpura, Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Natarani+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Natarani+Ahmedabad',
  },
  {
    name: 'The Greenstraw House',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=The+Greenstraw+House+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Greenstraw+House+Ahmedabad',
  },
  {
    name: 'Zoca Cafe & Resto',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Zoca+Cafe+and+Resto+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Zoca+Cafe+and+Resto+Ahmedabad',
  },
  {
    name: 'PERQ - Progressive World Cuisine',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=PERQ+Progressive+World+Cuisine+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=PERQ+Progressive+World+Cuisine+Ahmedabad',
  },
  {
    name: 'Bellasen Fine Dine Restaurant & Cafe',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Bellasen+Fine+Dine+Restaurant+Cafe+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bellasen+Fine+Dine+Restaurant+Cafe+Ahmedabad',
  },
  {
    name: 'Star Coffee',
    address: 'Ahmedabad, Gujarat, India',
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    exploreUrl: 'https://www.google.com/maps/search/?api=1&query=Star+Coffee+Ahmedabad',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Star+Coffee+Ahmedabad',
  },
];

function renderCafeGallery(searchTerm = '') {
  const gallery = document.getElementById('cafe-gallery');
  if (!gallery) return;

  const query = searchTerm.trim().toLowerCase();
  const filteredCafes = query
    ? cafeLocations.filter((cafe) => {
        const searchText = `${cafe.name} ${cafe.address}`.toLowerCase();
        return query
          .split(/\s+/)
          .filter((term) => term.length)
          .every((term) => searchText.includes(term));
      })
    : cafeLocations;

  if (filteredCafes.length === 0) {
    gallery.innerHTML = `<div class="gallery-empty">No cafes found${query ? ` for "${escapeHtml(searchTerm)}"` : ''}.</div>`;
    return;
  }

  gallery.innerHTML = filteredCafes
    .map((cafe) => `
      <a href="${cafe.exploreUrl}" target="_blank" rel="noreferrer noopener" class="explore-card-link">
        <article class="explore-card">
          <div class="explore-card-copy">
            <span class="card-eyebrow">Cafe</span>
            <h3>${escapeHtml(cafe.name)}</h3>
            <p class="cafe-vibe">${escapeHtml(cafe.vibe || 'Curated coffeehouse with premium atmosphere and calm energy.')}</p>
          </div>
          <span class="button primary card-cta">Get Directions</span>
        </article>
      </a>
    `)
    .join('');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function continueWithGoogle() {
  const googleOAuthUrl = 'https://accounts.google.com/o/oauth2/v2/auth?'
    + 'client_id=YOUR_GOOGLE_CLIENT_ID&'
    + 'redirect_uri=https%3A%2F%2Fyour-site.com%2Fauth%2Fgoogle%2Fcallback&'
    + 'response_type=token&'
    + 'scope=openid%20email%20profile&'
    + 'prompt=select_account';

  window.location.href = googleOAuthUrl;
}

window.continueWithGoogle = continueWithGoogle;
