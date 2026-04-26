import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";

// Rule-based body type calculator
function bodyTypeCalculator(height: number, weight: number): "slim" | "medium" | "large" {
  const bmi = weight / ((height / 100) ** 2);
  if (bmi < 20) return "slim";
  if (bmi < 25) return "medium";
  return "large";
}

// Size mapper from body type
function sizeMapper(bodyType: "slim" | "medium" | "large"): "S" | "M" | "L" {
  const map = { slim: "S", medium: "M", large: "L" } as const;
  return map[bodyType];
}

// Fabric estimation rules (meters)
const FABRIC_RULES = {
  shirt: { S: 1.8, M: 2.0, L: 2.3 },
  dress: { S: 2.0, M: 2.5, L: 3.0 },
  blouse: { S: 1.5, M: 1.8, L: 2.1 },
} as const;

function fabricEstimator(
  clothingType: "shirt" | "dress" | "blouse",
  size: "S" | "M" | "L"
): number {
  return FABRIC_RULES[clothingType][size];
}

// Price calculator
function priceCalculator(
  fabricPricePerMeter: number,
  estimatedMeter: number,
  tailoringCost: number
): number {
  return fabricPricePerMeter * estimatedMeter + tailoringCost;
}

export const batikRouter = createRouter({
  calculateBodyType: publicQuery
    .input(
      z.object({
        height: z.number().min(100).max(250),
        weight: z.number().min(30).max(200),
      })
    )
    .query(({ input }) => {
      const bodyType = bodyTypeCalculator(input.height, input.weight);
      const size = sizeMapper(bodyType);
      return { bodyType, size };
    }),

  estimateFabric: publicQuery
    .input(
      z.object({
        clothingType: z.enum(["shirt", "dress", "blouse"]),
        size: z.enum(["S", "M", "L"]),
      })
    )
    .query(({ input }) => {
      const meters = fabricEstimator(input.clothingType, input.size);
      return { meters };
    }),

  calculatePrice: publicQuery
    .input(
      z.object({
        fabricPricePerMeter: z.number().min(0),
        estimatedMeter: z.number().min(0),
        tailoringCost: z.number().min(0).default(50000),
      })
    )
    .query(({ input }) => {
      const totalPrice = priceCalculator(
        input.fabricPricePerMeter,
        input.estimatedMeter,
        input.tailoringCost
      );
      return { totalPrice };
    }),

  getFullEstimate: publicQuery
    .input(
      z.object({
        height: z.number().min(100).max(250),
        weight: z.number().min(30).max(200),
        clothingType: z.enum(["shirt", "dress", "blouse"]),
        fabricPricePerMeter: z.number().min(0),
        tailoringCost: z.number().min(0).default(50000),
      })
    )
    .query(({ input }) => {
      const bodyType = bodyTypeCalculator(input.height, input.weight);
      const size = sizeMapper(bodyType);
      const meters = fabricEstimator(input.clothingType, size);
      const totalPrice = priceCalculator(
        input.fabricPricePerMeter,
        meters,
        input.tailoringCost
      );
      return {
        bodyType,
        size,
        meters,
        totalPrice,
      };
    }),
});
