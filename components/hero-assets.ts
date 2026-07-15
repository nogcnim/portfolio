// All values below (x/y/width/height, colors, type sizes) are read directly
// from the Figma file's node metadata — not estimated. Image URLs point to
// Figma's temporary MCP asset CDN, which expires ~7 days after export.
// See README.md for how to re-export these permanently before shipping.

export const NAV_LINKS = [
  { label: "Giới thiệu", href: "#gioi-thieu" },
  { label: "Hành trình học tập", href: "#hanh-trinh" },
  { label: "Tổng kết", href: "#tong-ket" },
  { label: "Liên hệ", href: "#lien-he" },
] as const;
export type DecorAsset = {
  id: string;
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** small twinkling star icons get the float animation; soft blurred
   * ellipses/vectors get a slower ambient glow pulse instead. */
  kind: "star" | "glow";
  delay?: number;
};

// Large blurred color-wash ellipses and swirl vectors that sit behind /
// around the hero content (node ids kept in comments for traceability).
export const GLOW_LAYER: DecorAsset[] = [
  {
    id: "ellipse-5",
    src: "https://www.figma.com/api/mcp/asset/ca427f34-bbfd-4aec-bd95-56682670c3a5",
    x: 28,
    y: 108,
    w: 512,
    h: 582,
    kind: "glow",
  },
  {
    id: "ellipse-6",
    src: "https://www.figma.com/api/mcp/asset/cf71d77f-82ff-4c64-8207-15308abab888",
    x: 166,
    y: 209,
    w: 347,
    h: 379,
    kind: "glow",
  },
  {
    id: "ellipse-9",
    src: "https://www.figma.com/api/mcp/asset/625d3b63-fa3c-4e51-8dbd-cffe5939638f",
    x: -29,
    y: 588,
    w: 800,
    h: 180,
    kind: "glow",
  },
  {
    id: "ellipse-10",
    src: "https://www.figma.com/api/mcp/asset/625d3b63-fa3c-4e51-8dbd-cffe5939638f",
    x: -29,
    y: 565,
    w: 800,
    h: 180,
    kind: "glow",
    delay: 1.2,
  },
  {
    id: "ellipse-11",
    src: "https://www.figma.com/api/mcp/asset/57ba7139-10d7-495f-a81f-2c9dc1ea5788",
    x: 97,
    y: 550,
    w: 484,
    h: 105,
    kind: "glow",
  },
  {
    id: "ellipse-12",
    src: "https://www.figma.com/api/mcp/asset/bccc23a3-0bb4-407b-97d6-204d24f2822f",
    x: 220,
    y: 603,
    w: 270,
    h: 19,
    kind: "glow",
  },
  {
    id: "ellipse-13",
    src: "https://www.figma.com/api/mcp/asset/72286ff7-6932-4695-85fb-0ef548c12991",
    x: 89,
    y: 520,
    w: 616,
    h: 158,
    kind: "glow",
  },
  {
    id: "ellipse-14",
    src: "https://www.figma.com/api/mcp/asset/c744339e-a5ee-4788-aedc-96aafa279d50",
    x: 220,
    y: 360,
    w: 528,
    h: 192,
    kind: "glow",
  },
  {
    id: "ellipse-15",
    src: "https://www.figma.com/api/mcp/asset/aa5339d0-b7ba-4c38-b303-366bbb7cb0df",
    x: -65,
    y: 225,
    w: 528,
    h: 160,
    kind: "glow",
  },
  {
    id: "vector-1",
    src: "https://www.figma.com/api/mcp/asset/00386882-fbcc-487c-85aa-d976d15bef74",
    x: 521,
    y: 588,
    w: 193,
    h: 104,
    kind: "glow",
  },
  {
    id: "vector-2",
    src: "https://www.figma.com/api/mcp/asset/a045a443-3b30-4e6d-b145-a3b3d9d1e957",
    x: 523,
    y: 617,
    w: 184.5,
    h: 43,
    kind: "glow",
  },
  {
    id: "vector-3",
    src: "https://www.figma.com/api/mcp/asset/3f500a9a-caaa-4aa2-af5a-3d9e7b2adb78",
    x: 276,
    y: 768,
    w: 509,
    h: 175,
    kind: "glow",
  },
  {
    id: "vector-4",
    src: "https://www.figma.com/api/mcp/asset/b6e78366-d640-43f5-ac7c-d58db7c980f3",
    x: 549,
    y: 128.65,
    w: 170,
    h: 190.35,
    kind: "glow",
  },
  {
    id: "vector-5",
    src: "https://www.figma.com/api/mcp/asset/be13e226-b66f-4ed6-9a30-e9f661470278",
    x: 607.5,
    y: 133,
    w: 39,
    h: 7.5,
    kind: "glow",
  },
  {
    id: "vector-6",
    src: "https://www.figma.com/api/mcp/asset/770f1551-a69b-4143-acef-f27477bec6a3",
    x: 584.5,
    y: 215,
    w: 241.5,
    h: 229.5,
    kind: "glow",
  },
  {
    id: "vector-7",
    src: "https://www.figma.com/api/mcp/asset/270872d3-8c25-414f-8e36-73ae4d136aab",
    x: 619,
    y: 258.5,
    w: 160,
    h: 48.5,
    kind: "glow",
  },
];

