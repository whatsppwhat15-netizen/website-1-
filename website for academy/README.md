# BEST ACADEMY

Responsive academy website using HTML, CSS and JavaScript. Node.js is used for the optional page generator and enquiry receiver. No packages are required.

## Run locally

Install Node.js 18 or later, then run:

```sh
node build.js
node server.js
```

Open http://127.0.0.1:3000. The generated HTML pages can also be viewed directly, but enquiry submission requires the server.

## Add academy information

1. Place the original, unmodified logo in `assets/logo.png`, `logo.svg`, `logo.webp` or `logo.jpg`.
2. Edit `academy-content.js` for contact details, faculty, testimonials, achievements, an optional Google Maps embed URL and social links. Faculty image paths can refer to files in `assets/`.
3. Edit the `courses` array in `build.js` with verified course titles, categories, descriptions, durations, eligibility and image filenames.
4. Edit the About Us and Facilities copy and gallery entries in `build.js`. Replace the illustrative photographs with approved academy images when available.
5. Run `node build.js` after changes. This regenerates the seven HTML pages.

The included photographs are illustrative Unsplash images. Their source URLs are listed in `assets/SOURCES.md`. They do not depict the academy.

## Enquiries

The contact form opens a prefilled WhatsApp message. Set `whatsappNumber` in `academy-content.js` to the academy's international number, including the country code and using digits only. Run `node build.js` after editing. Visitors must tap Send in WhatsApp to deliver the enquiry.

The optional server also includes a local enquiry endpoint that stores submissions in `data/enquiries.jsonl`. The WhatsApp form does not use this endpoint. Set `ENQUIRY_DIR` to change its storage directory, and `PORT` and `HOST` to change the listening address.
