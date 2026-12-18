export type Resource = {
  id: string;
  title: string;
  category: string;
  type: string;
  description: string;
  file: string;
  image?: string;
  tags: string[];
};

export const categories = [
  { id: "emergency", label: "Emergency", icon: "!" },
  { id: "cornea", label: "Cornea & ocular surface", icon: "◉" },
  { id: "glaucoma", label: "Glaucoma", icon: "◎" },
  { id: "retina", label: "Retina", icon: "◌" },
  { id: "uveitis", label: "Uveitis", icon: "◍" },
  { id: "lids", label: "Lids & lacrimal", icon: "⌁" },
  { id: "diagnostics", label: "Diagnostics", icon: "⌕" },
  { id: "procedures", label: "Procedures", icon: "✳" }
] as const;

export const resources: Resource[] = [
  {
    id: "cataract-grading",
    title: "Cataract grading systems",
    category: "diagnostics",
    type: "Legacy reference",
    description: "Existing cataract grading image reference. Source and clinical context review are pending.",
    file: "Cataract Grading systems.txt",
    image: "Cataract Grading systems.png",
    tags: ["cataract", "lens opacity", "LOCS", "grading"]
  },
  {
    id: "amd",
    title: "Age-related macular degeneration",
    category: "retina",
    type: "Legacy note",
    description: "Existing AMD reference note. Content migration and clinical review are pending.",
    file: "AMD.txt",
    tags: ["macula", "retina", "AMD", "degeneration"]
  },
  {
    id: "chalazion",
    title: "Hordeolum & chalazion",
    category: "lids",
    type: "Legacy note",
    description: "Existing eyelid lump reference note. Content migration and clinical review are pending.",
    file: "H00 - Hordeolum et chalazion.txt",
    tags: ["eyelid", "stye", "hordeolum", "chalazion"]
  },
  {
    id: "blepharitis",
    title: "Blepharitis",
    category: "cornea",
    type: "Legacy note",
    description: "Existing blepharitis note. Content migration and clinical review are pending.",
    file: "H01.0 - Blepharitis.txt",
    tags: ["lid margin", "MGD", "meibomian", "dry eye"]
  },
  {
    id: "subconjunctival-haemorrhage",
    title: "Subconjunctival haemorrhage",
    category: "emergency",
    type: "Legacy note",
    description: "Existing subconjunctival haemorrhage note. Content migration and clinical review are pending.",
    file: "H11.3 - Haemorrhagia conjunctivae.txt",
    tags: ["red eye", "haemorrhage", "conjunctiva"]
  },
  {
    id: "herpetic-keratitis",
    title: "Herpetic keratitis",
    category: "cornea",
    type: "Legacy note",
    description: "Existing herpetic keratitis notes. Content migration and clinical review are pending.",
    file: "H19.1 - Keratitis et keratoconjuctivitis herpetica.txt",
    tags: ["HSV", "herpes", "dendrite", "keratitis", "zoster"]
  },
  {
    id: "iop-correction",
    title: "IOP correction",
    category: "diagnostics",
    type: "Legacy reference",
    description: "Existing IOP correction reference. Method and source review are pending.",
    file: "IOP Korekcija.txt",
    tags: ["tonometry", "pachymetry", "corneal thickness", "pressure"]
  },
  {
    id: "iop-correction-image",
    title: "IOP correction — reference chart",
    category: "diagnostics",
    type: "Legacy reference",
    description: "Existing IOP correction chart image. Method and source review are pending.",
    file: "IOP Korekcija.txt",
    image: "IOP Korekcija.png",
    tags: ["tonometry", "pachymetry", "corneal thickness", "pressure", "chart"]
  },
  {
    id: "corneal-foreign-body",
    title: "Corneal foreign body",
    category: "emergency",
    type: "Legacy note",
    description: "Existing corneal foreign body note. Content migration and clinical review are pending.",
    file: "T15.0 - Corpus alienum corneae.txt",
    tags: ["FB", "foreign body", "cornea", "trauma", "rust ring"]
  },
  {
    id: "corneal-ulcer",
    title: "Corneal ulcer",
    category: "cornea",
    type: "Legacy workup",
    description: "Existing corneal ulcer workup. Content migration and clinical review are pending.",
    file: "Workup - H16.0 - Ulcus corneae.txt",
    tags: ["ulcer", "infectious keratitis", "cornea", "microbial"]
  },
  {
    id: "herpetic-keratitis-workup",
    title: "Herpetic keratitis — workup",
    category: "cornea",
    type: "Legacy workup",
    description: "Existing herpetic keratitis workup. Content migration and clinical review are pending.",
    file: "Workup - H19.1 - Keratitis et keratoconjuctivitis herpetica.txt",
    tags: ["HSV", "herpes", "workup", "keratitis"]
  },
  {
    id: "chemical-burn",
    title: "Chemical eye injury",
    category: "emergency",
    type: "Legacy workup",
    description: "Existing chemical injury workup. Content migration and clinical review are pending.",
    file: "Workup - Hemijske opekotine.txt",
    tags: ["chemical burn", "alkali", "acid", "irrigation", "trauma"]
  }
];
