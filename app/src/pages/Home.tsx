import { useEffect, useCallback } from "react";
import { ChevronRight, ChevronLeft, Sparkles, User, Shirt, Ruler, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useBatikWizard } from "@/hooks/useBatikWizard";
import FabricCatalog from "@/components/FabricCatalog";
import ModelSelector from "@/components/ModelSelector";
import BodyInput from "@/components/BodyInput";
import ResultPanel from "@/components/ResultPanel";
import TryOnCanvas from "@/components/TryOnCanvas";
import { BODY_TYPE_LABELS, SIZE_LABELS } from "@/types/batik";
import { trpc } from "@/providers/trpc";

const STEPS = [
  { label: "Kain", icon: Sparkles },
  { label: "Model", icon: Shirt },
  { label: "Tubuh", icon: User },
  { label: "Hasil", icon: Banknote },
];

export default function Home() {
  const {
    state,
    setStep,
    nextStep,
    prevStep,
    selectFabric,
    setUploadedFabric,
    selectModel,
    setBodyMetrics,
    reset,
    canProceed,
    getActiveFabricImage,
  } = useBatikWizard();

  // For live preview calculation
  const { data: previewData } = trpc.batik.calculateBodyType.useQuery(
    { height: state.height, weight: state.weight },
    { enabled: state.step >= 2 }
  );

  // Get fabric image for preview
  const activeFabricImage = getActiveFabricImage();

  // Determine preview avatar type
  const previewBodyType = previewData?.bodyType || "medium";

  const handleNext = useCallback(() => {
    if (!canProceed()) return;
    nextStep();
  }, [canProceed, nextStep]);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state.step]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-amber-50/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-amber-700 rounded-lg p-1.5">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-stone-800 text-lg leading-tight">Batik Dadap Try-On</h1>
              <p className="text-sm text-stone-500">Coba virtual batik sebelum beli!</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-xs text-stone-500 bg-stone-100 rounded-full px-3 py-1">
            <span className="font-medium text-amber-700">{STEPS[state.step].label}</span>
            <span>Step {state.step + 1} of {STEPS.length}</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-lg mx-auto">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === state.step;
              const isCompleted = idx < state.step;
              return (
                <button
                  key={step.label}
                  onClick={() => setStep(idx)}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? "bg-amber-600 text-white shadow-md scale-110"
                        : isCompleted
                        ? "bg-amber-100 text-amber-700"
                        : "bg-stone-100 text-stone-400"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={`text-xs font-medium transition-colors ${
                      isActive ? "text-amber-700" : isCompleted ? "text-stone-600" : "text-stone-400"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Progress bar */}
          <div className="mt-4 h-1 bg-stone-100 rounded-full max-w-lg mx-auto overflow-hidden">
            <div
              className="h-full bg-amber-600 transition-all duration-500"
              style={{ width: `${((state.step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Preview Panel (Sticky on desktop) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-4">
              <Card className="p-4 bg-white shadow-md">
                <h3 className="text-sm font-semibold text-stone-700 mb-3 text-center">Preview Virtual Try-On</h3>
                <div className="flex justify-center">
                  <TryOnCanvas
                    avatarType={previewBodyType}
                    clothingType={state.selectedModel || "shirt"}
                    fabricImage={activeFabricImage}
                    width={280}
                    height={400}
                  />
                </div>

                {/* Quick Info */}
                <div className="mt-4 space-y-2">
                  <Separator />
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-amber-600" />
                      <span className="text-stone-500">Tipe:</span>
                      <span className="font-medium text-stone-700">
                        {previewData ? BODY_TYPE_LABELS[previewData.bodyType] : "-"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shirt className="h-3.5 w-3.5 text-amber-600" />
                      <span className="text-stone-500">Ukuran:</span>
                      <span className="font-medium text-stone-700">
                        {previewData ? SIZE_LABELS[previewData.size] : "-"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler className="h-3.5 w-3.5 text-amber-600" />
                      <span className="text-stone-500">Kain:</span>
                      <span className="font-medium text-stone-700">
                        {state.selectedFabric?.name || (state.uploadedFabric ? "Custom" : "-")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Banknote className="h-3.5 w-3.5 text-amber-600" />
                      <span className="text-stone-500">Harga:</span>
                      <span className="font-medium text-stone-700">
                        {state.selectedFabric ? `Rp ${state.selectedFabric.pricePerMeter.toLocaleString("id-ID")}/m` : "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Right: Step Content */}
          <div className="lg:col-span-7">
            <Card className="p-6 shadow-sm">
              {state.step === 0 && (
                <FabricCatalog
                  selected={state.selectedFabric}
                  uploaded={state.uploadedFabric}
                  onSelect={selectFabric}
                  onUpload={setUploadedFabric}
                />
              )}
              {state.step === 1 && (
                <ModelSelector
                  selected={state.selectedModel}
                  onSelect={selectModel}
                />
              )}
              {state.step === 2 && (
                <BodyInput
                  height={state.height}
                  weight={state.weight}
                  onChange={setBodyMetrics}
                />
              )}
              {state.step === 3 && state.selectedModel && (
                <ResultPanel
                  fabric={state.selectedFabric}
                  uploadedFabric={state.uploadedFabric}
                  clothingType={state.selectedModel}
                  height={state.height}
                  weight={state.weight}
                  tailoringCost={state.tailoringCost}
                  onReset={reset}
                />
              )}
            </Card>

            {/* Navigation Buttons */}
            {state.step < 3 && (
              <div className="flex items-center justify-between mt-6">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={state.step === 0}
                  className="border-stone-300 text-stone-600 disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Kembali
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="bg-amber-700 hover:bg-amber-800 text-white disabled:opacity-50"
                >
                  {state.step === 2 ? "Lihat Hasil" : "Lanjut"}
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-amber-700 rounded-lg p-1">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-stone-700">Batik Dadap Try-On</span>
            </div>
            <p className="text-sm text-stone-500 text-center">
              © 2024 Batik Dadap. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
