import json, sys
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("templates")
OUTPUT = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("content-index.json")
SECTIONS = {
    "diagnosis.txt": "diagnosis",
    "clinical-notes.txt": "clinical-notes",
    "workup.txt": "workup",
    "treatment.txt": "treatment",
    "follow-up.txt": "follow-up",
    "templates.txt": "templates",
}
IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}

def rel(path: Path) -> str:
    return path.relative_to(ROOT.parent).as_posix()

def read_sections(folder: Path):
    files = {}
    for filename, key in SECTIONS.items():
        candidate = folder / filename
        if candidate.is_file() and candidate.stat().st_size:
            files[key] = rel(candidate)
    return files

def read_images(folder: Path):
    images = []
    if folder.is_dir():
        for image in sorted(folder.iterdir(), key=lambda p: p.name.casefold()):
            if image.is_file() and image.suffix.lower() in IMAGE_EXTENSIONS:
                images.append({"name": image.name, "path": rel(image)})
    return images

specialties = []
if ROOT.exists():
    for specialty_dir in sorted((p for p in ROOT.iterdir() if p.is_dir() and not p.name.startswith("_")), key=lambda p: p.name.casefold()):
        topics = []
        for topic_dir in sorted((p for p in specialty_dir.iterdir() if p.is_dir() and not p.name.startswith("_")), key=lambda p: p.name.casefold()):
            # Backward compatibility: existing root-level sections become the left panel.
            legacy_left = read_sections(topic_dir)
            legacy_right_images = read_images(topic_dir / "images")
            left_dir, right_dir = topic_dir / "left", topic_dir / "right"
            left = {"files": read_sections(left_dir)} if left_dir.is_dir() else {"files": legacy_left}
            if right_dir.is_dir():
                right = {"files": read_sections(right_dir), "images": read_images(right_dir / "images")}
            else:
                right = {"files": {}, "images": legacy_right_images}
            # New folder structure takes precedence; root-level files are fallback only.
            mkb_file = topic_dir / "mkb-10.txt"
            files = {"mkb-10": rel(mkb_file)} if mkb_file.is_file() and mkb_file.stat().st_size else {}
            large_images = read_images(topic_dir / "large-images")
            description_file = topic_dir / "description.txt"
            description = description_file.read_text(encoding="utf-8").strip() if description_file.is_file() else ""
            topics.append({
                "name": topic_dir.name, "path": rel(topic_dir), "description": description,
                "files": files, "left": left, "right": right, "largeImages": large_images
            })
        specialties.append({"name": specialty_dir.name, "topics": topics})

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text(json.dumps({"specialties": specialties}, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8")
print(f"Indexed {sum(len(s['topics']) for s in specialties)} topics across {len(specialties)} specialties.")
