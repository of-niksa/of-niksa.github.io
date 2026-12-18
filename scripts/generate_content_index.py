import json, sys
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("templates")
OUTPUT = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("content-index.json")
SECTIONS = {
    "mkb-10.txt": "mkb-10",
    "diagnosis.txt": "diagnosis",
    "clinical-notes.txt": "clinical-notes",
    "workup.txt": "workup",
    "treatment.txt": "treatment",
    "follow-up.txt": "follow-up",
    "templates.txt": "templates",
}
IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}

def rel(path: Path) -> str:
    # Store paths relative to the deployed site root, not the build workspace.
    return path.relative_to(ROOT.parent).as_posix()

specialties = []
if ROOT.exists():
    for specialty_dir in sorted((p for p in ROOT.iterdir() if p.is_dir() and not p.name.startswith("_")), key=lambda p: p.name.casefold()):
        topics = []
        for topic_dir in sorted((p for p in specialty_dir.iterdir() if p.is_dir() and not p.name.startswith("_")), key=lambda p: p.name.casefold()):
            files = {}
            for filename, key in SECTIONS.items():
                candidate = topic_dir / filename
                if candidate.is_file() and candidate.stat().st_size:
                    files[key] = rel(candidate)
            images = []
            images_dir = topic_dir / "images"
            if images_dir.is_dir():
                for image in sorted(images_dir.iterdir(), key=lambda p: p.name.casefold()):
                    if image.is_file() and image.suffix.lower() in IMAGE_EXTENSIONS:
                        images.append({"name": image.name, "path": rel(image)})
            description_file = topic_dir / "description.txt"
            description = description_file.read_text(encoding="utf-8").strip() if description_file.is_file() else ""
            topics.append({"name": topic_dir.name, "path": rel(topic_dir), "description": description, "files": files, "images": images})
        specialties.append({"name": specialty_dir.name, "topics": topics})

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text(json.dumps({"specialties": specialties}, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8")
print(f"Indexed {sum(len(s['topics']) for s in specialties)} topics across {len(specialties)} specialties.")
