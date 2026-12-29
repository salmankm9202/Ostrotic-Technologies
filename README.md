# Ostrotic Technologies

[Live website](https://ostrotic.ch/) · [Cloud & DevOps](https://ostrotic.ch/?lang=en#cloud) · [Project planner](https://ostrotic.ch/?lang=en#home) · [Careers](https://ostrotic.ch/?lang=en#careers)

![Ostrotic Technologies — Alpine artwork](prism.webp)

This repository contains the React source, design assets and production bundle for the Ostrotic Technologies website. The [live deployment](https://ostrotic.ch/) is hosted separately on SmarterASP. Changes here do not automatically update the live site.

A React site with 18 addressable views in English, German, French and Italian. Routes use hashes so direct links work on GitHub Pages without a server rewrite.

## Setup
Use Node 20+ and npm. Run `npm ci`, then `npm run build`. Serve this directory with `python3 -m http.server 8000` and visit http://localhost:8000/. Commit site.js after changing app.jsx, expansion.jsx or copy.js. Static deployment uses the checked-in bundle. The deployed ASP.NET handler relays validated inquiries to a Google Apps Script web app with a fixed private recipient and a server-only token. Configure the deployment URL and token in App_Data/relay-config.json on the hosting server. Never commit that file. Set OSTROTIC_INQUIRY_ENABLED in the production settings.js only after configuring and testing delivery. Keep static hosting disabled by default.

## Pages
- #home — three hero scenes, services, example solutions, delivery process and FAQ
- #capabilities — service directory
- #software, #web, #mobile, #integrations, #design, #quality, #cloud, #data, #support — service details and illustrative use cases
- #work — illustrative solution concepts (the old #product link opens this page)
- #careers — unsolicited applications only, no advertised vacancies
- #approach — studio and delivery process
- #faq, #contact, #privacy — help and inquiries
- Example localized deep link — ?lang=de#integrations

## Inquiry operations
Select a service and review the brief. Visitors can revise their details, download a copy, or submit through the deployed contact endpoint. The server validates origin, required fields, request size and rate limits; it calls the Google Apps Script relay configured in IIS-protected App_Data. The relay requires a private server token, sends only to the configured owner's mailbox, and returns a success status. Confirm actual inbox receipt after deployment. Static preview mode offers a prefilled email draft or downloadable brief instead. Public phone and email are shown separately from the private destination. No inquiry data is stored in a website database. Review legal registration details, business disclosures and third-party privacy terms before commercial launch.

## Assets
Instrument Serif under SIL OFL. Original generated Zürich, Alpine, architecture and road illustrations. Manrope under SIL OFL, Lucide icons, Simple Icons brand marks. Technology logos do not imply endorsement.
