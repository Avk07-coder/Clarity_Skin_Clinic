# Clarity Skin Clinic — VYONEX WC26-04

A responsive, single-page dermatology and aesthetic-care website built with **HTML5, CSS3 and vanilla JavaScript**.

## Project files

- `index.html` — semantic page structure, content and booking form
- `styles.css` — visual system, responsive layouts and accessibility refinements
- `script.js` — mobile navigation, review carousel and appointment flow
- `favicon.svg` — simple clinic mark
- `netlify.toml`, `vercel.json` — static deployment configuration

## Run locally

**Option 1:** Open `index.html` in a browser.

**Option 2 (recommended):** Open the folder in VS Code, install the Live Server extension, right-click `index.html`, then select **Open with Live Server**.

No npm install, framework, build command or backend is needed.

## Assignment requirements covered

- Trust-focused hero and appointment call-to-action
- Treatment directory: Acne Care, Pigmentation, Laser Therapy and Ageing Well
- Dermatologist profile and clinical hygiene content
- Three-step patient-care explanation
- Clinic information, patient-story carousel and footer
- Three-step booking widget: treatment → preferred date/time → contact details
- Required field validation, Indian mobile-number validation, email validation and consent check
- Back navigation preserves selections; Sunday booking is blocked
- Confirmation summary with a generated reference number
- Responsive navigation and layouts for mobile, tablet and desktop
- Exact brief typography: Instrument Serif and Inter
- Exact brief palette: `#F8FAFC`, `#0F3D3E`, `#E07A5F`, `#D1FAE5`

## Manual refinement / AI disclosure

Suggested README disclosure — edit this to accurately reflect your own work before submission:

- Used ChatGPT for assistance with the initial page structure, content draft and JavaScript interaction plan.
- Separated the project into maintainable HTML, CSS and JavaScript files.
- Applied the assignment's exact Google Fonts and colour palette.
- Refined responsive breakpoints, mobile navigation, focus states and reduced-motion behaviour.
- Implemented and manually reviewed booking validation, date rules, retained selections, review controls and confirmation UI.

Only claim testing or changes that you personally perform and understand. Be ready to explain the code in your assessment discussion.

## Test checklist

- [ ] Open at 375px width: no horizontal scrolling; mobile menu opens and closes.
- [ ] Open at 768px and 1440px: sections and cards reflow cleanly.
- [ ] Try continuing without selecting a treatment.
- [ ] Select a treatment, go forward, go back, and confirm the selection remains.
- [ ] Try an empty date, a Sunday, and a past date.
- [ ] Select a date and time, go back and confirm they remain selected.
- [ ] Try invalid name, phone and email; try submitting without consent.
- [ ] Complete the flow and check the confirmation summary.
- [ ] Use the review arrows and all navigation links.
- [ ] Check the browser console for errors.

## Deployment

### Netlify
1. Create a public GitHub repository and upload the contents of this folder.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect the repository. Leave the build command blank and set publish directory to `.`.
4. Deploy and open the generated public URL.

### Vercel
1. Import the GitHub repository into Vercel.
2. Select **Other** as the framework preset if prompted.
3. Leave the build command blank; use `.` as the output directory if required.
4. Deploy and verify the public URL.

### GitHub Pages
1. Push the files to a public repository.
2. Open **Settings → Pages**.
3. Select deployment from the `main` branch and `/ (root)`, then save.

## Important: demo-only content and booking

This project is a **front-end assessment demo**. The booking form validates the information and creates a confirmation summary in the browser only. It does not transmit, store, email or SMS appointment details, and a displayed time slot is not a live availability check.

Clinic address, phone/email, clinician identity and credentials, treatment prices/durations and patient-story text are sample content. Replace them only with accurate, authorised details before real-world publication. Do not present sample testimonials as genuine patient reviews. Images and Google Fonts load from external services and need an internet connection.

The page is not medical advice and must not be used to diagnose or recommend treatment.
