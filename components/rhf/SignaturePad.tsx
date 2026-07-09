"use client";

import { useRef, useState, useEffect } from "react";
import SignatureCanvas from "react-signature-canvas";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { Button } from "../buttons";
import { CustomLabel } from "../custom-label";

interface SignaturePadProps {
  name: string;
  defaultImage?: string | null;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  onChangeHandler?: (value: File | null) => void;
  [key: string]: unknown;
}

export default function SignaturePad({
  name,
  defaultImage = null,
  label,
  required = false,
  disabled = false,
  onChangeHandler,
}: SignaturePadProps) {
  const { control } = useFormContext();
  const [showSignCanvas, setShowSignCanvas] = useState(false);
  const [initialImage, setInitialImage] = useState<string | null>(defaultImage);
  const sigCanvas = useRef<SignatureCanvas | null>(null);

  useEffect(() => {
    if (defaultImage) {
      setShowSignCanvas(true);
      setInitialImage(defaultImage);
    } else {
      setShowSignCanvas(false);
    }
  }, [defaultImage]);

  const urlToFile = async (url: string): Promise<File> => {
    const arr = url.split(",");
    const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png";
    const data = atob(arr[1]);
    const n = data.length;
    const u8arr = new Uint8Array(n);
    for (let i = 0; i < n; ++i) {
      u8arr[i] = data.charCodeAt(i);
    }
    return new File([u8arr], `signature-${Date.now()}.png`, { type: mime });
  };

  const formatIntoPng = async (isClear: boolean): Promise<File | null> => {
    if (isClear || !sigCanvas.current || sigCanvas.current.isEmpty()) {
      return null;
    }
    const dataURL = sigCanvas.current.toDataURL();
    return urlToFile(dataURL);
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="flex w-full flex-col gap-1.5">
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <div
            className={cn(
              "w-full overflow-hidden rounded-lg border-[1.5px] border-divider bg-surface",
              !disabled && "flex justify-center",
              error && "border-error",
            )}
          >
            {showSignCanvas &&
              initialImage &&
              typeof initialImage === "string" &&
              initialImage.trim() !== "" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt="signature"
                  width={300}
                  height={135}
                  src={initialImage}
                />
              )}
            {!disabled && !showSignCanvas && (
              <SignatureCanvas
                penColor="#111827"
                onEnd={async () => {
                  const file = await formatIntoPng(false);
                  field.onChange(file);
                  onChangeHandler?.(file);
                }}
                canvasProps={{
                  style: { width: "100%", height: "135px" },
                }}
                ref={sigCanvas}
              />
            )}
          </div>
          <div>
            <div className="mt-2.5 flex justify-end">
              {!disabled && (
                <Button
                  variant="contained"
                  size="medium"
                  onClick={async () => {
                    setShowSignCanvas(false);
                    setInitialImage(null);
                    sigCanvas.current?.clear();
                    const cleared = await formatIntoPng(true);
                    field.onChange(cleared);
                    onChangeHandler?.(cleared);
                  }}
                >
                  Clear
                </Button>
              )}
            </div>
            {error?.message && (
              <p className="mt-1 text-[1.2rem] text-error">
                {String(error.message)}
              </p>
            )}
          </div>
        </div>
      )}
    />
  );
}
