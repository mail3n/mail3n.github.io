/*
 * EDIT THIS FILE to add or update portfolio work.
 * Replace each image path with a file you own and place inside assets/images/.
 * Add images by adding another { src, alt } item to the images array.
 * YouTube/Vimeo links can be added as videoUrl. Do not use video files over GitHub Pages limits.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "dragon-kisser",
    title: "Dragon Kisser",
    subtitle: "A shipped action RPG",
    category: "shipped",
    kind: "environment",
    year: "2026",
    description: "A shipped action RPG. Add a short description of your environment art contribution, the team, and the spaces or assets you created.",
    tools: ["Add your tools", "Environment art"],
    image: "assets/images/dragon-kisser-cover.svg",
    imageAlt: "Placeholder artwork for Dragon Kisser. Replace with an image you have permission to use.",
    images: [
      { src: "assets/images/dragon-kisser-cover.svg", alt: "Dragon Kisser project image placeholder; replace with a portfolio screenshot." },
      { src: "assets/images/ruins-study.svg", alt: "Environment detail placeholder; replace with a second Dragon Kisser project image." }
    ],
    link: "https://store.steampowered.com/app/4681880/Dragon_Kisser/"
  },
  {
    id: "lantern-world",
    title: "Lantern of Souls",
    subtitle: "Capstone environment / in development",
    category: "environment",
    kind: "environment",
    year: "2026",
    description: "A place shaped by light, memory, and the people who passed through it. Replace this text with the project’s premise and your specific contribution.",
    tools: ["Unreal Engine", "Substance 3D Painter", "Maya"],
    image: "assets/images/lantern-world.svg",
    imageAlt: "Stylized placeholder image of a lantern-lit landscape; replace with a screenshot from your project.",
    images: [
      { src: "assets/images/lantern-world.svg", alt: "Lantern of Souls environment placeholder; replace with your project screenshot." },
      { src: "assets/images/ruins-study.svg", alt: "Environment detail placeholder; replace with a second project image." }
    ]
  },
  {
    id: "prop-study",
    title: "World-worn objects",
    subtitle: "Prop study / personal project",
    category: "props",
    kind: "props",
    year: "2026",
    description: "A collection of objects with stories baked into their wear. Add a few lines about the design brief, modeling, texturing, and presentation.",
    tools: ["Maya", "Substance 3D Painter"],
    image: "assets/images/prop-study.svg",
    imageAlt: "Stylized placeholder image of a weathered keepsake; replace with your prop render.",
    images: [
      { src: "assets/images/prop-study.svg", alt: "Prop study placeholder; replace with your prop render." },
      { src: "assets/images/ruins-study.svg", alt: "Material close-up placeholder; replace with a second prop image." }
    ]
  }
];

window.PORTFOLIO_ARCHIVE = [
  { title: "Material notes", type: "Surface study / 2026", image: "assets/images/archive-materials.svg", alt: "Abstract placeholder for a material study." },
  { title: "Quiet corners", type: "Composition study / 2026", image: "assets/images/archive-corners.svg", alt: "Abstract placeholder for a composition study." },
  { title: "Found objects", type: "Prop sketches / 2026", image: "assets/images/archive-objects.svg", alt: "Abstract placeholder for prop sketches." }
];
