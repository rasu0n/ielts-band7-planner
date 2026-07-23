"use client";

import { Download, RotateCcw, Upload } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { ProgressBundle } from "@/lib/plan/types";

interface ExportImportProps {
  onExport: () => ProgressBundle;
  onImport: (b: ProgressBundle) => boolean;
  onReset: () => void;
  variant?: "sidebar" | "row";
}

export function ExportImport({
  onExport,
  onImport,
  onReset,
  variant = "sidebar",
}: ExportImportProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const bundle = onExport();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const date = new Date().toISOString().slice(0, 10);
    a.download = `ielts-band7-progreso-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Progreso exportado", {
      description: `Archivo guardado · ${Object.keys(bundle.progress.tasks).length} tareas`,
    });
  };

  const handleImportClick = () => fileRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const bundle = JSON.parse(text) as ProgressBundle;
      const ok = onImport(bundle);
      if (ok) {
        toast.success("Progreso importado", {
          description: `${Object.keys(bundle.progress.tasks).length} tareas restauradas`,
        });
      } else {
        toast.error("Archivo inválido", {
          description: "El archivo no tiene el formato esperado.",
        });
      }
    } catch {
      toast.error("Error al leer el archivo");
    }
    e.target.value = "";
  };

  if (variant === "row") {
    return (
      <>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExport} className="gap-1.5">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
          <Button variant="outline" size="sm" onClick={handleImportClick} className="gap-1.5">
            <Upload className="h-4 w-4" />
            Importar
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            className="gap-1.5 text-destructive hover:text-destructive"
          >
            <RotateCcw className="h-4 w-4" />
            Reiniciar
          </Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFile}
          className="hidden"
        />
      </>
    );
  }

  return (
    <div className="space-y-1">
      <Button
        variant="ghost"
        size="sm"
        className="w-full justify-start"
        onClick={handleExport}
      >
        <Download className="mr-2 h-4 w-4" />
        Exportar progreso
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="w-full justify-start"
        onClick={handleImportClick}
      >
        <Upload className="mr-2 h-4 w-4" />
        Importar progreso
      </Button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}
