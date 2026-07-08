import fs from "fs";
import path from "path";

export type ProductImageData = {
  src: string;
  alt: string;
};

export type ProductCardData = {
  title: string;
  description: string;
  category: string;
  folder: string;
  images: ProductImageData[];
  thumbnail: ProductImageData;
  previewImages: ProductImageData[];
};

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const productsDirectory = path.join(process.cwd(), "public", "products");

function formatToken(token: string) {
  const lower = token.toLowerCase();
  const acronyms = new Set(["rhp", "nsk", "fag", "ntn", "skf", "timken", "hrc", "vee", "v"]);

  if (acronyms.has(lower)) {
    return lower.toUpperCase();
  }

  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function createAltText(filename: string) {
  const baseName = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\b\d+\b/g, "").trim();

  if (!baseName) {
    return "Product image";
  }

  const words = baseName.split(/\s+/).filter(Boolean);
  const lowerWords = words.map((word) => word.toLowerCase());

  if (lowerWords.some((word) => word.includes("team")) || lowerWords.some((word) => word.includes("office"))) {
    const normalized = words.map(formatToken).join(" ");
    return normalized || "Team photo";
  }

  const descriptorWords = new Set([
    "boxed",
    "branded",
    "closeup",
    "loose",
    "generic",
    "watermarked",
    "poster",
    "datasheet",
    "illustration",
    "banner",
    "flyer",
    "stacked",
    "stack",
    "pile",
    "photo",
    "product",
    "collection",
    "kit",
    "set",
    "combo",
    "crates",
    "crate",
    "blue",
    "green",
    "outdoor",
    "with",
    "and",
    "the",
    "for",
    "of",
  ]);

  const descriptor = words.find((word) => descriptorWords.has(word.toLowerCase()));
  const meaningfulWords = words.filter((word) => !descriptorWords.has(word.toLowerCase()));
  const title = meaningfulWords.map(formatToken).join(" ");

  if (descriptor && title) {
    return `${title}, ${formatToken(descriptor)}`;
  }

  if (title) {
    return title;
  }

  return words.map(formatToken).join(" ");
}

function getFolderImages(folderName: string): ProductImageData[] {
  const folderPath = path.join(productsDirectory, folderName);

  if (!fs.existsSync(folderPath)) {
    return [];
  }

  const files = fs
    .readdirSync(folderPath)
    .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  return files.map((file) => ({
    src: `/products/${folderName}/${file}`,
    alt: createAltText(file),
  }));
}

const productCatalog = [
  {
    title: "Bearings",
    description: "NSK, FAG, NTN, SKF and Timken bearings for industrial reliability.",
    category: "Bearings",
    folder: "Bearings",
  },
  {
    title: "Belt Fasteners",
    description: "Reliable fasteners and belt accessories for secure power transmission assemblies.",
    category: "Belt Fasteners",
    folder: "Belt-Fasteners",
  },
  {
    title: "Couplings",
    description: "Flexible couplings designed to absorb shock and maintain alignment in demanding systems.",
    category: "Couplings",
    folder: "Couplings",
  },
  {
    title: "Elevator Buckets & Fasteners",
    description: "Durable elevator buckets and fastening solutions for materials handling operations.",
    category: "Elevator Buckets & Fasteners",
    folder: "Elevator-Buckets-Fasteners",
  },
  {
    title: "Oil Seals",
    description: "High-performance sealing components to protect rotating equipment and reduce leakage.",
    category: "Oil Seals",
    folder: "Oil-Seals",
  },
  {
    title: "Pulleys",
    description: "Pulley systems and accessories for efficient belt-driven power transmission.",
    category: "Pulleys",
    folder: "Pulleys",
  },
  {
    title: "Sprockets",
    description: "Precision sprockets for chain drives across industrial manufacturing and logistics.",
    category: "Sprockets",
    folder: "Sprockets",
  },
  {
    title: "Transmission Chains",
    description: "Robust chain products built for heavy-duty transmission and conveying applications.",
    category: "Transmission Chains",
    folder: "Transmission-Chains",
  },
  {
    title: "Vee Belts",
    description: "Classical and wedge belt solutions for smooth, reliable power transmission.",
    category: "Vee Belts",
    folder: "Vee-Belts",
  },
] as const;

export function getProductCards(): ProductCardData[] {
  return productCatalog.map((product) => {
    const images = getFolderImages(product.folder);
    const thumbnail = images[0] ?? { src: "/products/placeholder.jpg", alt: `${product.title} product image` };

    return {
      ...product,
      images,
      thumbnail,
      previewImages: images.slice(0, 3),
    };
  });
}

export function getTeamImages(): ProductImageData[] {
  return getFolderImages("Team-About-Us");
}
