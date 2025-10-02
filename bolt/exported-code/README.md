# 3D Contact Form with Cool Effects

A stunning, production-ready contact form built with React, TypeScript, and Tailwind CSS featuring impressive 3D effects and smooth animations.

## Features

- **Interactive 3D Effects**: Card tilts and responds to mouse movement with realistic perspective
- **Real-time Validation**: Form validates inputs as you type with visual feedback
- **Smooth Animations**: Floating background orbs, fade-in effects, and micro-interactions
- **Glass Morphism Design**: Modern backdrop blur with translucent elements
- **Responsive Layout**: Works perfectly on all devices from mobile to desktop
- **TypeScript Support**: Full type safety and IntelliSense support
- **Production Ready**: Clean code structure with proper error handling

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for fast development and building

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Customization

### Colors
The form uses a sophisticated color system:
- Primary: Blue (#3B82F6)
- Secondary: Purple (#8B5CF6)
- Success: Green (#22C55E)
- Error: Red (#EF4444)

### Effects
- **3D Hover**: Adjust rotation sensitivity in `handleMouseMove`
- **Background Orbs**: Modify size and animation in the CSS
- **Glass Effect**: Customize blur and transparency in `.backdrop-blur-xl`

### Form Validation
Update validation rules in the `validateForm` function:
- Name: Minimum 2 characters
- Email: Standard email format
- Message: Minimum 10 characters

## File Structure

```
src/
├── App.tsx          # Main component with form logic
├── index.css        # Tailwind imports and custom styles
├── main.tsx         # React app entry point
└── vite-env.d.ts    # Vite type definitions
```

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+

## License

MIT License - feel free to use in your projects!