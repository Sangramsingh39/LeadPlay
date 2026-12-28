# LEADPLAY — Premium Cinematic B2B Corporate Website

A static, framework-free, production-oriented corporate website built with **HTML5, Bootstrap 5.3, Custom CSS3, Vanilla ES6+ JavaScript, GSAP + ScrollTrigger, Three.js, local TopoJSON World Atlas, and Web Speech API** (with MP3 HTML5 Audio hooks).

## Pages
- `index.html` — Netflix-inspired 10-scene cinematic presentation, horizontal service discovery rail, 6-stage Our Approach, F1-style illustrative campaign tracker preview, industries & accurate world map, extended BD team, and closing CTA.
- `solutions.html` — Eight B2B solution chapters with sticky navigation, interactive BANT selector, prominent Appointment Setting live visualization, and configurable Engagement Model cards.
- `technology.html` — Ten animated technology service visualizations, interactive AI utility meter automation concept showcase, proposed Digital Marketing capabilities, and unified ecosystem diagram.
- `contact.html` — Split-screen enquiry experience with animated network canvas, exactly 5 form fields (no telephone field), 2 separate unchecked consent checkboxes, and honest demo submission mode.

## Local Preview
Serve via any static HTTP server (required for `fetch('assets/vendor/countries-110m.json')`):

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Deployment (GoDaddy / Hostinger / Any Static Host)
Upload the contents of this folder directly into `public_html/` (no build step required).

## Pending Client Configurations (`assets/js/config.js`)
- `contact.officialEmail` — Official business email address
- `contact.formEndpoint` — Backend endpoint for live enquiry delivery
- `contact.optOutEndpoint` — Backend endpoint for email opt-out processing
- `social.linkedin`, `social.instagram`, `social.youtube` — Only populated links render
- `audio.mp3Sources` — Optional future prerecorded MP3 narration files
- Legal drafts (`Privacy Policy`, `Cookie Policy`, `Terms & Conditions`) in `assets/js/content.js` require formal legal review prior to launch.
