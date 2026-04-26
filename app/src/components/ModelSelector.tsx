import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CLOTHING_MODELS } from "@/types/batik";
import type { ClothingType } from "@/types/batik";

interface ModelSelectorProps {
  selected: ClothingType | null;
  onSelect: (model: ClothingType | null) => void;
}

export default function ModelSelector({ selected, onSelect }: ModelSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-stone-800">Pilih Model Pakaian</h2>
        <p className="text-stone-500">Pilih jenis pakaian yang ingin Anda buat</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {CLOTHING_MODELS.map((model) => {
          const isSelected = selected === model.id;
          return (
            <Card
              key={model.id}
              className={`cursor-pointer overflow-hidden transition-all hover:shadow-md ${
                isSelected ? "ring-2 ring-amber-600 shadow-md" : "ring-1 ring-stone-200"
              }`}
              onClick={() => onSelect(isSelected ? null : model.id)}
            >
              <div className="relative aspect-[3/4] bg-gradient-to-b from-stone-50 to-stone-100 p-4">
                <img
                  src={model.image}
                  alt={model.name}
                  className="h-full w-full object-contain"
                />
                {isSelected && (
                  <div className="absolute right-2 top-2 rounded-full bg-amber-600 p-1.5 shadow-sm">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-stone-800">{model.name}</h3>
                <p className="text-sm text-stone-500">{model.description}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
