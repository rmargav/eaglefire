$(document).ready(function(){

    (function($) {
        "use strict";

        /*------------------------------
        Fixed Navbar Height Sync (keeps content & sticky filter bar aligned)
        ------------------------------*/
        var headerEl = document.getElementById('header2');
        var stickyBarEl = document.getElementById('stickyFilterBar');
        var navCollapseEl = document.getElementById('mainNav2');
        var syncHeaderOffset = function() {
            if (!headerEl) return;
            if (navCollapseEl && navCollapseEl.classList.contains('in')) return;
            var h = headerEl.offsetHeight;
            if (h > 0) {
                document.body.style.paddingTop = h + 'px';
                if (stickyBarEl) {
                    stickyBarEl.style.top = (window.innerWidth <= 767 ? 0 : h) + 'px';
                }
            }
        };
        syncHeaderOffset();
        window.addEventListener('resize', syncHeaderOffset);

    /*------------------------------
    Go Top & Floating Scroll-to-Top Button
    ------------------------------*/
        $('a[href="#top"]').on('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        });

        var scrollTopBtn = document.getElementById('scrollTopBtn');
        if (scrollTopBtn) {
            var scrollTicking = false;
            var updateScrollTopBtn = function() {
                if (window.scrollY > 240) {
                    scrollTopBtn.classList.add('is-visible');
                } else {
                    scrollTopBtn.classList.remove('is-visible');
                }
                scrollTicking = false;
            };
            window.addEventListener('scroll', function() {
                if (!scrollTicking) {
                    window.requestAnimationFrame(updateScrollTopBtn);
                    scrollTicking = true;
                }
            }, { passive: true });
            updateScrollTopBtn();

            scrollTopBtn.addEventListener('click', function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

    /*------------------------------
    Shortcodes
    ------------------------------*/
        if ($('span[data-toggle="tooltip"]').length) {
            $('span[data-toggle="tooltip"]').tooltip();
            $('span[data-toggle="tooltip"][data-placement="top"]').tooltip('show');
        }

    /*------------------------------
    Search Filter
    ------------------------------*/
        $('.searchFilters .dropdown-menu').find('a').click(function(e) {
            e.preventDefault();
            var param = $(this).attr("href").replace("#","");
            var concept = $(this).text();
            $('.searchFilters span#searchFilterValue').text(concept);
            $('.input-group #search_param').val(param);
        });

    /*------------------------------
    Partner And Testimonial
    ------------------------------*/
        $('.ptTabNavs').on('click','.prevTab', function(){
          $('.ptTab_nav > .active').prev('li').find('a').trigger('click');
        });

        $('.ptTabNavs').on('click','.nextTab', function(){
          $('.ptTab_nav > .active').next('li').find('a').trigger('click');
        });

    /*------------------------------
    Gallery Slider
    ------------------------------*/
        if ($('.featureCats').length) {
            $('.featureCats').owlCarousel({
                loop:true,
                margin:0,
                responsiveClass:true,
                nav: true,
                navText: [ '<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>' ],
                autoplay: false,
                responsive:{
                    0:{ items:1, nav:true },
                    600:{ items:2, nav:true },
                    1000:{ items:4, nav:true }
                }
            });
        }

    /*----------------------------------------------------*/
    /*  Lightweight Counter Animation (IntersectionObserver - runs once on view)
    /*----------------------------------------------------*/
        var counters = document.querySelectorAll('.counter');
        if (counters.length) {
            var formatNumber = function(val, useComma) {
                return useComma ? val.toLocaleString('en-US') : String(val);
            };
            var animateCounter = function(el) {
                if (el.dataset.counted === '1') return;
                el.dataset.counted = '1';
                var rawTarget = el.getAttribute('data-target') || el.textContent;
                var target = parseInt(String(rawTarget).replace(/,/g, ''), 10);
                if (isNaN(target)) return;
                var useComma = target >= 1000;
                var duration = 1600;
                var startTime = null;
                var step = function(ts) {
                    if (!startTime) startTime = ts;
                    var linear = Math.min((ts - startTime) / duration, 1);
                    var eased = 1 - Math.pow(1 - linear, 3);
                    var current = Math.round(eased * target);
                    el.textContent = formatNumber(current, useComma);
                    if (linear < 1) {
                        window.requestAnimationFrame(step);
                    } else {
                        el.textContent = formatNumber(target, useComma);
                    }
                };
                window.requestAnimationFrame(step);
            };
            if ('IntersectionObserver' in window) {
                var io = new IntersectionObserver(function(entries) {
                    entries.forEach(function(entry) {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                            io.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.35 });
                counters.forEach(function(c) { io.observe(c); });
            } else {
                counters.forEach(animateCounter);
            }
        }

    /*----------------------------------------------------*/
    /*  About Us - Dynamic History Timeline Image Switcher
    /*----------------------------------------------------*/
        var $historyImg = $('#historyTabImage');
        if ($historyImg.length && $('#myTab').length) {
            $('#myTab a[data-toggle="tab"]').on('shown.bs.tab', function(e) {
                var newSrc = $(e.target).attr('data-image');
                var newAlt = $(e.target).attr('data-alt') || 'Eagle Fire History';
                if (!newSrc || $historyImg.attr('src') === newSrc) return;
                $historyImg.addClass('is-fading');
                window.setTimeout(function() {
                    $historyImg.attr('src', newSrc).attr('alt', newAlt);
                    $historyImg.removeClass('is-fading');
                }, 180);
            });
        }

    /*----------------------------------------------------*/
    /*  Spinner
    /*----------------------------------------------------*/
        $('.spinner .btn:first-of-type').on('click', function() {
            $('.spinner input').val( parseInt($('.spinner input').val(), 10) + 1);
        });
        $('.spinner .btn:last-of-type').on('click', function() {
            $('.spinner input').val( parseInt($('.spinner input').val(), 10) - 1);
        });

    /*----------------------------------------------------*/
    /*  Shipping Address
    /*----------------------------------------------------*/
        $('#shippingAddressEscape').on('click',function() {
            var isChecked = $('#shippingAddressEscape').is(':checked');
            if(isChecked)
                $("#shippingAddress").find(':input').attr('disabled', 'disabled');
            else
                $("#shippingAddress").find(':input').removeAttr('disabled', 'disabled');
        });

    /*------------------------------
    Team Member Slider
    ------------------------------*/
        if ($('.ourTeamSlide').length) {
            $('.ourTeamSlide').owlCarousel({
                loop:true,
                margin:0,
                responsiveClass:true,
                nav: true,
                navText: [ '<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>' ],
                autoplay: true,
                responsive:{
                    0:{ items:1, nav:true },
                    600:{ items:1, nav:true },
                    1000:{ items:2, nav:true }
                }
            });
        }

    })(jQuery);
});

$(window).load(function() {

    /*------------------------------
    Single Product Slider
    ------------------------------*/
    if ($('#productImageSliderNav').length) {
        $('#productImageSliderNav').flexslider({
            animation: "slide",
            controlNav: false,
            animationLoop: false,
            directionNav: true,
            slideshow: false,
            itemWidth: 130,
            itemMargin: 10,
            asNavFor: '#productImageSlider',
            prevText: '<i class="fa fa-angle-left"></i>',
            nextText: '<i class="fa fa-angle-right"></i>'
        });
    }

    if ($('#productImageSlider').length) {
        $('#productImageSlider').flexslider({
            animation: "slide",
            controlNav: false,
            animationLoop: false,
            directionNav: false,
            slideshow: false,
            sync: "#productImageSliderNav"
        });
    }

    /*------------------------------
    Main Slider
    ------------------------------*/
    if ($('.sliderCont').length) {
        $('.sliderCont').flexslider({
            animation: "fade",
            controlNav: false,
            directionNav: true,
            prevText: '<i class="fa fa-angle-left"></i>',
            nextText: '<i class="fa fa-angle-right"></i>'
        });
    }
    if ($('.sliderCont2').length) {
        $('.sliderCont2').flexslider({
            animation: "fade",
            controlNav: false,
            directionNav: true,
            prevText: '<i class="fa fa-angle-left"></i>',
            nextText: '<i class="fa fa-angle-right"></i>'
        });
    }
});
