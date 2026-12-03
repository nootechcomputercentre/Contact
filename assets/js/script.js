document.getElementById('contactForm').addEventListener('submit', function (event) {
      event.preventDefault();
      if (!this.reportValidity()) return;

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();

      const body = [
        'Name: ' + name,
        'Mobile: ' + (phone || 'Not provided'),
        'Email: ' + email,
        'Enquiry: ' + subject,
        '',
        'Message:',
        message
      ].join('\n');

      const mailto = 'mailto:nootechcomputercentre@gmail.com'
        + '?subject=' + encodeURIComponent('Website Enquiry - ' + subject)
        + '&body=' + encodeURIComponent(body);

      window.location.href = mailto;
    });
