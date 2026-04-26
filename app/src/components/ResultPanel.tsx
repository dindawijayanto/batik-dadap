import { useEffect, useState } from "react";
import { MessageCircle, RotateCcw, Ruler, User, Shirt, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import TryOnCanvas from "./TryOnCanvas";
import { BODY_TYPE_LABELS, SIZE_LABELS } from "@/types/batik";
import type { BatikFabric, BodyType, ClothingType, Size } from "@/types/batik";
import { trpc } from "@/providers/trpc";

interface ResultPanelProps {
  fabric: BatikFabric | null;
  uploadedFabric: string | null;
  clothingType: ClothingType;
  height: number;
  weight: number;
  tailoringCost: number;
  onReset: () => void;
}

export default function ResultPanel({
  fabric,
  uploadedFabric,
  clothingType,
  height,
  weight,
  tailoringCost,
  onReset,
}: ResultPanelProps) {
  const [result, setResult] = useState<{
    bodyType: BodyType;
    size: Size;
    meters: number;
    totalPrice: number;
  } | null>(null);

  const fabricPrice = fabric?.pricePerMeter || 0;
  const fabricName = fabric?.name || "Kain Custom";
  const fabricImage = uploadedFabric || fabric?.image || null;

  // Use tRPC to get full estimate
  const estimateQuery = trpc.batik.getFullEstimate.useQuery(
    {
      height,
      weight,
      clothingType,
      fabricPricePerMeter: fabricPrice,
      tailoringCost,
    },
    { enabled: !!clothingType && (fabricPrice > 0 || !!uploadedFabric) }
  );

  useEffect(() => {
    if (estimateQuery.data) {
      setResult(estimateQuery.data);
    }
  }, [estimateQuery.data]);

  const getModelLabel = (type: ClothingType) => {
    const labels: Record<ClothingType, string> = {
      shirt: "Kemeja Pria",
      dress: "Dress Wanita",
      blouse: "Blouse Wanita",
    };
    return labels[type];
  };

  const generateWhatsAppMessage = () => {
    if (!result) return "";
    const msg = `
Halo! Saya tertarik memesan pakaian batik dari Virtual Try-On Anda.

*Detail Pesanan:*
- Kain: ${fabricName}
- Model: ${getModelLabel(clothingType)}
- Ukuran: ${SIZE_LABELS[result.size]}
- Tipe Tubuh: ${BODY_TYPE_LABELS[result.bodyType]}
- Estimasi Kain: ${result.meters.toFixed(1)} meter
- Harga Kain: Rp ${(fabricPrice * result.meters).toLocaleString("id-ID")}
- Biaya Jahit: Rp ${tailoringCost.toLocaleString("id-ID")}
- *Total: Rp ${result.totalPrice.toLocaleString("id-ID")}*

Mohon informasi lebih lanjut untuk proses pemesanan. Terima kasih!
    `.trim();
    return encodeURIComponent(msg);
  };

  const openWhatsApp = () => {
    const msg = generateWhatsAppMessage();
    // Generic WhatsApp link - MSME can customize the number
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  };

  if (!result) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mx-auto mb-4" />
          <p className="text-stone-500">Menghitung estimasi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-stone-800">Hasil Estimasi</h2>
        <p className="text-stone-500">Review pakaian batik Anda dan hubungi penjahit</p>
      </div>

      {/* Try-On Preview */}
      <Card className="overflow-hidden p-4">
        <div className="flex justify-center">
          <TryOnCanvas
            avatarType={result.bodyType}
            clothingType={clothingType}
            fabricImage={fabricImage}
            width={300}
            height={440}
          />
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-3 bg-gradient-to-br from-amber-50 to-white border-amber-200">
          <div className="flex items-center gap-2 mb-1">
            <User className="h-4 w-4 text-amber-600" />
            <span className="text-xs text-stone-500">Tipe Tubuh</span>
          </div>
          <p className="font-bold text-stone-800">{BODY_TYPE_LABELS[result.bodyType]}</p>
        </Card>
        <Card className="p-3 bg-gradient-to-br from-amber-50 to-white border-amber-200">
          <div className="flex items-center gap-2 mb-1">
            <Shirt className="h-4 w-4 text-amber-600" />
            <span className="text-xs text-stone-500">Ukuran</span>
          </div>
          <p className="font-bold text-stone-800">{SIZE_LABELS[result.size]}</p>
        </Card>
        <Card className="p-3 bg-gradient-to-br from-amber-50 to-white border-amber-200">
          <div className="flex items-center gap-2 mb-1">
            <Ruler className="h-4 w-4 text-amber-600" />
            <span className="text-xs text-stone-500">Kain Dibutuhkan</span>
          </div>
          <p className="font-bold text-stone-800">{result.meters.toFixed(1)} meter</p>
        </Card>
        <Card className="p-3 bg-gradient-to-br from-amber-50 to-white border-amber-200">
          <div className="flex items-center gap-2 mb-1">
            <Banknote className="h-4 w-4 text-amber-600" />
            <span className="text-xs text-stone-500">Harga Kain</span>
          </div>
          <p className="font-bold text-stone-800">
            Rp {(fabricPrice * result.meters).toLocaleString("id-ID")}
          </p>
        </Card>
      </div>

      {/* Price Breakdown */}
      <Card className="p-4 space-y-3">
        <h3 className="font-semibold text-stone-800">Rincian Harga</h3>
        <Separator />
        <div className="flex justify-between text-sm">
          <span className="text-stone-500">Kain ({result.meters.toFixed(1)}m × Rp {fabricPrice.toLocaleString("id-ID")})</span>
          <span className="text-stone-700">Rp {(fabricPrice * result.meters).toLocaleString("id-ID")}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-stone-500">Biaya Jahit</span>
          <span className="text-stone-700">Rp {tailoringCost.toLocaleString("id-ID")}</span>
        </div>
        <Separator />
        <div className="flex justify-between">
          <span className="font-bold text-stone-800">Total Estimasi</span>
          <span className="font-bold text-amber-700 text-lg">
            Rp {result.totalPrice.toLocaleString("id-ID")}
          </span>
        </div>
      </Card>

      {/* Actions */}
      <div className="space-y-3">
        <Button
          onClick={openWhatsApp}
          className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold"
        >
          <MessageCircle className="h-5 w-5 mr-2" />
          Pesan via WhatsApp
        </Button>

        <Button
          variant="outline"
          onClick={onReset}
          className="w-full h-12 border-stone-300 text-stone-600 hover:bg-stone-50"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Mulai Ulang
        </Button>
      </div>
    </div>
  );
}
