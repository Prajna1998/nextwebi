
$(document).ready(function () {
//HEADER
  var c_Index = 0;
  var $slider_head = $('#head_slide');
  var $slides_head = $slider_head.find('.content');
  var slide_Count = $slides_head.length;

  var $moveleft = $('.moveleft');
  var $moveright = $('.moveright');
  var $dots_block = $('#headerdots');
  var $dot_n = $dots_block.children('.dot'); //new

  // Create dots
  for (var i = 0; i < slide_Count; i++) {
     $(this).attr('data-index', i);
  }


  $dot_n.eq(0).addClass('active');

  function update_Arrow() {
    if (c_Index === 0) {
      $moveleft.css({ 'pointer-events': 'none', 'opacity': '0.2' });
    } else {
      $moveleft.css({ 'pointer-events': 'auto', 'opacity': '1' });
    }

    if (c_Index === slide_Count - 1) {
      $moveright.css({ 'pointer-events': 'none', 'opacity': '0.2' });
    } else {
      $moveright.css({ 'pointer-events': 'auto', 'opacity': '1' });
    }
  }

  function moveSlide(index) {
    c_Index = index;
    var offset = -index * 100 + '%';
    $('.inner').css('border-radius','20px');
    $slider_head.css('transform', 'translateX(' + offset + ')');
    $dot_n.removeClass('active');
    $dot_n.eq(index).addClass('active');
    update_Arrow();
  }

  $moveright.click(function () {
    if (c_Index < slide_Count - 1) {
      moveSlide(c_Index + 1);
    }
  });

  $moveleft.click(function () {
    if (c_Index > 0) {
      moveSlide(c_Index - 1);
    }
  });

  $dot_n.click(function () {
    var index = $(this).data('index');
    moveSlide(index);
  });

  // Initial check
  update_Arrow();


  //INFO second SLIDER
  var currentIndex = 0;
  var $slider = $('#slider');
  var $slides = $slider.find('.slide');
  var slideCount = $slides.length;

  var $prev = $('.prev');
  var $next = $('.next');
  var $dotsContainer = $('#groupdots');
  var $dots = $dotsContainer.children('.dot');

  // Create dots
  for (var i = 0; i < slideCount; i++) {
    $(this).attr('data-index', i);
  }

  //var $dots = $dotsContainer.find('span');
  $dots.eq(0).addClass('active');


  function updateArrows() {
    if (currentIndex === 0) {
      $prev.css({ 'pointer-events': 'none', 'opacity': '0.2' });
    } else {
      $prev.css({ 'pointer-events': 'auto', 'opacity': '1' });
    }

    if (currentIndex === slideCount - 1) {
      $next.css({ 'pointer-events': 'none', 'opacity': '0.2' });
    } else {
      $next.css({ 'pointer-events': 'auto', 'opacity': '1' });
    }
  }

  function goToSlide(index) {
    currentIndex = index;
    var offset = -index * 100 + '%';
    $slider.css('transform', 'translateX(' + offset + ')');
    $dots.removeClass('active');
    $dots.eq(index).addClass('active');
    updateArrows();
  }

  $next.click(function () {
    if (currentIndex < slideCount - 1) {
      goToSlide(currentIndex + 1);
    }
  });

  $prev.click(function () {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  });

  $dots.click(function () {
    var index = $(this).data('index');
    goToSlide(index);
  });

  updateArrows();

  //TESTIMONIALS
  var currIndex = 0;
  var $slider2 = $('#testimonial');
  var $slides2 = $slider2.find('.inner');
  var slideCount2 = $slides2.length;

  var $prev2 = $('.slide-left');
  var $next2 = $('.slide-right');
  var $dotsHolder = $('#dotlist');
  var $dotLine = $dotsHolder.children('.dot'); //new

  // Create dots
  for (var i = 0; i < slideCount2; i++) {
     $(this).attr('data-index', i);//$dotsHolder.append('<span data-index="' + i + '"></span>');
  }

  //var $dotLine = $dotsHolder.find('span');
  $dotLine.eq(0).addClass('active');

  function updateNav() {
    if (currIndex === 0) {
      $prev2.css({ 'pointer-events': 'none', 'opacity': '0.2' });
    } else {
      $prev2.css({ 'pointer-events': 'auto', 'opacity': '1' });
    }

    if (currIndex === slideCount2 - 1) {
      $next2.css({ 'pointer-events': 'none', 'opacity': '0.2' });
    } else {
      $next2.css({ 'pointer-events': 'auto', 'opacity': '1' });
    }
  }

  function goToSlide2(index) {
    currIndex = index;
    var offset = -index * 100 + '%';
    $('.inner').css('border-radius','20px');
    $slider2.css('transform', 'translateX(' + offset + ')');
    $dotLine.removeClass('active');
    $dotLine.eq(index).addClass('active');
    updateNav();
  }

  $next2.click(function () {
    if (currIndex < slideCount2 - 1) {
      goToSlide2(currIndex + 1);
    }
  });

  $prev2.click(function () {
    if (currIndex > 0) {
      goToSlide2(currIndex - 1);
    }
  });

  $dotLine.click(function () {
    var index = $(this).data('index');
    goToSlide2(index);
  });

  // Initial check
  updateNav();

  
    $('#open-menu').click(function() {
      $('#mobile-menu').addClass('show');
      $('.mobile-menu-icon').addClass('hide');
      $('.header-block .content').css('z-index','0');
    });

    $('#close-menu').click(function() {
      $('#mobile-menu').removeClass('show');
      $('.mobile-menu-icon').removeClass('hide');
     $('.header-block .content').css('z-index','0');
    });


    $('.faq-question').click(function () {
      const $faqItem = $(this).closest('.faq-item');

      $('.faq-answer').slideUp();
      $('.faq-question').removeClass('faq-question-open');
      $('.faq-question').removeClass('icon-right-open-big');
      $('.faq-question').addClass('icon-down-open-big');
      $(this).addClass('icon-down-open-big');
      $(this).removeClass('icon-right-open-big');
      $faqItem.removeClass('show');

      if ($faqItem.find('.faq-answer').is(':hidden')) {
        $(this).addClass('faq-question-open');
         $(this).removeClass('icon-down-open-big');
          $(this).addClass('icon-right-open-big');
        $faqItem.addClass('show');
        $faqItem.find('.faq-answer').slideDown();
      }
    });


    $('.clients').slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      arrows: false,
      dots: false,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 4
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 3
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 2
          }
        }
      ]
    });

    $('.team-box-container h3').click(function () {
    var $infoBox = $(this).closest('.info-box');
    var $ul = $infoBox.find('ul');

    if ($infoBox.hasClass('open')) {

      $ul.slideUp();
      $infoBox.removeClass('open');
      $(this).removeClass('icon-down-open-1').addClass('icon-right-open-1');
    } else {
 
      $ul.slideDown();
      $infoBox.addClass('open');
      $(this).removeClass('icon-right-open-1').addClass('icon-down-open-1');

      $infoBox.siblings('.info-box.open').each(function () {
        $(this).removeClass('open')
               .find('ul').slideUp();
        $(this).find('h3').removeClass('icon-down-open-1').addClass('icon-right-open-1');
      });
    }
  });


  $('.program-btn').click(function () {
    $('.program-btn').removeClass('active');
    $(this).addClass('active');

    var target = $(this).data('target');
    $('.img-block').hide();
    $('.' + target).show();
  });
});