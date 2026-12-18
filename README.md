# Ophthalmology Handbook

## Add or update content

The `templates/` folder is the content database. Create a specialty folder, then a topic folder inside it.

### Recommended topic structure

```
templates/Cornea/Herpetic keratitis/
  mkb-10.txt
  left/
    clinical-notes.txt
    workup.txt
    diagnosis.txt
  right/
    treatment.txt
    follow-up.txt
    images/
      dendritic-ulcer.png
  large-images/
    grading-chart.png
```

### Folder behavior

- `mkb-10.txt`: diagnosis panel below the topic title, with copy icon.
- `left/`: text sections for the left clinical panel.
- `right/`: text sections for the right panel; `right/images/` holds images.
- Right-panel images appear first as the default tab whenever present; text sections remain available in their own tabs.
- `large-images/`: overrides both normal panels. The topic title and MKB-10 remain visible; the image fills the available workspace. Multiple images get a thumbnail selector.
- Supported text filenames inside either panel folder: `diagnosis.txt`, `clinical-notes.txt`, `workup.txt`, `treatment.txt`, `follow-up.txt`, and `templates.txt`.
- Supported image formats: PNG, JPG/JPEG, WEBP, GIF.
- Empty files and folders do not create empty tabs or panels.

### Backward compatibility

Existing topics using root-level text files continue to work: those files are treated as left-panel content, and existing `images/` folders are treated as right-panel images. You can migrate topics gradually. For a topic, once a `left/` or `right/` folder exists, that folder becomes authoritative for its respective panel.

During deployment, `scripts/generate_content_index.py` scans the folder tree and generates `content-index.json`. Commit changes to `main`; GitHub Actions automatically rebuilds and deploys the site.

## Security

The SHA-256 password gate is client-side convenience only. The repository and content are public. Never store patient-identifiable information or confidential clinical records here.
