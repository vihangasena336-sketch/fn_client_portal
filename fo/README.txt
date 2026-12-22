IDS NEXT - MODULE - FRONT OFFICE (data-entry tool)
===========================
Open index.html (double-click) to use it on a computer, works offline.
UI: three-panel layout (module navigation, data-entry workspace, contextual help) with an orange-and-white theme.

To give customers a link (works on mobile + desktop, installable as an app):
  upload this whole folder to any static host (Netlify Drop, GitHub Pages, your web server).

Files: index.html, app.js, style.css, config.js (module rules read from the template),
       template.js (your IDS shell template, embedded), jszip.min.js, sw.js, manifest.webmanifest, icons.
To change the template: send the new .xlsx and the rules/template files are regenerated.


Management feedback v2.0 updates applied (26 Oct 2026): fixed Quadruple spelling, removed stale Example Table reference, corrected Miscellaneous Charges, raised 994 row limits to 1,000, removed unconfirmed sample rows from Outlet Settlements, improved sidebar labels, de-duplicated repeated help rules, and changed the final screen action label to Finish & send to IDS. The final action continues through the existing validated Excel generation flow.
