export interface BatikFabric {
  id: string;
  name: string;
  pricePerMeter: number;
  image: string;
  motif: string;
  origin?: string;
}

export type ClothingType = "shirt" | "dress" | "blouse";
export type BodyType = "slim" | "medium" | "large";
export type Size = "S" | "M" | "L";

export interface WizardState {
  step: number;
  selectedFabric: BatikFabric | null;
  selectedModel: ClothingType | null;
  uploadedFabric: string | null;
  height: number;
  weight: number;
  bodyType: BodyType | null;
  size: Size | null;
  estimatedMeters: number | null;
  totalPrice: number | null;
  tailoringCost: number;
}

export const DEFAULT_FABRICS: BatikFabric[] = [
  {
    id: "batik1",
    name: "Parang Klasik",
    pricePerMeter: 150000,
    image: "/images/batik1.jpg",
    motif: "Parang Rusak",
    origin: "Yogyakarta",
  },
  {
    id: "batik2",
    name: "Kawung Emas",
    pricePerMeter: 180000,
    image: "/images/batik2.jpg",
    motif: "Kawung",
    origin: "Solo",
  },
  {
    id: "batik3",
    name: "Mega Mendung",
    pricePerMeter: 200000,
    image: "/images/batik3.jpg",
    motif: "Mega Mendung",
    origin: "Cirebon",
  },
  {
    id: "batik4",
    name: "Sogan Jogja",
    pricePerMeter: 175000,
    image: "/images/batik4.jpg",
    motif: "Buketan",
    origin: "Yogyakarta",
  },
];

export const CLOTHING_MODELS = [
  {
    id: "shirt" as ClothingType,
    name: "Kemeja Pria",
    nameEn: "Men's Shirt",
    image: "/images/clothing-shirt.png",
    description: "Kemeja lengan pendek dengan kerah",
  },
  {
    id: "dress" as ClothingType,
    name: "Dress Wanita",
    nameEn: "Women's Dress",
    image: "/images/clothing-dress.png",
    description: "Dress A-line lutut dengan lengan pendek",
  },
  {
    id: "blouse" as ClothingType,
    name: "Blouse Wanita",
    nameEn: "Women's Blouse",
    image: "/images/clothing-blouse.png",
    description: "Blouse lengan pendek pas di badan",
  },
];

export const AVATAR_IMAGES: Record<BodyType, string> = {
  slim: "/images/avatar-slim.png",
  medium: "/images/avatar-medium.png",
  large: "/images/avatar-large.png",
};

export const BODY_TYPE_LABELS: Record<BodyType, string> = {
  slim: "Kurus",
  medium: "Sedang",
  large: "Besar",
};

export const SIZE_LABELS: Record<Size, string> = {
  S: "Kecil (S)",
  M: "Sedang (M)",
  L: "Besar (L)",
};
