$(function () {
  // ! Navbar
  const $menuToggle = $('#menu-toggle');
  const $menuMobile = $('#menu-mobile');
  const $menuIcon = $('#menu-icon');

  if ($menuToggle.length && $menuMobile.length && $menuIcon.length) {
    const isMenuOpen = () => $menuMobile.hasClass('active');

    const setMenuOpen = (isOpen) => {
      const openState = Boolean(isOpen);
      $menuMobile.toggleClass('active', openState);
      $menuIcon.toggleClass('fa-bars', !openState).toggleClass('fa-xmark', openState);
      $menuToggle.attr('aria-expanded', String(openState));
    };

    setMenuOpen(isMenuOpen());

    $menuToggle.on('click', (event) => {
      event.stopPropagation();
      setMenuOpen(!isMenuOpen());
    });

    $menuMobile.on('click', (event) => {
      event.stopPropagation();
      if ($(event.target).closest('a').length) {
        setMenuOpen(false);
      }
    });

    $(document).on('click', (event) => {
      if (isMenuOpen() && !$(event.target).closest('#menu-mobile, #menu-toggle').length) {
        setMenuOpen(false);
      }
    });

    $(document).on('keydown', (event) => {
      if (event.key === 'Escape' && isMenuOpen()) {
        setMenuOpen(false);
        $menuToggle.trigger('focus');
      }
    });
  }
  // ! Navbar End
});