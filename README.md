# Amar Dokan – Khabar o Dokaner Online Order Site

Ekta simple static website: khabar ar dokaner product dekhano, cart-e add kora, ar order WhatsApp-e pathano. Kono server ba database lage na.

## Folder structure

```
order-site/
├── index.html        # Main page
├── css/style.css     # Design
├── js/
│   ├── config.js     # Dokaner naam, WhatsApp number (eta age change korben)
│   ├── products.js   # Sob khabar o product-er list (eta edit korei menu bodlano jay)
│   └── app.js        # Cart ar order-er logic
├── images/           # Nijer chobi ekhane rakhun
├── .gitignore
└── README.md
```

## Kivabe chalaben
1. `index.html` double-click korun (browser-e khulbe).
2. `js/config.js`-e nijer WhatsApp number din (country code shoho, `+` chhara, jemon `8801XXXXXXXXX`).
3. `js/products.js`-e nijer item, dam, category din.

## Online-e dewar upay (free)
- GitHub-e repo baniye push korun → Settings → Pages → branch `main` select korun.
- Othoba Netlify / Cloudflare Pages-e folder drag-drop korun.

## Pore ja add kora jay
- bKash/Nagad payment, admin panel, database (Firebase/Supabase), delivery area-wise charge.
