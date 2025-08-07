"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function QRGenerator() {
  const [url, setUrl] = useState("");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [qrSize, setQrSize] = useState(300);

  const generateQRCode = async () => {
    if (!url.trim()) {
      setError("Please enter a URL or text");
      return;
    }

    setIsGenerating(true);
    setError("");

    try {
      const dataUrl = await QRCode.toDataURL(url, {
        width: qrSize,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF"
        },
        errorCorrectionLevel: 'M'
      });
      setQrCodeDataUrl(dataUrl);
    } catch (err) {
      setError("Failed to generate QR code. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadQRCode = () => {
    if (!qrCodeDataUrl) return;
    
    const link = document.createElement("a");
    link.download = `qr-code-${Date.now()}.png`;
    link.href = qrCodeDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearAll = () => {
    setUrl("");
    setQrCodeDataUrl("");
    setError("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      generateQRCode();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            QR Code Generator
          </CardTitle>
          <CardDescription className="text-center">
            Generate QR codes from URLs, text, or any content you want to share
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="url">Enter URL or Text</Label>
            <Textarea
              id="url"
              placeholder="https://example.com or any text you want to encode..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyPress}
              className="min-h-[100px]"
            />
            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}
            <p className="text-xs text-gray-500">
              💡 Tip: Press Ctrl+Enter (or Cmd+Enter on Mac) to generate quickly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="size">QR Code Size</Label>
              <select
                id="size"
                value={qrSize}
                onChange={(e) => setQrSize(Number(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={200}>Small (200px)</option>
                <option value={300}>Medium (300px)</option>
                <option value={400}>Large (400px)</option>
                <option value={500}>Extra Large (500px)</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={generateQRCode} 
              disabled={isGenerating || !url.trim()}
              className="flex-1"
            >
              {isGenerating ? "Generating..." : "Generate QR Code"}
            </Button>
            <Button 
              variant="outline" 
              onClick={clearAll}
              disabled={!url && !qrCodeDataUrl}
            >
              Clear
            </Button>
          </div>

          {qrCodeDataUrl && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Generated QR Code</CardTitle>
                <CardDescription>
                  Scan this QR code with your mobile device or download it
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <div className="border rounded-lg p-4 bg-white shadow-sm">
                  <img 
                    src={qrCodeDataUrl} 
                    alt="Generated QR Code" 
                    className="w-auto h-auto max-w-full"
                    style={{ width: `${qrSize}px`, height: `${qrSize}px` }}
                  />
                </div>
                <div className="flex gap-3">
                  <Button onClick={downloadQRCode} variant="outline">
                    Download QR Code
                  </Button>
                  <Button 
                    onClick={() => navigator.clipboard.writeText(url)}
                    variant="outline"
                  >
                    Copy Original Text
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 