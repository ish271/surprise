# Birthday Surprise Website 🎂

A beautiful, responsive React website for a special birthday surprise with smooth animations and an interactive storytelling flow.

## Features

- **Login Page**: Date of birth verification
- **Cake Page**: Interactive candle-blowing with confetti animation
- **Greeting Page**: Personalized name input with validation
- **Gifts Selection**: Four animated flash cards leading to different surprises
- **Love Letter**: Beautiful animated love letter
- **Video Message**: Embedded video player for personal messages
- **Song Lyrics**: Interactive flippable cards revealing song lyrics
- **Coming Soon**: Playful teaser for in-person surprise

## Tech Stack

- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **React Confetti** for celebration effects
- **Lucide React** for icons

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Running the App

Development mode:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Customization Guide

### 1. Change Date of Birth

Edit `src/pages/LoginPage.tsx`:

```typescript
const CORRECT_DATE = '2003-10-01'; // Change to your date (YYYY-MM-DD)
```

### 2. Change Name Validation

Edit `src/pages/GreetingPage.tsx`:

```typescript
const CORRECT_NAME = 'ciccino'; // Change to the pet name you want
```

### 3. Customize Love Letter

Edit `src/pages/LoveLetterPage.tsx` and modify the `letterContent` variable:

```typescript
const letterContent = `My Dearest ${userData.name || 'Love'},

[Write your custom love letter here]
...
`;
```

### 4. Add Your Video

1. Place your video file in the `public/assets/` folder
2. Name it `birthday-video.mp4` or update the path in `src/pages/VideoMessagePage.tsx`:

```typescript
<source src="/assets/birthday-video.mp4" type="video/mp4" />
```

Supported formats: MP4, WebM, OGG

### 5. Customize Song Lyrics

Edit `src/pages/SongLyricsPage.tsx` and modify the `lyrics` array:

```typescript
const lyrics: LyricCard[] = [
  {
    id: 1,
    front: 'First line of your song',
    back: 'Second line of your song',
  },
  // Add more cards...
];
```

### 6. Change Color Theme

The default theme uses rose/pink/peach tones. To change:

Edit `tailwind.config.js` for custom colors, or modify the gradient classes in individual page components:

```typescript
// Example: Change from rose to blue
className="bg-gradient-to-br from-blue-100 via-cyan-100 to-teal-100"
```

### 7. Modify Gift Cards

Edit `src/pages/GiftsPage.tsx` to change gift options:

```typescript
const gifts = [
  { icon: '❤️', title: 'Love Letter', path: '/love-letter' },
  { icon: '🎥', title: 'Video Message', path: '/video-message' },
  // Modify or add more gifts...
];
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnimatedText.tsx
│   ├── FlashCard.tsx
│   └── PageTransition.tsx
├── context/            # React context for state management
│   └── UserContext.tsx
├── pages/              # All page components
│   ├── LoginPage.tsx
│   ├── CakePage.tsx
│   ├── GreetingPage.tsx
│   ├── GiftsPage.tsx
│   ├── LoveLetterPage.tsx
│   ├── VideoMessagePage.tsx
│   ├── SongLyricsPage.tsx
│   └── ComingSoonPage.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main app with routing
├── main.tsx            # Entry point
└── index.css           # Global styles

public/
└── assets/             # Place your video and images here
    └── birthday-video.mp4  (add your video here)
```

## Animation Features

- Smooth page transitions with Framer Motion
- Hover and tap animations on interactive elements
- Confetti celebration on candle blow
- Playful shake animations on errors
- 3D card flip effects for song lyrics
- Continuous subtle animations throughout

## Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tips for Best Experience

1. **Video File**: Keep video files under 50MB for faster loading
2. **Video Format**: MP4 with H.264 codec works best across browsers
3. **Love Letter**: Break content into paragraphs for better readability
4. **Song Lyrics**: 8-16 cards work best for visual balance
5. **Testing**: Test the flow multiple times before sharing

## Example Data

### Sample Love Letter Opening:
```
My Dearest [Name],

On this special day, I wanted to take a moment to tell you
just how much you mean to me...
```

### Sample Song Lyrics (Stand By Me):
```
Front: "When the night has come"
Back: "And the land is dark"

Front: "And the moon is the only light"
Back: "We'll see"
```

## Deployment

This project can be deployed to:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder after build
- **GitHub Pages**: Configure base path in `vite.config.ts`
- **Any static hosting service**

## Troubleshooting

**Video not playing?**
- Ensure the file is in `public/assets/` folder
- Check the file name matches exactly: `birthday-video.mp4`
- Try converting to MP4 format with H.264 codec

**Animations not smooth?**
- Clear browser cache
- Ensure hardware acceleration is enabled in browser settings

**Date/Name validation not working?**
- Double-check the format in the page component
- Date should be in YYYY-MM-DD format

## License

This is a personal project template. Feel free to use and customize for your own birthday surprises!

## Credits

Built with love using React, Vite, Tailwind CSS, and Framer Motion.

---

Made with ❤️ for someone special