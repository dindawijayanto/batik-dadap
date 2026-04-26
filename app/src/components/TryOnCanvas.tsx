import { useEffect, useRef, useCallback } from "react";
import type { BodyType, ClothingType } from "@/types/batik";

interface TryOnCanvasProps {
  avatarType: BodyType;
  clothingType: ClothingType;
  fabricImage: string | null;
  width?: number;
  height?: number;
}

export default function TryOnCanvas({
  avatarType,
  clothingType,
  fabricImage,
  width = 320,
  height = 480,
}: TryOnCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const baseImg = new Image();
    const maskImg = new Image();
    const fabricImg = new Image();

    baseImg.crossOrigin = "anonymous";
    maskImg.crossOrigin = "anonymous";
    if (fabricImage) fabricImg.crossOrigin = "anonymous";

    let loaded = 0;
    const total = fabricImage ? 3 : 2;

    const onLoad = () => {
      loaded++;
      if (loaded < total) return;

      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(baseImg, 0, 0, width, height);

      if (fabricImage && fabricImg.complete && fabricImg.naturalWidth > 0) {
        const patternCanvas = document.createElement("canvas");
        patternCanvas.width = fabricImg.naturalWidth;
        patternCanvas.height = fabricImg.naturalHeight;
        const patCtx = patternCanvas.getContext("2d")!;
        patCtx.drawImage(fabricImg, 0, 0);
        const pattern = ctx.createPattern(patternCanvas, "repeat")!;

        const maskCanvas = document.createElement("canvas");
        maskCanvas.width = width;
        maskCanvas.height = height;
        const mCtx = maskCanvas.getContext("2d")!;

        mCtx.drawImage(maskImg, 0, 0, width, height);
        
        mCtx.globalCompositeOperation = "source-in";
        mCtx.fillStyle = pattern;
        mCtx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(maskCanvas, 0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
    };

    baseImg.onload = onLoad;
    maskImg.onload = onLoad;
    if (fabricImage) fabricImg.onload = onLoad;

    baseImg.src = `/images/models/${avatarType}-${clothingType}-base.png`;
    maskImg.src = `/images/models/${avatarType}-${clothingType}-mask.png`;
    
    if (fabricImage) fabricImg.src = fabricImage;

  }, [avatarType, clothingType, fabricImage, width, height]);

  useEffect(() => {
    const timer = setTimeout(() => render(), 50);
    return () => clearTimeout(timer);
  }, [render]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="rounded-xl bg-white shadow-lg object-cover"
      style={{ width: "100%", maxWidth: `${width}px`, height: "auto" }}
    />
  );
}