import { useState, useEffect } from "react";
import { Ruler, Weight, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

interface BodyInputProps {
  height: number;
  weight: number;
  onChange: (height: number, weight: number) => void;
}

export default function BodyInput({ height, weight, onChange }: BodyInputProps) {
  const [localHeight, setLocalHeight] = useState(height);
  const [localWeight, setLocalWeight] = useState(weight);

  useEffect(() => {
    onChange(localHeight, localWeight);
  }, [localHeight, localWeight, onChange]);

  // Calculate BMI for display
  const bmi = localWeight / ((localHeight / 100) ** 2);
  const bmiLabel = bmi < 20 ? "Kurus" : bmi < 25 ? "Sedang" : "Besar";
  const bmiColor = bmi < 20 ? "text-blue-600" : bmi < 25 ? "text-green-600" : "text-orange-600";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-stone-800">Data Tubuh</h2>
        <p className="text-stone-500">Masukkan tinggi dan berat badan untuk estimasi ukuran</p>
      </div>

      <Card className="p-6 space-y-6">
        {/* Height Input */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="height" className="flex items-center gap-2 text-stone-700">
              <Ruler className="h-4 w-4 text-amber-600" />
              Tinggi Badan
            </Label>
            <span className="font-medium text-stone-800">{localHeight} cm</span>
          </div>
          <Slider
            value={[localHeight]}
            onValueChange={(v) => setLocalHeight(v[0])}
            min={140}
            max={220}
            step={1}
            className="w-full"
          />
          <div className="flex items-center gap-2">
            <Input
              id="height"
              type="number"
              value={localHeight}
              onChange={(e) => setLocalHeight(Number(e.target.value))}
              min={100}
              max={250}
              className="w-24"
            />
            <span className="text-sm text-stone-500">cm</span>
          </div>
        </div>

        {/* Weight Input */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="weight" className="flex items-center gap-2 text-stone-700">
              <Weight className="h-4 w-4 text-amber-600" />
              Berat Badan
            </Label>
            <span className="font-medium text-stone-800">{localWeight} kg</span>
          </div>
          <Slider
            value={[localWeight]}
            onValueChange={(v) => setLocalWeight(v[0])}
            min={30}
            max={150}
            step={1}
            className="w-full"
          />
          <div className="flex items-center gap-2">
            <Input
              id="weight"
              type="number"
              value={localWeight}
              onChange={(e) => setLocalWeight(Number(e.target.value))}
              min={30}
              max={200}
              className="w-24"
            />
            <span className="text-sm text-stone-500">kg</span>
          </div>
        </div>
      </Card>

      {/* BMI Preview */}
      <Card className="p-4 bg-gradient-to-r from-amber-50 to-stone-50 border-amber-200">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-amber-100 p-2">
            <User className="h-5 w-5 text-amber-700" />
          </div>
          <div>
            <p className="text-sm text-stone-500">Prediksi Tipe Tubuh</p>
            <p className={`font-bold ${bmiColor}`}>
              {bmiLabel} (BMI: {bmi.toFixed(1)})
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
