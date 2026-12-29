# Ostrotic Technologies

[Live website](https://ostrotic.ch/) · [Cloud & DevOps](https://ostrotic.ch/?lang=en#cloud) · [Project planner](https://ostrotic.ch/?lang=en#home) · [Careers](https://ostrotic.ch/?lang=en#careers)

![Ostrotic Technologies — Alpine artwork](prism.webp)

This repository contains the React source, design assets and production bundle for the Ostrotic Technologies website. The [live deployment](https://ostrotic.ch/) is hosted separately on SmarterASP. Changes here do not automatically update the live site.

A React site with 18 addressable views in English, German, French and Italian. Routes use hashes so direct links work on GitHub Pages without a server rewrite.

## Setup
Use Node 20+ and npm. Run `npm ci`, then `npm run build`. Serve this directory with `python3 -m http.server 8000` and visit http://localhost:8000/. Commit site.js after changing app.jsx, expansion.jsx or copy.js. Static deployment uses the checked-in bundle. The deployed ASP.NET handler uses a fixed FormSubmit recipient stored in the server-only App_Data/recipient.txt file. Do not commit this file. Set OSTROTIC_INQUIRY_ENABLED in settings.js after configuring and testing delivery.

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
Select a service and review the brief. A visitor can download the text. Once the private server recipient is configured, visitors can submit an inquiry without seeing the recipient’s email address. The server relays inquiries to FormSubmit. FormSubmit requires a one-time recipient activation when setting up an address. Check the recipient inbox and spam folder, activate, then test again. Confirm receipt before relying on the automated route. When automated delivery is disabled, the public form offers a prefilled email draft to Info@Ostrotic.com or a downloadable brief. Opening the draft does not send it. Public phone: +41 76 769 05 17. The site does not store a copy in a database. Review legal registration details, business disclosures, third-party privacy terms and recipient settings before commercial launch.

## Assets
Instrument Serif under SIL OFL. Original generated Zürich, Alpine, architecture and road illustrations. Manrope under SIL OFL, Lucide icons, Simple Icons brand marks. Technology logos do not imply endorsement.
