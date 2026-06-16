# GELGEL BELES GENERAL HOSPITAL (GBGH)

![Gelgel Beles General Hospital building visual](assets/images/gbgh-hospital-building-1280.webp)

A complete, mobile-first GitHub Pages portfolio for **Gelgel Beles General Hospital (GBGH)** in **Gelgelbeles, Ethiopia**.

The portfolio supports preliminary institutional presentation, hospital-establishment planning and the business feasibility study. It presents the supplied hospital building and logo together with proposed services, departments, medical-equipment categories, infrastructure requirements, patient flows, implementation phases, risk considerations and feasibility-study data gaps.

> **Important project-stage statement:** The website does not claim that GBGH is licensed, fully equipped or operational. Bed capacity, staffing, equipment quantities, service readiness, opening date and financial outcomes remain subject to technical assessment, feasibility confirmation and approval by the relevant Ethiopian authorities.

## Project summary

- **Organisation:** GELGEL BELES GENERAL HOSPITAL
- **Acronym:** GBGH
- **Location:** Gelgelbeles, Ethiopia
- **Project stage:** Business feasibility and hospital-establishment planning
- **Repository name:** `gbgh-hospital-portfolio`
- **Hosting:** GitHub Pages
- **Primary devices:** Android smartphones
- **WhatsApp / telephone:** +251 911 118 909
- **Email:** maconsultancy199@gmail.com
- **Proposed public link:** `https://peacelovewow4all-dot.github.io/gbgh-hospital-portfolio/`

## Website information architecture

1. Header and responsive navigation
2. Hero section using the supplied hospital-building image
3. Current project-status strip
4. Project overview
5. About GBGH: preliminary vision, mission, beneficiaries and values
6. Hospital-building showcase and data-status cards
7. Proposed clinical services by implementation phase
8. Proposed clinical, diagnostic, technical and support departments
9. Filterable preliminary medical-equipment schedule
10. Facility, utility, safety and accessibility planning
11. Routine and emergency patient journeys
12. Human-resources framework
13. Phased implementation roadmap
14. Business-feasibility study framework and placeholder metrics
15. Preliminary revenue and cost categories
16. Risks and proposed mitigation actions
17. Sustainability and resilience considerations
18. Partnership and investment call to action
19. Contact information and privacy warning
20. Planning references and limitations

## Technology stack

- Semantic HTML5
- Mobile-first modern CSS
- Vanilla JavaScript
- Progressive Web App manifest
- Service worker for basic offline caching
- No backend
- No paid service
- No build tool
- No external JavaScript framework
- No patient-data collection

## Complete directory structure

```text
gbgh-hospital-portfolio/
├── index.html
├── styles.css
├── script.js
├── manifest.json
├── service-worker.js
├── 404.html
├── robots.txt
├── sitemap.xml
├── README.md
├── LICENSE.md
├── .nojekyll
└── assets/
    ├── images/
    │   ├── gbgh-logo.png
    │   ├── gbgh-logo.webp
    │   ├── gbgh-hospital-building.jpg
    │   ├── gbgh-hospital-building-768.webp
    │   ├── gbgh-hospital-building-1280.webp
    │   └── gbgh-hospital-building-1536.webp
    └── icons/
        ├── favicon.svg
        ├── favicon-32.png
        ├── favicon-48.png
        ├── apple-touch-icon.png
        ├── icon-192.png
        └── icon-512.png
```

## Supplied visual assets

The project already contains the two supplied authorised GBGH assets:

- `assets/images/gbgh-logo.png`
- `assets/images/gbgh-hospital-building.jpg`

Optimised WebP versions are included for faster Android loading. The original proportions are preserved. The building visual is used in the hero, project overview and social-sharing metadata. The logo is used in the header, contact section, footer, favicon and PWA icons.

### Replacing the logo later

1. Prepare a transparent PNG with the same circular GBGH emblem.
2. Name it `gbgh-logo.png`.
3. Replace the file in `assets/images/`.
4. Generate or replace `gbgh-logo.webp` and the icon files in `assets/icons/`.
5. Keep the logo square and do not stretch it in HTML or CSS.
6. Clear the browser cache or update the service-worker cache version after replacement.

### Replacing the building image later

1. Use a high-resolution landscape image authorised by GBGH.
2. Keep the main file name `gbgh-hospital-building.jpg`.
3. Create WebP versions at approximately 768, 1280 and 1536 pixels wide.
4. Preserve the original proportions.
5. Check the mobile crop at 320, 360, 375, 390 and 412 pixels wide.
6. Update the alternative text if the image content changes.
7. Update Open Graph metadata in `index.html` if the file name changes.

## Image optimisation guidance

