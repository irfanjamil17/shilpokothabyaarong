# ShilpoKotha Website - Quick Start & Deployment Guide

## ⚡ Quick Start (5 Minutes)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Run Locally
```bash
npm run dev
```
Visit: http://localhost:3000

### 3️⃣ Build for Production
```bash
npm run build
npm start
```

---

## 🚀 Deploy in 10 Minutes (Choose One)

### 🎯 **EASIEST: Vercel (Recommended)**

1. Go to https://vercel.com/new
2. Click "Continue with GitHub" (or upload files)
3. Select your repository
4. Click "Deploy"
5. **DONE!** Your site is live 🎉

**Custom Domain:**
- Go to Settings → Domains
- Add `shilpokotha.aarong.com`
- Update DNS at your domain provider

---

### 🌐 **ALTERNATIVE: Netlify**

1. Go to https://netlify.com
2. Click "New site from Git" or "Deploy Manually"
3. Connect your repository
4. Netlify auto-detects Next.js settings
5. **DONE!** Your site is live 🎉

---

### ☁️ **ALTERNATIVE: AWS Amplify**

1. Go to https://console.aws.amazon.com/amplify/
2. Click "New App" → "Host Web App"
3. Select your Git provider
4. Connect repository
5. Review build settings (auto-configured)
6. **DONE!** Your site is live 🎉

---

## 📝 Pre-Deployment Checklist

- [ ] Update company/brand information
- [ ] Add real product images (replace emojis)
- [ ] Update creator information
- [ ] Add blog posts and content
- [ ] Setup analytics (Google Analytics)
- [ ] Setup email notifications
- [ ] Test on mobile devices
- [ ] Check all links and CTAs

---

## 🔧 Customization

### Update Content
1. Open `components/shilpokotha-website.tsx`
2. Find the section you want to edit
3. Update text, images, or links
4. Save and refresh (dev server auto-reloads)

### Change Colors
1. Open `tailwind.config.js`
2. Modify the `colors` object
3. Save and refresh

### Change Fonts
1. Open `tailwind.config.js`
2. Update `fontFamily` settings
3. Save and refresh

---

## 📱 Test Responsiveness

```bash
# Mobile: 375px (iPhone)
# Tablet: 768px (iPad)
# Desktop: 1920px (Desktop)
```

Use browser DevTools (F12) to test different screen sizes.

---

## 🔍 SEO Setup

1. **Update Meta Tags**
   - Edit `app/layout.tsx`
   - Update title, description, keywords

2. **Add Analytics**
   - Get Google Analytics ID from https://analytics.google.com
   - Add to `app/layout.tsx`

3. **Submit to Search Engines**
   - Google Search Console: https://search.google.com/search-console
   - Bing Webmaster Tools: https://www.bing.com/webmasters

---

## ⚡ Performance Tips

1. **Optimize Images**
   - Use Next.js Image component
   - Compress images before uploading

2. **Enable Caching**
   - Vercel: Auto-enabled
   - Other platforms: Configure cache headers

3. **Monitor Performance**
   - Use https://pagespeed.web.dev/
   - Check Core Web Vitals

---

## 🆘 Troubleshooting

### Build Fails
```bash
rm -rf node_modules .next
npm install
npm run build
```

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Changes Not Showing
```bash
npm run dev -- --reset
```

---

## 📊 Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_SITE_NAME=ShilpoKotha
```

---

## 🔐 Security

- ✅ All dependencies up to date
- ✅ No sensitive data in code
- ✅ HTTPS enforced (on Vercel/Netlify)
- ✅ Security headers configured

---

## 📞 After Launch

1. **Monitor Performance**
   - Check Vercel Analytics dashboard
   - Monitor Core Web Vitals

2. **Update Content**
   - Add new products
   - Post blog articles
   - Update creator features

3. **Engage Community**
   - Monitor emails/inquiries
   - Respond to feedback
   - Update ShilpoCircle content

---

## 🎓 Learn More

- Next.js: https://nextjs.org/learn
- Tailwind CSS: https://tailwindcss.com/docs
- Deployment: https://vercel.com/docs

---

## ✨ Final Checklist

- [ ] Tested locally
- [ ] Built successfully (`npm run build`)
- [ ] Deployed to platform (Vercel/Netlify/AWS)
- [ ] Domain connected
- [ ] Analytics enabled
- [ ] SEO configured
- [ ] Social media linked
- [ ] Email capture working

---

**🚀 You're Ready to Launch ShilpoKotha!**

Questions? Check the README.md for detailed information.

Happy Creating! 🎨✨
