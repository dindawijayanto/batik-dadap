import { useState, useCallback } from "react";
import type { BatikFabric, BodyType, ClothingType, Size, WizardState } from "@/types/batik";

export function useBatikWizard() {
  const [state, setState] = useState<WizardState>({
    step: 0,
    selectedFabric: null,
    selectedModel: null,
    uploadedFabric: null,
    height: 170,
    weight: 65,
    bodyType: null,
    size: null,
    estimatedMeters: null,
    totalPrice: null,
    tailoringCost: 50000,
  });

  const setStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, step }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => ({ ...prev, step: Math.min(prev.step + 1, 3) }));
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => ({ ...prev, step: Math.max(prev.step - 1, 0) }));
  }, []);

  const selectFabric = useCallback((fabric: BatikFabric | null) => {
    setState((prev) => ({ ...prev, selectedFabric: fabric, uploadedFabric: null }));
  }, []);

  const setUploadedFabric = useCallback((dataUrl: string | null) => {
    setState((prev) => ({ ...prev, uploadedFabric: dataUrl, selectedFabric: null }));
  }, []);

  const selectModel = useCallback((model: ClothingType | null) => {
    setState((prev) => ({ ...prev, selectedModel: model }));
  }, []);

  const setBodyMetrics = useCallback((height: number, weight: number) => {
    setState((prev) => ({ ...prev, height, weight }));
  }, []);

  const setResults = useCallback((
    bodyType: BodyType,
    size: Size,
    estimatedMeters: number,
    totalPrice: number
  ) => {
    setState((prev) => ({
      ...prev,
      bodyType,
      size,
      estimatedMeters,
      totalPrice,
    }));
  }, []);

  const reset = useCallback(() => {
    setState({
      step: 0,
      selectedFabric: null,
      selectedModel: null,
      uploadedFabric: null,
      height: 170,
      weight: 65,
      bodyType: null,
      size: null,
      estimatedMeters: null,
      totalPrice: null,
      tailoringCost: 50000,
    });
  }, []);

  const canProceed = useCallback(() => {
    switch (state.step) {
      case 0:
        return !!state.selectedFabric || !!state.uploadedFabric;
      case 1:
        return !!state.selectedModel;
      case 2:
        return state.height > 0 && state.weight > 0;
      case 3:
        return true;
      default:
        return false;
    }
  }, [state.step, state.selectedFabric, state.uploadedFabric, state.selectedModel, state.height, state.weight]);

  const getActiveFabricImage = useCallback(() => {
    return state.uploadedFabric || state.selectedFabric?.image || null;
  }, [state.uploadedFabric, state.selectedFabric]);

  return {
    state,
    setStep,
    nextStep,
    prevStep,
    selectFabric,
    setUploadedFabric,
    selectModel,
    setBodyMetrics,
    setResults,
    reset,
    canProceed,
    getActiveFabricImage,
  };
}
