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

  // ! FAQ Accordion
  const $faqItems = $('.faq-item');

  $faqItems.each(function () {
    const $item = $(this);
    const $question = $item.find('.faq-question');
    $question.attr('aria-expanded', String($item.hasClass('active')));
  });

  $('.faq-question').on('click', function () {
    const $question = $(this);
    const $faqItem = $question.closest('.faq-item');
    if (!$faqItem.length) {
      return;
    }

    const $faqAnswer = $faqItem.find('.faq-answer');
    const willOpen = !$faqItem.hasClass('active');

    $faqItems.not($faqItem).each(function () {
      const $otherItem = $(this);
      $otherItem.removeClass('active');
      $otherItem.find('.faq-question').attr('aria-expanded', 'false');
      $otherItem.find('.faq-answer').css('max-height', '');
    });

    $faqItem.toggleClass('active', willOpen);
    $question.attr('aria-expanded', String(willOpen));

    if ($faqAnswer.length) {
      if (willOpen) {
        $faqAnswer.css('max-height', `${$faqAnswer[0].scrollHeight}px`);
      } else {
        $faqAnswer.css('max-height', '');
      }
    }
  });

  $(window).on('resize', function () {
    $('.faq-item.active').each(function () {
      const $answer = $(this).find('.faq-answer');
      if ($answer.length) {
        $answer.css('max-height', `${$answer[0].scrollHeight}px`);
      }
    });
  });
  // ! FAQ Accordion End
});