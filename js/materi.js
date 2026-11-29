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

  // ! Sidebar
  const $groupToggles = $('.group-label');
  const $sidebarGroups = $('.sidebar-group');
  const $sidebarLinks = $('.sidebar-link');

  $groupToggles.on('click', function () {
    const $parentGroup = $(this).closest('.sidebar-group');
    const isOpen = $parentGroup.hasClass('active');

    $sidebarGroups.removeClass('active');

    if (!isOpen) {
      $parentGroup.addClass('active');
    }
  });

  function setActiveSidebarItem(activeLink, activeGroup) {
    $sidebarLinks.each(function () {
      $(this).toggleClass('active', this === activeLink);
    });

    $sidebarGroups.removeClass('active');

    const $activeGroup = activeGroup
      ? $(activeGroup)
      : activeLink
        ? $(activeLink).closest('.sidebar-group')
        : $();

    $activeGroup.addClass('active');
  }

  function updateLightScrollSpy() {
    const $landmarks = $('.doc-title-section, .doc-section[id]');
    if (!$landmarks.length) {
      return;
    }

    const activationLine = $(window).scrollTop() + 140;
    let activeLandmark = $landmarks.get(0);

    $landmarks.each(function () {
      const offsetTop = $(this).offset()?.top;
      if (typeof offsetTop === 'number' && offsetTop <= activationLine) {
        activeLandmark = this;
      }
    });

    const $activeLandmark = $(activeLandmark);
    const isChapterTitle = $activeLandmark.hasClass('doc-title-section');
    const $activeSection = isChapterTitle
      ? $activeLandmark.closest('section').find('.doc-section[id]').first()
      : $activeLandmark;

    const sectionId = $activeSection.attr('id');
    const activeLink = sectionId
      ? $sidebarLinks
        .filter(function () {
          return $(this).attr('href') === `#${sectionId}`;
        })
        .get(0)
      : null;

    const activeGroup = activeLink
      ? $(activeLink).closest('.sidebar-group').get(0)
      : null;

    setActiveSidebarItem(isChapterTitle ? null : activeLink, activeGroup);
  }

  $sidebarLinks.on('click', function () {
    setActiveSidebarItem(this, null);
  });

  $(window).on('scroll', updateLightScrollSpy);
  $(window).on('resize', updateLightScrollSpy);
  // ! Sidebar End

  // ! Asynchronous File Loader
  function scrollToHashIfPresent() {
    const rawHash = window.location.hash;
    if (!rawHash || rawHash === '#') {
      return;
    }

    let $target = $();
    try {
      $target = $(rawHash);
    } catch {
      return;
    }

    if ($target.length) {
      const offsetTop = $target.offset()?.top;
      if (typeof offsetTop === 'number') {
        const scrollMarginTop = parseFloat($target.css('scroll-margin-top')) || 0;
        setTimeout(() => {
          $('html, body').animate(
            {
              scrollTop: Math.max(0, offsetTop - scrollMarginTop),
            },
            'slow'
          );
        }, 100);
      }
    }
  }

  const $includeTargets = $('[data-include]');
  const totalIncludes = $includeTargets.length;

  if (totalIncludes === 0) {
    updateLightScrollSpy();
    scrollToHashIfPresent();
  } else {
    let loadedCount = 0;

    $includeTargets.each(function () {
      const $element = $(this);
      const file = $element.attr('data-include');

      if (!file) {
        loadedCount++;
        if (loadedCount === totalIncludes) {
          updateLightScrollSpy();
          scrollToHashIfPresent();
        }
        return;
      }

      $element.load(file, function (response, status, xhr) {
        if (status !== 'success') {
          console.error(`Gagal memuat ${file}:`, xhr.status, xhr.statusText);
          $element
            .attr('role', 'alert')
            .html(
              '<p style="color: red; padding: 1rem;">Materi gagal dimuat. Silakan muat ulang halaman.</p>'
            );
        }

        loadedCount++;

        if (loadedCount === totalIncludes) {
          updateLightScrollSpy();
          scrollToHashIfPresent();
        }
      });
    });
  }
  // ! Asynchronous File Loader End
});