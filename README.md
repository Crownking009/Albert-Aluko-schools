# School ERP Discovery Portal

Premium discovery portal for CRENOVA STUDIO.

## Netlify deployment

This project is ready for Netlify Forms.

1. Deploy the site to Netlify.
2. In the Netlify dashboard, enable form detection for the site.
3. Go to `Configuration > Notifications > Form submission notifications`.
4. Add an email notification for `crenovastudio009@gmail.com`.
5. Redeploy after any form markup change.

The form already includes the required `data-netlify="true"` and `form-name` fields, so submissions will be captured by Netlify and emailed through the dashboard notification you configure.
