# Ophthalmology Handbook

## Add or update content
The templates/ folder is the content database. Create a specialty folder, then a topic folder inside it. Example:

    templates/Cornea/Herpetic keratitis/
      mkb-10.txt
      diagnosis.txt
      clinical-notes.txt
      workup.txt
      treatment.txt
      follow-up.txt
      templates.txt
      images/slit-lamp-example.jpg

Supported file names are exact and case-sensitive:
- mkb-10.txt: diagnosis panel below the topic title, with copy icon
- diagnosis.txt: Diagnosis tab
- clinical-notes.txt: Clinical notes tab
- workup.txt: Workup tab
- treatment.txt: Treatment tab
- follow-up.txt: Follow-up tab
- templates.txt: Templates tab
- images/*: right-side image panel
- description.txt: optional topic description for search

Only non-empty text files and existing images are displayed. Topics can be created simply by adding a new folder. No JavaScript changes are needed.

During deployment, scripts/generate_content_index.py scans the folder tree and generates content-index.json. The browser loads this generated index and fetches only the selected topic files. Commit changes to main; GitHub Actions automatically rebuilds and deploys the site.

## Security
The SHA-256 password gate is client-side convenience only. The repository and content are public. Never store patient-identifiable information or confidential clinical records here.
