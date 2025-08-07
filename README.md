# QR Code Generator

A modern, free web application for generating QR codes from URLs, text, or any content. Built with Next.js and shadcn/ui for a clean, responsive design.

## Features

- 🚀 **Instant QR Code Generation** - Generate QR codes in real-time
- 📱 **Mobile-Friendly** - Responsive design that works on all devices
- 🎨 **Clean UI** - Modern interface built with shadcn/ui components
- 📏 **Multiple Sizes** - Choose from 200px to 500px QR code sizes
- 💾 **Download Support** - Save QR codes as PNG images
- 🔒 **Privacy-First** - No data stored on servers, everything runs in your browser
- ⌨️ **Keyboard Shortcuts** - Use Ctrl+Enter to generate quickly
- 📋 **Copy to Clipboard** - Copy original text with one click

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **QR Code Generation**: qrcode library
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd qr-gen
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Enter Content**: Type a URL, text, or any content you want to encode
2. **Choose Size**: Select your preferred QR code size (200px - 500px)
3. **Generate**: Click "Generate QR Code" or press Ctrl+Enter
4. **Download**: Click "Download QR Code" to save as PNG
5. **Share**: Use the generated QR code for sharing links, contact info, or any text

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── qr-generator.tsx    # Main QR generator component
│   └── footer.tsx          # Footer component
└── lib/
    └── utils.ts            # Utility functions
```

## Customization

### Adding New Features

- **QR Code Colors**: Modify the `color` object in `generateQRCode()`
- **Error Correction**: Change `errorCorrectionLevel` (L, M, Q, H)
- **Additional Sizes**: Add more options to the size selector
- **Custom Styling**: Modify Tailwind classes in components

### Styling

The app uses Tailwind CSS with shadcn/ui components. You can customize:

- Colors in `tailwind.config.js`
- Component styles in `src/components/ui/`
- Global styles in `src/app/globals.css`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The app is a standard Next.js application and can be deployed to:
- Netlify
- Railway
- DigitalOcean App Platform
- Any static hosting service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help, please open an issue on GitHub.

---

Built with ❤️ using Next.js and shadcn/ui
