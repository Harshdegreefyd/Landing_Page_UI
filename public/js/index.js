
    //student Carousel
    $("#student-slider").owlCarousel({
      //autoPlay: 5000, //Set AutoPlay to 5 seconds
      autoplay: true,
      //smartSpeed: 2000, // Default is 250
      items: 3, //Set Testimonial items
      loop: false,
      margin: 10,
      singleItem: true,
      touchDrag: true,
      mouseDrag: true,
      pagination: false,
      nav: false,
      dots: true,
      navText: ["<i class='fal fa-arrow-left'></i>", "<i class='fal fa-arrow-right'></i>"],
      responsiveClass: true,
      responsive: {
        0: {
          items: 1,
        },
        480: {
          items: 1,
        },
        568: {
          items: 1,
        },
        600: {
          items: 1,
        },
        667: {
          items: 2,
        },
        1000: {
          items: 3
        }
      }

    });
    $("#whyy-slider").owlCarousel({
      autoPlayTimeOut: 3000, //Set AutoPlay to 5 seconds
      autoplay: true,
      smartSpeed: 2000, // Default is 250
      items: 4, //Set Testimonial items
      loop: true,
      margin: 10,
      singleItem: true,
      touchDrag: true,
      mouseDrag: true,
      pagination: false,
      nav: false,
      dots: true,
      navText: ["<i class='fal fa-arrow-left'></i>", "<i class='fal fa-arrow-right'></i>"],
      responsiveClass: true,
      responsive: {
        0: {
          items: 2,
        },
        480: {
          items: 2,
        },
        568: {
          items: 2,
        },
        600: {
          items: 2,
        },
        667: {
          items: 3,
        },
        1000: {
          items: 4
        }
      }

    });
    //Client Carousel
    $("#client-slider").owlCarousel({
      //autoPlay: 5000, //Set AutoPlay to 5 seconds
      autoplay: true,
      //smartSpeed: 2000, // Default is 250
      items: 4, //Set Testimonial items
      loop: true,
      margin: 0,
      singleItem: true,
      touchDrag: true,
      mouseDrag: true,
      pagination: false,
      nav: true,
      dots: true,
      navText: ["<i class='fas fa-arrow-left'></i>", "<i class='fas fa-arrow-right'></i>"],
      responsiveClass: true,
      responsive: {
        0: {
          items: 2,
          nav: false,
        },
        480: {
          items: 2,
          nav: false,
        },
        568: {
          items: 2,
          nav: false,
        },
        600: {
          items: 2,
        },
        667: {
          items: 2,
        },
        1000: {
          items: 4
        }
      }

    });


    //Client Carousel
    $("#assured-slider").owlCarousel({
      //autoPlay: 5000, //Set AutoPlay to 5 seconds
      autoplay: false,
      //smartSpeed: 2000, // Default is 250
      items: 3, //Set Testimonial items
      loop: true,
      margin: 0,
      singleItem: true,
      touchDrag: true,
      mouseDrag: true,
      pagination: false,
      nav: true,
      dots: true,
      navText: ["<i class='fal fa-arrow-left'></i>", "<i class='fal fa-arrow-right'></i>"],
      responsiveClass: true,
      responsive: {
        0: {
          items: 1.1,
          nav: false,
        },
        480: {
          items: 1.1,
          nav: false,
        },
        568: {
          items: 1.1,
          nav: false,
        },
        600: {
          items: 1,
        },
        667: {
          items: 2,
        },
        1000: {
          items: 3
        }
      }

    });
    /* -------------------------------  
             WOW ANIMATED JS START
    /* ----------------------------- */

    // Elements Animation
    if ($('.wow').length) {
      var wow = new WOW(
        {
          boxClass: 'wow',      // animated element css class (default is wow)
          animateClass: 'animated', // animation css class (default is animated)
          offset: 0,          // distance to the element when triggering the animation (default is 0)
          mobile: true,       // trigger animations on mobile devices (default is true)
          live: true       // act on asynchronously loaded content (default is true)
        }
      );
      wow.init();
    }


    /* -------------------------------  
            INPUT PLACEHOLDER
    /* ----------------------------- */

    $('input,textarea').focus(function () {

      $(this).data('placeholder', $(this).attr('placeholder'))

        .attr('placeholder', '');

    }).blur(function () {

      $(this).attr('placeholder', $(this).data('placeholder'));

    });

    /* ---------------------    
            back-top
    /* --------------------- */

    if ($('#back-top').length) {

      var scrollTrigger = 100, // px

        backToTop = function () {

          var scrollTop = $(window).scrollTop();

          if (scrollTop > scrollTrigger) {

            $('#back-top').addClass('show');

          } else {

            $('#back-top').removeClass('show');

          }

        };

      backToTop();

      $(window).on('scroll', function () {

        backToTop();

      });

      $('#back-top').on('click', function (e) {

        e.preventDefault();

        $('html,body').animate({

          scrollTop: 0

        }, 700);

      });

    }

    /* ---------------------    
    
            STICKY NAV
    
    /* --------------------- */

    var stickyNavTop = $('#header').offset().top;
    var stickyNav = function () {
      var scrollTop = $(window).scrollTop();
      if (scrollTop > stickyNavTop) {

        $('#header').addClass('sticky');

      } else {

        $('#header').removeClass('sticky');

      }

    };

    stickyNav();



    $(window).scroll(function () {

      stickyNav();

    });

    $('a[href^="#applyBox"]').on('click', function (event) {
      var target = $(this.getAttribute('href'));
      if (target.length) {
        event.preventDefault();
        $('html, body').stop().animate({
          scrollTop: target.offset().top
        }, 1000);
      }
    });

    $(document).scroll(function () {
      var y = $(this).scrollTop();
      if (y > 600) {
        $('#sideNavi').fadeIn();
      } else {
        $('#sideNavi').fadeOut();
      }

    });    
    $(document).ready(function() {
    $('input[name="source_url"]').val(window.location.href);



    var urlParams = new URLSearchParams(window.location.search);
    $('input[name="utm_source"]').val(urlParams.get('utm_source'));
    $('input[name="utm_medium"]').val(urlParams.get('utm_medium'));
    $('input[name="utm_keyword"]').val(urlParams.get('utm_keyword'));
    $('input[name="utm_keyword_id"]').val(urlParams.get('utm_keyword_id'));
    $('input[name="utm_campaign"]').val(urlParams.get('utm_campaign'));
    $('input[name="utm_campaign_id"]').val(urlParams.get('utm_campaign_id'));
    $('input[name="utm_adgroup"]').val(urlParams.get('utm_adgroup'));
    $('input[name="utm_adgroup_id"]').val(urlParams.get('utm_adgroup_id'));
  });
    // $(document).ready(function () {
    //   const urlString = window.location.search;
    //   const urlParams = new URLSearchParams(urlString);
    //   const utmCamp_id = urlParams.get('utm_id')
    //   $('.utm_up').val(utmCamp_id);
    // });