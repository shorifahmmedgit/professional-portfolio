# Portfolio Change Log

## 2026-10-17
- Compared the user's attached two-page Assistant Garment Technologist CV with the existing public portfolio's 3-company / 20-responsibility experience dataset; found existing employment dates, designations, buyer names and duties already matched the CV and preserved them.
- Added public-safe work locations to all three Experience entries (Gazipur / Ashulia; no private addresses).
- Corrected About and homepage positioning to distinguish current Pattern Master employment from future garment-technologist career aspirations; stated current employer's Viyellatex Group affiliation.
- Expanded public CV education summary with SSC (2013) and HSC (2015), preserving BBA (2019) and grades from the attached CV.
- Adjusted Expertise to emphasize CV-supported buyer technical communication and M&S BDSO involvement rather than inferred material expertise.
- Did not publish the attached DOCX or its date of birth, family members, permanent address or other private personal details; the pre-existing public CV PDF was not replaced or independently verified.
- Deployment status requires separate live verification; GitHub source changes alone do not prove public deployment.


## 2026-09-28
- Replaced the initial generated Pages hostname with `https://shorif-ahmmed.pages.dev`.
- Migrated the complete portfolio source to `shorifahmmedgit/professional-portfolio` on `main`.
- Configured Cloudflare Pages Free with automatic GitHub production deployments.
- Updated canonical, sitemap, robots and operations metadata for `https://professional-portfolio-62s.pages.dev`.
- Live public portfolio deployed.
- Added CLO 3D pattern-validation positioning and case study.
- Added AI & Workflow Systems section.
- Added professional communication capability.
- Corrected canonical URL and sitemap to the live deployment.
- Added command-driven portfolio operations and section source manifest.
- Added responsive mobile navigation for phone-only use.
- Added public CV to navigation with Print / Save as PDF support.
- Added favicon, author metadata, WebSite + Person structured data, richer Open Graph/Twitter metadata.
- Refined public contact page and linked CV.
- Completed full QA crawl of every sitemap route with no public route errors found.

## 2026-10-01
- Added the data-driven professional-photo and garment workflow image system.
- Synced and optimized the public-safe Coat Collar Short Sleeve CLO 3D and physical-sample imagery.
- Added conservative folder matching, stage-aware rendering, HEIC conversion, redaction support and responsive verification.
- Extended garment workflows to support Inspiration → Gerber 2D → CLO 3D → Physical Sample.
- Replaced external image links with an accessible in-page lightbox, ordered per work item.
- Added the approved professional work-environment portrait to the existing homepage identity section.

## 2026-10-06
- Applied the approved Option 8 teal / blue-green visual system across the portfolio.
- Added the professional work-environment photo to the homepage hero and About page.
- Refined Expertise, Experience, CV, Contact and connected garment-project presentation.
- Preserved the original CV, factory-wise experience content, responsive galleries and same-page lightbox.

## 2026-10-17 — Public CV privacy update
- Replaced `public/cv/shorif-ahmmed-resume.pdf` with the sanitized two-page public CV, preserving the original professional headshot and all three employers' full factory location fields and career duties.
- Removed private DOB, parents' names, permanent residential address, exact personal residential address, personal phone, gender and nationality from public download. Kept profession-related email and LinkedIn.
- Original full CV remains a private source; separately saved the public-safe PDF and editable DOCX in the private Google Drive `02_CAREER` folder.
- Independently checked the live `/cv/shorif-ahmmed-resume.pdf` extraction for named private strings and the retained factory addresses. CV landing page still links to the replaced asset.
- Important residual risk: because the GitHub repository is public, earlier commits may still contain the superseded PDF; history and search-cache cleanup require a separate risk-reviewed action and must not be claimed complete.

## 2026-12-26 — Header and phone layout fixes
- Fixed the desktop menu and contact button showing together with the Menu button between 601px and 1100px.
- Centred the desktop menu links and made the contact arrow visible.
- Fixed "Home" being marked as the current page on every page.
- Restored single-column CV and Experience layouts on small screens, removing sideways scrolling.

## 2026-12-26 — Image zoom and email button fix
- Fixed the Work image zoom and the Contact email Reveal/Copy buttons: the build inlined their scripts, which the site Content-Security-Policy blocks. Scripts are now always built as separate files; the policy is unchanged.
- Enlarged photos now use the full screen width on phones.
- Added `pnpm test:csp` to catch blocked inline scripts after a build.

## 2026-12-26 — CV preview fix
- Fixed the blocked PDF preview on the CV page: pages may now embed files from this site only (`object-src 'self'`), and only the public CV PDF may be framed, by this site alone. All other pages still refuse framing.
