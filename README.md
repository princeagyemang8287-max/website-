# Small Time Phones and Accessories

A responsive, static e-commerce storefront for Small Time Phones and Accessories in Sunyani, Ghana. It uses plain HTML, CSS and JavaScript and has no build step or runtime dependencies.

## Publish with GitHub Pages

The `main` branch deploys automatically to [https://princeagyemang8287-max.github.io/website-/](https://princeagyemang8287-max.github.io/website-/) through the GitHub Actions workflow in `.github/workflows/pages.yml`. The first deployment may take a few minutes after Pages is enabled and the workflow completes.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. Product images and fonts are loaded from Unsplash and Google Fonts; the location map is embedded from Google Maps.

## Storefront features

- Product search and category filters for iPhone, Samsung, Android, accessories and smart devices.
- Product details, availability, shopping bag and checkout form.
- WhatsApp order handoff to `055 289 8353` with customer, delivery and cart details.
- Contact form that starts a WhatsApp conversation, click-to-call and a map for New Dormaa, Sunyani.
- Responsive layouts, page metadata, reduced-motion support and keyboard-dismissable dialogs.
- A local product editor available from the shop section, with compressed image-file upload or image URL.

## Inventory and order handling

The starter catalog, contact details and WhatsApp destination are in `app.js`. The product editor and cart use browser `localStorage`; inventory edits and uploaded product photos are only visible in the same browser on the same device. The product editor is not authentication-protected and must not be used for sensitive administration. This static site does not provide a shared product database, payment processing, or an order-management backend. Production multi-device inventory and secure staff access require a server-side service.

Checkout creates a WhatsApp message for the business to confirm stock, delivery charges, payment and the order. It does not collect card details or charge customers.
