# rodrigofloresayala.com

Static site, no build step. Vercel serves it as-is (Framework preset: Other).

- index.html: page + all content. Everything you edit is in the SETTINGS block near the bottom.
- css/style.css: base styles, unchanged.
- css/site.css: portfolio styles (v3 additions at the bottom).
- og-image.png (LinkedIn preview), favicon.png + apple-touch-icon.png (tab icon), img/rodrigo.jpg (photo).
- CV link removed for now; add a cv.pdf and a link in the About section once the CV is updated.

## Settings to fill in (index.html, SETTINGS block)

- BOOKING_URL: your Cal.com / Calendly / Microsoft Bookings link. Empty = buttons jump to the contact form.
- WEB3FORMS_KEY: free access key from web3forms.com (sends form messages to your inbox). Empty = form opens the visitor's email app.
- PHOTO: add a square photo at img/rodrigo.jpg. Until then the initials show.
- KVK / BTW: your numbers once registered; shown under the contact form.
- DEMO.embedUrl: Power BI "Publish to web" link for the home-page demo.
- REPORTS: extra reports for the Work page (Work tab is hidden for now; re-add the nav item and view to show it).
- STEPS / FOUNDING: pricing text on the Solutions page.

## Power BI embeds

Use File > Embed report > Publish to web (public) in Power BI Service; paste the https://app.powerbi.com/view?r=... link.
Publish to web is public to anyone with the link: only use made-up demo data, never client data.
Your tenant admin setting "Publish to web" must be enabled. Add a mobile layout in Power BI Desktop for phone visitors.

## Energy Cost Monitor

- energy.html: report page. On phones it shows one picture and asks to open the page on a laptop, until there is a mobile version. A first version with live prices is in the git history (commit 92c7d9b).
- img/energy-model.png: screenshot of the model view in Power BI. The measures on the page are the same as in model/energy/measures.tmdl of the data repository.
- The ASML Monitor and Bank Monitor cards on index.html are hidden with the "hidden" attribute. Their pages still work.

## Train Monitor

- trains.html: report page, built like energy.html. Two texts say that daily updates start in January 2027 (trains.html and the card on index.html): change them when the daily data is in the report, and add OVapi to the sources.
- img/trains-model.png: screenshot of the model view in Power BI. The measures are the same as in model/trains/measures.tmdl of the data repository.

## Form 8-K Risk Monitor

- risk.html: report page, built like trains.html. The last day comes from data/filings/updated.csv of the data repository.
- img/risk-model.png: screenshot of the model view in Power BI. The measures are the same as in model/filings/measures.tmdl of the data repository.
- img/risk-card.png: chart with the data of 28 December 2026. It does not update itself.