- Keep the main JPEG below approximately 700 KB where possible.
- Use WebP quality around 80–86 for responsive derivatives.
- Do not excessively compress the building façade or hospital name.
- Use `object-fit: cover` only inside fixed visual containers.
- Keep the original logo proportions and transparent background.
- Use lazy loading for below-the-fold images.
- Do not lazy-load the principal hero image.
- Do not add unverified people, equipment, service activities or clinical claims to the building image.

## Local preview

### Easiest method

Open `index.html` in a modern browser. Most functions work directly, but service-worker/offline behaviour requires a local web server.

### Recommended local server

Using Python:

```bash
cd gbgh-hospital-portfolio
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Create the GitHub repository

1. Sign in to GitHub.
2. Select **New repository**.
3. Enter the repository name: `gbgh-hospital-portfolio`.
4. Choose **Public** so GitHub Pages can publish it under a standard account.
5. Do not initialise with another README because this package already includes one.
6. Select **Create repository**.

## Upload the project through the GitHub website

1. Open the new repository.
2. Select **Add file** → **Upload files**.
3. Extract the downloaded ZIP package on your computer first.
4. Drag all files and the complete `assets` folder into the upload area.
5. Confirm that `index.html` is at the repository root, not inside an extra nested folder.
6. Enter a commit message such as:

```text
Publish initial GBGH hospital portfolio
```

7. Select **Commit changes**.

## Upload using Git commands

```bash
git init
git add .
git commit -m "Publish initial GBGH hospital portfolio"
git branch -M main
git remote add origin https://github.com/peacelovewow4all-dot/gbgh-hospital-portfolio.git
git push -u origin main
```

Replace the GitHub username in the remote address if required.

## Enable GitHub Pages

1. Open the repository on GitHub.
2. Select **Settings**.
3. In the left menu, select **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main**.
6. Select folder **/(root)**.
7. Select **Save**.
8. Wait a few minutes for deployment.
9. Refresh the Pages settings screen until GitHub displays the public website link.

The expected link for the stated account and repository is:

```text
https://peacelovewow4all-dot.github.io/gbgh-hospital-portfolio/
```

## Find the published website link

The public link appears in either location:

- **Repository → Settings → Pages**, or
- the repository home page under **Deployments**.

GitHub may require several minutes after the first publication.

## Update the website later

1. Open the repository.
2. Select the file to edit, such as `index.html`.
3. Select the pencil icon.
4. Make the change.
5. Add a clear commit message.
6. Select **Commit changes**.
7. GitHub Pages will normally republish automatically.

For image replacement, use **Add file → Upload files**, upload the new file with the same name and commit the replacement.

### Important service-worker update rule

After major changes, edit this line in `service-worker.js`:

```js
const CACHE_VERSION = 'gbgh-portfolio-v1';
```

Change `v1` to `v2`, `v3` and so on. This helps returning visitors receive updated files instead of an older cached version.

## Contact-link configuration

The project uses these direct contact links:

```text
WhatsApp: https://wa.me/251911118909
Telephone: tel:+251911118909
Email: mailto:maconsultancy199@gmail.com
```

Search `index.html` for the existing number or email to replace it consistently.

The website intentionally does not contain a public health-information form. Users are warned not to send confidential medical information through WhatsApp or email.

## Android testing checklist

Test on real Android devices where possible and in browser developer tools at these widths:

- [ ] 320 pixels
- [ ] 360 pixels
- [ ] 375 pixels
- [ ] 390 pixels
- [ ] 412 pixels
- [ ] Portrait orientation
- [ ] Landscape orientation
- [ ] Chrome for Android
- [ ] Samsung Internet where available
- [ ] Slow 4G or simulated slow network
- [ ] No unintended horizontal page scrolling
- [ ] Hero text remains readable
- [ ] Hospital building remains recognisable and correctly proportioned
- [ ] Mobile menu opens, closes and closes after link selection
- [ ] All touch targets are at least approximately 44 × 44 pixels
- [ ] Equipment schedule converts to readable mobile cards
- [ ] WhatsApp opens the correct number
- [ ] Telephone link opens the dialler
- [ ] Email link opens the configured email application
- [ ] Copy-contact function works
- [ ] Back button behaves normally
- [ ] No form suggests that patient information is being submitted

## Desktop and browser checklist

- [ ] Current Chrome
- [ ] Current Microsoft Edge
- [ ] Current Firefox
- [ ] Current Safari if available
- [ ] Tablet width around 768 pixels
- [ ] Laptop width around 1366 pixels
- [ ] Wide desktop width around 1920 pixels
- [ ] Sticky header does not cover anchor headings
- [ ] Service-phase tabs work with mouse and keyboard
- [ ] Equipment filters and reset button work
- [ ] External reference links open safely
- [ ] Print preview is readable
- [ ] 404 page loads correctly
- [ ] PWA manifest is detected
- [ ] Service worker registers under HTTPS or localhost

## Accessibility checklist

Target: WCAG 2.2 AA.

- [ ] Logical heading order
- [ ] Descriptive page title and metadata
- [ ] Skip-to-content link
- [ ] Keyboard-accessible navigation
- [ ] Escape key closes mobile navigation
- [ ] Visible keyboard focus
- [ ] Accessible tab controls with arrow-key support
- [ ] Descriptive alternative text for meaningful images
- [ ] Decorative images have empty alternative text
- [ ] Colour is not the only way status is communicated
- [ ] Text contrast is checked
- [ ] Touch targets are sufficiently large
- [ ] Equipment table has column headings
- [ ] Equipment table becomes labelled cards on small screens
- [ ] Live regions announce equipment counts and copy status
- [ ] Reduced-motion preference is respected
- [ ] Browser zoom at 200% remains usable
- [ ] Screen-reader labels are meaningful
- [ ] No autoplaying media

## Image-quality checklist

- [ ] Logo is not distorted
- [ ] Logo remains clear at header size
- [ ] Building image is sharp on desktop
- [ ] Mobile crop does not remove the main building identity
- [ ] Text overlay has sufficient contrast
- [ ] JPEG and WebP files load correctly
- [ ] Image dimensions do not cause layout shift
- [ ] Social preview image path is correct
- [ ] Asset use is authorised
- [ ] No unsupported claim is inferred from the image

## Feasibility-study data-gap checklist

The following information must be verified before investment approval or service opening:

### Market and demand

- [ ] Catchment definition
- [ ] Population and demographic evidence
- [ ] Disease and service-demand patterns
- [ ] Competing public and private facilities
- [ ] Referral flows and unmet demand
- [ ] Patient affordability
- [ ] Insurer and institutional demand
- [ ] Conservative patient-volume forecast

### Building and engineering

- [ ] Land and building ownership documents
- [ ] Approved architectural drawings
- [ ] As-built architectural drawings
- [ ] Structural assessment
- [ ] Room schedule and net usable clinical area
- [ ] Accessibility assessment
- [ ] Fire and life-safety assessment
- [ ] Electrical load study
- [ ] Generator capacity and fuel strategy
- [ ] Solar and battery feasibility
- [ ] UPS and critical-power design
- [ ] Water-source reliability and storage
- [ ] Wastewater and drainage assessment
- [ ] HVAC and pressure-control requirements
- [ ] Medical gas source and piping design
- [ ] ICT and cybersecurity architecture
- [ ] Healthcare-waste storage and treatment route

### Clinical services

- [ ] Approved opening service package
- [ ] Department scope and operating hours
- [ ] Bed-capacity plan
- [ ] Theatre and recovery scope
- [ ] Emergency capability and escalation limits
- [ ] Maternity and neonatal capability
- [ ] Laboratory test menu
- [ ] Imaging modality plan
- [ ] Pharmacy service scope
- [ ] Referral agreements
- [ ] Ambulance model

### Medical equipment

- [ ] Room-by-room equipment list
- [ ] Approved quantities
- [ ] Technical specifications
- [ ] Utility and installation requirements
- [ ] Regulatory status
- [ ] Total landed cost
- [ ] Consumables and reagent availability
- [ ] User training
- [ ] Warranty and service support
- [ ] Preventive-maintenance plan
- [ ] Calibration plan
- [ ] Spare-parts strategy
- [ ] Decommissioning and disposal plan

### Human resources

- [ ] Organisation structure
- [ ] Staffing establishment by phase
- [ ] Shift and leave-relief model
- [ ] Qualification requirements
- [ ] Professional licences
- [ ] Recruitment lead times
- [ ] Salary and benefit assumptions
- [ ] Orientation and competency programme
- [ ] Clinical governance and supervision
- [ ] Retention strategy

### Financial model

- [ ] Remaining building-completion or adaptation costs
- [ ] Medical-equipment budget
- [ ] Furniture and ICT budget
- [ ] Pre-opening and licensing costs
- [ ] Working capital
- [ ] Medicine and consumable stock
- [ ] Operating-cost assumptions
- [ ] Pricing and affordability
- [ ] Revenue ramp-up
- [ ] Financing structure
- [ ] Interest, exchange-rate and inflation assumptions
- [ ] Sensitivity and downside cases
- [ ] Cash-flow and debt-service analysis
- [ ] Contingency

### Regulation and safeguards

- [ ] Hospital licensing pathway
- [ ] Professional registration and licensing
- [ ] Pharmacy requirements
- [ ] Medical-device requirements
- [ ] Radiation and imaging approvals
- [ ] Infection-prevention requirements
- [ ] Laboratory biosafety requirements
- [ ] Occupational health and safety
- [ ] Healthcare-waste compliance
- [ ] Environmental and social assessment
- [ ] Fire approval
- [ ] Insurance requirements
- [ ] Data protection and patient confidentiality

## Operational-readiness checklist

- [ ] Governance and management responsibilities approved
- [ ] All opening services have defined scope and limits
- [ ] Required licences and approvals obtained
- [ ] Room commissioning completed
- [ ] Utilities tested under load
- [ ] Generator, UPS and emergency power tested
- [ ] Medical oxygen system commissioned
- [ ] Fire and evacuation systems tested
- [ ] Equipment accepted, installed and safety tested
- [ ] Preventive-maintenance system active
- [ ] Staff recruited, licensed, oriented and assessed
- [ ] Policies and standard operating procedures approved
- [ ] Infection-prevention programme active
- [ ] Healthcare-waste route operational
- [ ] Medicine and supply chain established
- [ ] Laboratory quality controls active
- [ ] Imaging quality and radiation controls active
- [ ] Hospital information and backup systems tested
- [ ] Referral and ambulance arrangements confirmed
- [ ] Emergency drills completed
- [ ] Patient feedback and incident-reporting systems ready
- [ ] Final opening-readiness review signed off

## Assumptions

1. The supplied logo is an authorised GBGH project asset.
2. The supplied hospital-building image is authorised for the portfolio.
3. The project representative describes the building as completed.
4. Internal clinical readiness has not been independently verified.
5. Final bed capacity is not confirmed.
6. Final room allocation is not confirmed.
7. As-built architectural drawings have not been provided in this project package.
8. Engineering-system readiness is not confirmed.
9. Medical-equipment brands, specifications and quantities are not approved.
10. Staffing numbers and salary structures are not approved.
11. Service-opening phases require feasibility and governance approval.
12. Capital expenditure, working capital and financing are not confirmed.
13. The opening date is not confirmed.
14. The exact street address and map coordinates are not confirmed.
15. All clinical, environmental and regulatory approvals remain subject to the relevant Ethiopian authorities.
16. The portfolio is a preliminary institutional and feasibility document rather than proof of operational clinical status.

## Research and planning references

The content uses general-hospital planning principles and high-level benchmarking. The links below should be rechecked during the formal study because regulations and official guidance may be updated.

1. [Hallelujah General Hospital — Services](https://hallelujahhospital.com/services/) — used only as a general service-structure benchmark.
2. [Hallelujah General Hospital — About](https://hallelujahhospital.com/about/) — contextual reference; no text, branding or design was copied.
3. [Ethiopian Ministry of Health — Notice on Ethiopian Hospital Accreditation Standards ES 7191:2025](https://www.moh.gov.et/en/node/483).
4. [Ethiopian Ministry of Health — Waste Management](https://www.moh.gov.et/initiatives-4-col/Waste_Management).
5. [Ethiopian Ministry of Health — Health Service Quality](https://www.moh.gov.et/index.php/node/63).
6. [Ethiopian Ministry of Health — Health Regulatory and Licensing platform](https://hrl.moh.gov.et/).
7. [EFDA — National Medical Instruments List with minimum specification](https://www.efda.gov.et/publication/national-medical-instruments-list-with-minimum-specification-2013/).
8. [EFDA — Guidelines for Medical Device GDP and GSP](https://www.efda.gov.et/publication/guidelines-for-medical-device-gdp-and-gsp/).
9. [EFDA — Medical Devices Decommissioning and Disposal Guideline](https://www.efda.gov.et/publication/medical-devices-decommissioning-and-disposal-guideline/).
10. [Ethiopian Public Health Institute — Biosafety and Biosecurity Guidelines for Health Laboratories in Ethiopia](https://ephi.gov.et/wp-content/uploads/2023/08/Biosafety-and-Biosecurity-Guidlines-for-Health-Laboratories-in-Ethiopia-Second-Edition-1.pdf).
11. [W3C — Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/).

## Maintenance guidance

- Review content after every major feasibility-study decision.
- Replace every “To be confirmed” item only with documented approved information.
- Keep a change log for service, equipment and regulatory updates.
- Do not publish patient records, internal credentials or API keys.
- Recheck all telephone, WhatsApp and email links after updates.
- Run mobile and accessibility tests before each major release.
- Update the service-worker cache version after changing cached files.
- Update `sitemap.xml`, canonical metadata and Open Graph URLs if the repository name or GitHub username changes.

## Licence

See `LICENSE.md`. The current licence is a project placeholder and should be replaced with the project owner’s approved content and software licence before broader reuse.
