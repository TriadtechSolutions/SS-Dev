/**
 * @file
 * Global utilities.
 */

(function ($, Drupal) {
  'use strict';

  Drupal.behaviors.ssStickyHeader = {
    attach: function (context, settings) {
      if (context === document) {
        $(window).on('scroll', function () {
          if ($(window).scrollTop() > 100) {
            $('header#header').addClass('is-sticky');
          } else {
            $('header#header').removeClass('is-sticky');
          }
        });
      }
    }
  };

  Drupal.behaviors.ssServiceFadeIn = {
    attach: function (context, settings) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      var rows = context.querySelectorAll('.service-fade-in');
      rows.forEach(function (row) {
        observer.observe(row);
      });
    }
  };

})(jQuery, Drupal);