// The two concentric ring outlines that sit behind the portrait photo
// (Figma node ids "ellipse-7" / "ellipse-8"). These are strokes only, no
// fill, so they're drawn as plain bordered circles rather than through the
// generic GlowItem/image pipeline.
export const PORTRAIT_RINGS = {
  centerX: 1175,
  centerY: 493,
  outer: { diameter: 700, color: "rgba(120,160,230,0.4)" },
  inner: { diameter: 638, color: "rgba(255,255,255,0.75)" },
};

// Small twinkling star instances scattered around the globe illustration.
export const STAR_LAYER: DecorAsset[] = [
  {
    id: "star-wide-1",
    src: "https://www.figma.com/api/mcp/asset/06990b86-8c0c-40ce-beb6-117731517c07",
    x: 720,
    y: 365,
    w: 65,
    h: 49,
    kind: "star",
    delay: 0,
  },
  {
    id: "star-wide-2",
    src: "https://www.figma.com/api/mcp/asset/06990b86-8c0c-40ce-beb6-117731517c07",
    x: 890,
    y: 143,
    w: 88,
    h: 66,
    kind: "star",
    delay: 0.6,
  },
  {
    id: "star-wide-3",
    src: "https://www.figma.com/api/mcp/asset/06990b86-8c0c-40ce-beb6-117731517c07",
    x: 1290,
    y: 143,
    w: 111,
    h: 82,
    kind: "star",
    delay: 1.1,
  },
  {
    id: "star-sic-1",
    src: "https://www.figma.com/api/mcp/asset/20c893c3-2c82-49f8-b8af-4c40db6f65ee",
    x: 869,
    y: 284,
    w: 31,
    h: 28,
    kind: "star",
    delay: 0.3,
  },
  {
    id: "star-sic-2",
    src: "https://www.figma.com/api/mcp/asset/20c893c3-2c82-49f8-b8af-4c40db6f65ee",
    x: 863,
    y: 338,
    w: 37,
    h: 31,
    kind: "star",
    delay: 0.9,
  },
  {
    id: "star-sic-3",
    src: "https://www.figma.com/api/mcp/asset/87e82584-1489-4316-b965-47087db6865a",
    x: 593,
    y: 126,
    w: 15,
    h: 13,
    kind: "star",
    delay: 0.2,
  },
  {
    id: "star-sic-4",
    src: "https://www.figma.com/api/mcp/asset/87e82584-1489-4316-b965-47087db6865a",
    x: 705,
    y: 201,
    w: 31,
    h: 31,
    kind: "star",
    delay: 0.7,
  },
  {
    id: "star-sic-5",
    src: "https://www.figma.com/api/mcp/asset/75ad5810-01c3-4c68-b4a3-44a257202e31",
    x: 759,
    y: 224,
    w: 17,
    h: 14,
    kind: "star",
    delay: 1.3,
  },
  {
    id: "star-sic-6",
    src: "https://www.figma.com/api/mcp/asset/ae3f8d7d-4534-4bca-b05e-1416a6b54f8e",
    x: 785,
    y: 235,
    w: 16,
    h: 11,
    kind: "star",
    delay: 0.4,
  },
  {
    id: "star-sic-7",
    src: "https://www.figma.com/api/mcp/asset/ae3f8d7d-4534-4bca-b05e-1416a6b54f8e",
    x: 646,
    y: 137,
    w: 16,
    h: 11,
    kind: "star",
    delay: 1.0,
  },
  {
    id: "star-sic-8",
    src: "https://www.figma.com/api/mcp/asset/b59305af-e030-4cb7-8002-76f2388c588f",
    x: 675,
    y: 603,
    w: 45,
    h: 31,
    kind: "star",
    delay: 0.5,
  },
  {
    id: "star-sic-9",
    src: "https://www.figma.com/api/mcp/asset/6543b997-3d2b-4f5d-8fa9-67739bb6071f",
    x: 563,
    y: 624,
    w: 45,
    h: 31,
    kind: "star",
    delay: 0.8,
  },
  {
    id: "star-sic-10",
    src: "https://www.figma.com/api/mcp/asset/6543b997-3d2b-4f5d-8fa9-67739bb6071f",
    x: 726,
    y: 752,
    w: 45,
    h: 31,
    kind: "star",
    delay: 1.4,
  },
  {
    id: "star-sic-11",
    src: "https://www.figma.com/api/mcp/asset/6543b997-3d2b-4f5d-8fa9-67739bb6071f",
    x: 586,
    y: 529,
    w: 31,
    h: 23,
    kind: "star",
    delay: 0.15,
  },
  {
    id: "star-sic-12",
    src: "https://www.figma.com/api/mcp/asset/6543b997-3d2b-4f5d-8fa9-67739bb6071f",
    x: 580,
    y: 108,
    w: 40,
    h: 41,
    kind: "star",
    delay: 1.2,
  },
];

export const HERO_IMAGES = {
  // Ambient blurred blobs sitting behind the navbar (node 1:3 "background")
  globeIllustration: "/images/globe.png",
  // Portrait photo (node 14:116)
  portrait: "/images/portrait.png",
};

// The 1440x1024 desktop artboard from Figma. Used to scale the pixel-perfect
// desktop layout down proportionally on narrower "desktop-class" viewports
// (lg breakpoint and above) before the layout switches to a hand-tuned
// stacked layout for tablet/mobile.
export const STAGE_WIDTH = 1440;
export const STAGE_HEIGHT = 1024;
