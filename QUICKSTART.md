# Quick Start Guide

## 🚀 Your Portfolio is Ready!

### View Your Portfolio

**Option 1: Local Server (Recommended)**
```bash
python -m http.server 8000
```
Then open: http://localhost:8000

**Option 2: Direct File**
Simply double-click `index.html` to open in your browser

---

## ✨ What's New

### 1. **Loading Screen**
- Beautiful animated loader appears on page load
- Automatically fades out after 1.5 seconds

### 2. **Theme Toggle** (Top Right)
- Click the sun/moon icon to switch between dark/light themes
- Your preference is saved automatically

### 3. **Scroll Progress Bar** (Top of Page)
- Colorful gradient bar shows your scroll position
- Updates in real-time as you scroll

### 4. **Particle Animation** (Hero Section)
- 80 animated particles with connecting lines
- Creates a dynamic, professional background

### 5. **Skills Section** (New!)
- Animated progress bars showing your expertise
- Tech stack icons with hover effects
- Appears between Services and Projects

### 6. **3D Card Effects**
- Hover over any project or service card
- Cards tilt in 3D following your mouse
- Smooth return animation when you move away

### 7. **Project Images**
- All project cards now display beautiful images
- Images zoom on hover
- Lazy loading for better performance

### 8. **Cursor Glow**
- Subtle glow effect follows your cursor
- Adds premium feel to the experience

---

## 🎨 Customization Guide

### Change Colors
Edit `styles.css` lines 1-13:
```css
:root {
    --primary: #6366f1;      /* Main brand color */
    --secondary: #8b5cf6;    /* Secondary accent */
    --accent: #ec4899;       /* Highlight color */
}
```

### Update Your Info
1. **Name & Title**: Edit hero section in `index.html`
2. **Email**: Line 169 in `index.html`
3. **Social Links**: Lines 176-189 in `index.html`

### Add Your Projects
Replace Unsplash URLs in `index.html` (lines 133-165) with your own:
```html
<img src="your-image.jpg" alt="Project Name">
```

### Customize Skills
Edit skills section in `index.html` (lines 107-165):
- Change skill names
- Update percentages
- Modify tech stack icons

### Adjust Particles
In `script.js` line 38, change:
```javascript
const particleCount = 80; // Increase/decrease for more/fewer particles
```

---

## 📱 Mobile Responsive

Your portfolio automatically adapts to:
- Desktop (1200px+)
- Tablet (968px)
- Mobile (640px)

Test by resizing your browser window!

---

## 🔧 Troubleshooting

**Images not loading?**
- Check internet connection (using Unsplash CDN)
- Replace with local images if needed

**Particles laggy?**
- Reduce `particleCount` in `script.js`
- Disable on mobile if needed

**Theme not saving?**
- Check browser localStorage is enabled
- Clear cache and reload

---

## 🎯 Next Steps

1. **Replace placeholder content** with your real information
2. **Add your own project images** (or use local files)
3. **Update contact links** with your actual social profiles
4. **Test on different devices** and browsers
5. **Deploy to hosting** (GitHub Pages, Netlify, Vercel)

---

## 📦 Deployment Options

### GitHub Pages (Free)
1. Create GitHub repository
2. Push your code
3. Enable GitHub Pages in settings
4. Your site will be live at `username.github.io/repo-name`

### Netlify (Free)
1. Drag & drop your folder to netlify.com
2. Instant deployment
3. Custom domain support

### Vercel (Free)
1. Import from GitHub
2. Automatic deployments
3. Excellent performance

---

## 🎉 You're All Set!

Your portfolio now includes:
- ✅ Professional loading screen
- ✅ Dark/Light theme toggle
- ✅ Animated particle background
- ✅ Scroll progress indicator
- ✅ Skills section with progress bars
- ✅ 3D card tilt effects
- ✅ Working project images
- ✅ SEO optimization
- ✅ Mobile responsive design
- ✅ Interactive chatbot
- ✅ Smooth animations throughout

**Current Server**: http://localhost:8000

Enjoy your enhanced portfolio! 🚀
