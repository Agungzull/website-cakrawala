# Cakrawala EduCentre

This Next.js app serves the existing Cakrawala static website from `public/`.
The original HTML/CSS/JavaScript source remains in the sibling
`cakrawala-educentre-frontend` folder.

## Run locally

```powershell
npm run dev
```

Open http://localhost:3000. The `/` route redirects to `/index.html`.
Existing pages such as `/biaya.html`, `/pendaftaran.html`, and
`/pembayaran.html` are served from `public/`.

## Refresh the website copy

After updating the original website folder, copy its public files into this
project's `public` folder from this directory:

```powershell
$source = "..\..\cakrawala-educentre-frontend"
Get-ChildItem $source -File |
  Where-Object { $_.Extension -in @(".html", ".js", ".css", ".json", ".png", ".svg") } |
  Copy-Item -Destination ".\public" -Force
```

## Registration and payment flow

The registration form creates a WhatsApp message with the submitted details.
The visitor must press **Send** in WhatsApp; the website does not store the
registration on a server. The payment page displays the static QRIS image, but
the admin must confirm the final amount and verify payment manually.

Do not treat the WhatsApp draft, QR display, or a customer-provided receipt as
automatic payment confirmation. Do not enter real student data in a test site.

## Validate and build

```powershell
npm run lint
npm run build
```
