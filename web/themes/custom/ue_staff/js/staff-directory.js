(function ($, Drupal, once) {
  'use strict';

  Drupal.behaviors.ueStaffDirectory = {
    attach: function (context, settings) {
      
      const emailLinks = once('ue-staff-copy', '.view-id-ue_staff_directory a[href^="mailto:"]', context);

      $(emailLinks).each(function () {
        const $link = $(this);
        const email = $link.text().trim();


        const $copyBtn = $('<button type="button" class="copy-email-btn" aria-label="Copy email address">Copy</button>');

        $copyBtn.on('click', function (e) {
          e.preventDefault();
          if (navigator.clipboard && email) {
            navigator.clipboard.writeText(email).then(function () {
              $copyBtn.text('Copied!').addClass('is-copied');
              setTimeout(function () {
                $copyBtn.text('Copy').removeClass('is-copied');
              }, 2000);
            });
          }
        });

        $link.after($copyBtn);
      });
    }
  };
})(jQuery, Drupal, once);
