# Quick Customization Guide

## Essential Changes to Make Before Using

### 1. Date of Birth (REQUIRED)

File: `src/pages/LoginPage.tsx` (Line 13)

```typescript
const CORRECT_DATE = '2003-10-01'; // Change this!
```

Format: `YYYY-MM-DD` (e.g., `2003-10-01` for October 1, 2003)

### 2. Pet Name (REQUIRED)

File: `src/pages/GreetingPage.tsx` (Line 14)

```typescript
const CORRECT_NAME = 'ciccino'; // Change this!
```

### 3. Love Letter Content

File: `src/pages/LoveLetterPage.tsx` (Line 15)

Replace the entire `letterContent` variable with your own message. The current text is just a template.

### 4. Song Lyrics

File: `src/pages/SongLyricsPage.tsx` (Line 13)

Replace the `lyrics` array with your own song lyrics. Each card needs:
- `id`: Unique number
- `front`: First part of the lyric
- `back`: Second part that's revealed on flip

Example:
```typescript
{
  id: 1,
  front: 'Your first line',
  back: 'Your second line',
}
```

### 5. Video File

1. Get your video file (MP4 format recommended)
2. Name it `birthday-video.mp4`
3. Place it in the `public/assets/` folder

That's it! The website will automatically play it.

## Optional Customizations

### Change the Coming Soon Message

File: `src/pages/ComingSoonPage.tsx`

Look for the text sections and modify as needed.

### Change Colors

Files: Individual page components

Search for `bg-gradient-to-br from-COLOR-100 via-COLOR-100 to-COLOR-100` and replace color names.

Current theme: rose/pink/peach

### Change Gift Cards

File: `src/pages/GiftsPage.tsx` (Line 13)

Modify the `gifts` array to change icons, titles, or paths.

## Testing Checklist

- [ ] Verify correct date of birth works
- [ ] Verify incorrect date shows error
- [ ] Verify correct name works
- [ ] Verify incorrect name shows pet name hint
- [ ] Test candle blowing animation
- [ ] Check confetti appears
- [ ] Test all four gift card links
- [ ] Verify video plays (if added)
- [ ] Test song lyrics flip animation
- [ ] Check all pages on mobile device

## Common Issues

**Problem**: Date validation not working
**Solution**: Make sure format is exactly `YYYY-MM-DD` with leading zeros

**Problem**: Video not showing
**Solution**: File must be named exactly `birthday-video.mp4` and placed in `public/assets/`

**Problem**: Build errors
**Solution**: Avoid apostrophes in lyrics. Use escaped quotes or different punctuation

## Quick Start Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
```