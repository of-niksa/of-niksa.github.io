import json, sys
from pathlib import Path
ROOT=Path(sys.argv[1]) if len(sys.argv)>1 else Path("templates")
OUT=Path(sys.argv[2]) if len(sys.argv)>2 else Path("content-index.json")
SECTIONS={"mkb-10.txt":"mkb-10","diagnosis.txt":"diagnosis","clinical-notes.txt":"clinical-notes","workup.txt":"workup","treatment.txt":"treatment","follow-up.txt":"follow-up","templates.txt":"templates"}
EXTS={".png",".jpg",".jpeg",".webp",".gif"}
specialties=[]
if ROOT.exists():
 for sd in sorted((p for p in ROOT.iterdir() if p.is_dir() and not p.name.startswith("_")),key=lambda p:p.name.casefold()):
  topics=[]
  for td in sorted((p for p in sd.iterdir() if p.is_dir() and not p.name.startswith("_")),key=lambda p:p.name.casefold()):
   files={}
   for fn,key in SECTIONS.items():
    f=td/fn
    if f.is_file() and f.stat().st_size: files[key]=f.as_posix()
   images=[]
   im=td/"images"
   if im.is_dir():
    for f in sorted(im.iterdir(),key=lambda p:p.name.casefold()):
     if f.is_file() and f.suffix.lower() in EXTS: images.append({"name":f.name,"path":f.as_posix()})
   desc=td/"description.txt"
   topics.append({"name":td.name,"path":td.as_posix(),"description":desc.read_text(encoding="utf-8").strip() if desc.is_file() else "","files":files,"images":images})
  specialties.append({"name":sd.name,"topics":topics})
OUT.parent.mkdir(parents=True,exist_ok=True)
OUT.write_text(json.dumps({"specialties":specialties},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print("Indexed",sum(len(s["topics"]) for s in specialties),"topics across",len(specialties),"specialties.")
