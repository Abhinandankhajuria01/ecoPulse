"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { extractUploadData } from "@/app/actions/gemini";
import { useUser } from "@/components/user-provider";

export default function UploadCenterPage() {
  const { addLog } = useUser();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<null | {
    provider: string;
    amount: number;
    emissions: number;
    period: string;
  }>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setResult(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        const mimeType = file.type;
        
        try {
          const extracted = await extractUploadData(base64Data, mimeType);
          setResult(extracted);
          
          addLog({
            text: `Uploaded ${extracted.provider} receipt`,
            category: "Shopping",
            amount: extracted.emissions,
            unit: "kg CO₂"
          });
        } catch {
          alert("Unable to process document. Please confirm it is a valid, clear utility bill or itemized receipt.");
        } finally {
          setIsUploading(false);
        }
      };
      reader.onerror = () => {
        alert("Unable to read file contents.");
        setIsUploading(false);
      };
    } catch {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Upload Center</h1>
        <p className="text-muted-foreground">Upload your bills and receipts. Our AI will extract the data automatically.</p>
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <div className="bg-primary/5 p-12 flex flex-col items-center justify-center border-b border-border/40 border-dashed">
          <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-6 shadow-sm ring-1 ring-border">
            <UploadCloud className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">Drag & Drop your files here</h3>
          <p className="text-muted-foreground mb-6 text-center max-w-md">
            Support for PDF, JPG, and PNG up to 10MB. Perfect for electricity bills, flight tickets, and grocery receipts.
          </p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/png, image/jpeg, application/pdf"
          />
          <Button 
            onClick={() => fileInputRef.current?.click()} 
            disabled={isUploading} 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 rounded-xl h-12"
          >
            {isUploading ? "Analyzing Document..." : "Browse Files"}
          </Button>
        </div>
      </Card>

      {result && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="text-primary w-6 h-6" />
            Extraction Complete
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="glass-card border-none bg-primary/5">
              <CardContent className="p-6">
                <FileText className="w-8 h-8 text-primary mb-4" />
                <p className="text-sm text-muted-foreground">Provider</p>
                <p className="font-bold text-xl">{result.provider}</p>
                <p className="text-sm mt-1">{result.period}</p>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-none bg-secondary/5">
              <CardContent className="p-6">
                <AlertCircle className="w-8 h-8 text-secondary mb-4" />
                <p className="text-sm text-muted-foreground">Energy / Total Amount</p>
                <p className="font-bold text-3xl">{result.amount}</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-none bg-destructive/5">
              <CardContent className="p-6">
                <UploadCloud className="w-8 h-8 text-destructive mb-4" />
                <p className="text-sm text-muted-foreground">Estimated Emissions</p>
                <p className="font-bold text-3xl text-destructive">+{result.emissions} <span className="text-lg opacity-70 font-normal">kg CO₂</span></p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
