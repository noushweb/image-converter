# Vercel Deployment Instructions

## Step 1: Add GitHub Remote
Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/image-converter.git
git branch -M main
```

## Step 2: Push to GitHub
```bash
git push -u origin main
```

## Step 3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with your GitHub account
3. Click **"Add New..."** → **"Project"**
4. Click **"Import Git Repository"**
5. Select your `image-converter` repository
6. Click **"Deploy"**

## Step 4: Configuration (Auto-detected)
- **Framework**: Next.js ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅
- **Install Command**: `npm install` ✅

## Step 5: Deploy!
- Click **"Deploy"**
- Wait 2-3 minutes
- Your app will be live at: `your-project-name.vercel.app`

## Features Ready for Production:
✅ Beautiful OKLCH theme system
✅ Dark mode toggle functionality
✅ Responsive design
✅ Image format conversion
✅ SEO-optimized metadata
✅ Professional typography
✅ Client-side processing (100% private)

## Your Live App Will Have:
- Drag & drop image upload
- Format conversion (JPEG, PNG, WebP, GIF, BMP)
- Dark/light theme toggle
- Mobile-responsive design
- Instant download functionality