document.addEventListener('DOMContentLoaded', () => {
  const navBarDesktop = document.getElementById('desktop');
  const navBarMobile = document.getElementById('mobile');

  function toggleNavigation() {
    console.log('Resolução atual: ', window.innerWidth);
    if (window.innerWidth <= 770) {
      navBarDesktop.style.display = 'none';
      navBarMobile.style.display = 'flex';
    } else {
      navBarDesktop.style.display = 'flex';
      navBarMobile.style.display = 'none';
    }
  }

  toggleNavigation();

  window.addEventListener('resize', toggleNavigation);
});

function registerAlpineData() {
  if (window.__alpineDataRegistered) return;
  window.__alpineDataRegistered = true;

  Alpine.data('dropdown', () => ({
    open: false,
    toggle() {
      this.open = !this.open;
    },
    close() {
      this.open = false;
    },
  }));

  Alpine.data('carousel', (total, base) => ({
    index: 0,
    total,
    base,

    next() {
      this.index = (this.index + 1) % this.total;
    },

    prev() {
      this.index = (this.index - 1 + this.total) % this.total;
    },
  }));
}

document.addEventListener('alpine:init', registerAlpineData);

if (window.Alpine) {
  registerAlpineData();
}
