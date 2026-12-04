export type Project = { slug: string; title: string; kind: string; blurb: string; src: string; youtube?: string; poster: string; duration: string; format: string };

// To serve a video from YouTube instead of this server, add its video id (the part
// after v= or /shorts/) as `youtube: "xxxxxxxxxxx"`. Without it the local file in src is used.
export const projects: Project[] = [
  { slug: "coffee-vibes", poster: "/work/posters/coffee-vibes.jpg", title: "Coffee Vibes", kind: "Brand Animation", blurb: "A warm, playful menu animation with bold, appetizing motion.", src: "/work/coffee-vibes.mp4", youtube: "1_Ky18prFfQ", duration: "0:15", format: "Vertical 9:16" },
  { slug: "energy-drink-reveal", poster: "/work/posters/energy-drink-reveal.jpg", title: "Energy Drink Reveal", kind: "Product Animation", blurb: "A high-energy product reveal designed for social launches.", src: "/work/energy-drink-reveal.mp4", youtube: "endZg0dFvr4", duration: "0:20", format: "Vertical 9:16" },
  { slug: "product-reveal", poster: "/work/posters/product-reveal.jpg", title: "Product Reveal", kind: "Product Animation", blurb: "A short, punchy reveal that puts the product front and center.", src: "/work/product-reveal.mp4", youtube: "toDJmbjppx4", duration: "0:06", format: "Vertical 9:16" },
  { slug: "product-showcase", poster: "/work/posters/product-showcase.jpg", title: "Product Showcase", kind: "Product Animation", blurb: "A clean showcase loop highlighting form, light and detail.", src: "/work/product-showcase.mp4", youtube: "UUdrHcM0o-c", duration: "0:11", format: "Vertical 3:4" },
  { slug: "product-showcase-ii", poster: "/work/posters/product-showcase-ii.jpg", title: "Product Showcase II", kind: "Product Animation", blurb: "A second take on the showcase with a different pace and framing.", src: "/work/product-showcase-2.mp4", youtube: "rEPz2IRn0Fw", duration: "0:09", format: "Vertical 9:16" },
];

export const kinds = Array.from(new Set(projects.map((p) => p.kind)));
