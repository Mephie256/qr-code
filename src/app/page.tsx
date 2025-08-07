import { QRGenerator } from "@/components/qr-generator";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            QR Code Generator
          </h1>
          <p className="text-lg text-gray-600">
            Create beautiful QR codes instantly - no registration required
          </p>
        </div>
        <QRGenerator />
        <Footer />
      </div>
    </main>
  );
}
