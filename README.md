# School ERP Discovery Portal

Premium discovery portal for CRENOVA STUDIO.

## Netlify deployment

This project is ready for Netlify Forms — no extra backend or Netlify Function is needed to receive submissions.

1. Deploy the site to Netlify (or push to the connected Git branch so it redeploys).
2. Open the site in the Netlify dashboard and go to **Project configuration > Notifications > Emails and webhooks**.
3. Under **Form submission notifications**, click **Add notification > Email notification**.
4. Choose the `school-erp-discovery-portal` form and set the notification email to `crenovastudio009@gmail.com`, then save.
5. Submit the live form once to confirm the email arrives (check the Spam folder the first time — new senders sometimes land there).

Notes:

- The form already includes `data-netlify="true"`, a hidden `form-name` field, and a honeypot field (`bot-field`) for spam filtering, so no extra markup is needed to make detection work.
- The hidden `email` field is included specifically so Netlify sets the submitter's address as the notification's reply-to — replying to the notification email replies straight to the school director.
- The hidden `subject` field controls the notification's subject line; it's currently a fixed string but is dynamically overridden per-submission with the school's name in `assets/js/submit.js`.
- Because the wizard renders every field with JavaScript, `index.html` also carries a hidden mirror of every field (including the six branding file uploads) purely so Netlify's build step can detect them — don't remove that block even though it looks unused in the page itself.
- Any time form field names change in `assets/js/*.js`, mirror the change in the hidden fields block in `index.html` and redeploy, otherwise Netlify won't recognize the new field.
