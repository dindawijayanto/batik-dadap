import { useState, useRef } from "react";
import { Check, Upload } from "lucide-react";
import { Card } from "@/components/ui/card";
import { DEFAULT_FABRICS } from "@/types/batik";
import type { BatikFabric } from "@/types/batik";

interface FabricCatalogProps {
  selected: BatikFabric | null;
  uploaded: string | null;
  onSelect: (fabric: BatikFabric | null) => void;
  onUpload: (dataUrl: string | null) => void;
}

export default function FabricCatalog({ selected, uploaded, onSelect, onUpload }: FabricCatalogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onUpload(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onUpload(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-stone-800">Pilih Kain Batik</h2>
        <p className="text-stone-500">Pilih dari katalog atau unggah foto kain Anda</p>
      </div>

      {/* Upload Area */}
      <Card
        className={`border-2 border-dashed p-6 cursor-pointer transition-colors ${
          dragOver ? "border-amber-500 bg-amber-50" : "border-stone-300 hover:border-amber-400"
        }`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="rounded-full bg-amber-100 p-3">
            <Upload className="h-6 w-6 text-amber-700" />
          </div>
          <div className="text-center">
            <p className="font-medium text-stone-700">Unggah Foto Kain</p>
            <p className="text-sm text-stone-500">Seret file atau klik untuk memilih</p>
          </div>
          {uploaded && (
            <div className="relative mt-2">
              <img
                src={uploaded}
                alt="Uploaded"
                className="h-24 w-24 rounded-lg object-cover ring-2 ring-amber-500"
              />
              <div className="absolute -right-2 -top-2 rounded-full bg-amber-500 p-1">
                <Check className="h-3 w-3 text-white" />
              </div>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </Card>

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-stone-200" />
        <span className="text-sm text-stone-400">atau pilih dari katalog</span>
        <div className="h-px flex-1 bg-stone-200" />
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-2 gap-4">
        {DEFAULT_FABRICS.map((fabric) => {
          const isSelected = selected?.id === fabric.id;
          return (
            <Card
              key={fabric.id}
              className={`cursor-pointer overflow-hidden transition-all hover:shadow-md ${
                isSelected ? "ring-2 ring-amber-600 shadow-md" : "ring-1 ring-stone-200"
              }`}
              onClick={() => {
                onUpload(null);
                onSelect(isSelected ? null : fabric);
              }}
            >
              <div className="relative aspect-square">
                <img
                  src={fabric.image}
                  alt={fabric.name}
                  className="h-full w-full object-cover"
                />
                {isSelected && (
                  <div className="absolute right-2 top-2 rounded-full bg-amber-600 p-1.5 shadow-sm">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-stone-800">{fabric.name}</h3>
                <p className="text-sm text-stone-500">{fabric.motif} · {fabric.origin}</p>
                <p className="mt-1 font-medium text-amber-700">
                  Rp {fabric.pricePerMeter.toLocaleString("id-ID")}/m
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
