"use client";

export function Footer() {
  return (
    <footer className="mt-16 py-8 border-t border-gray-200 bg-white/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <div className="flex justify-center space-x-6 text-sm text-gray-600">
            <a 
              href="#" 
              className="hover:text-blue-600 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                alert("QR Code Generator - Free Online Tool\n\nFeatures:\n• Generate QR codes from URLs and text\n• Multiple size options\n• Instant download\n• No registration required\n• Mobile-friendly");
              }}
            >
              About
            </a>
            <a 
              href="#" 
              className="hover:text-blue-600 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                alert("How to use:\n1. Enter a URL or text in the input field\n2. Choose your preferred QR code size\n3. Click 'Generate QR Code'\n4. Download or scan the generated QR code");
              }}
            >
              How to Use
            </a>
            <a 
              href="#" 
              className="hover:text-blue-600 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                alert("Privacy Policy:\n\n• No data is stored on our servers\n• All QR code generation happens in your browser\n• We don't collect or track any personal information\n• Your privacy is our priority");
              }}
            >
              Privacy
            </a>
          </div>
          <p className="text-sm text-gray-500">
            © 2024 QR Code Generator. Built with Next.js and shadcn/ui.
          </p>
        </div>
      </div>
    </footer>
  );
} 