# 🚀 Quick Setup Guide - House of Smile Dental Clinic Website

## ⚡ Get Started in 5 Minutes

### Step 1: Environment Setup (1 min)
The project comes with a `.env` file already configured with House of Smile's details. You can use it as-is or customize:

```bash
VITE_CLINIC_PHONE=+919870611172
VITE_CLINIC_WHATSAPP=919870611172
VITE_CLINIC_EMAIL=contact@houseofsmile.com
```

### Step 2: Install Dependencies (2 min)
```bash
npm install
```

### Step 3: Configure EmailJS (1.5 min) ⭐ IMPORTANT
1. Go to https://www.emailjs.com/
2. Sign up for free
3. Create email service (connect your Gmail/Outlook)
4. Create email template with these variables:
   - `{{patient_name}}`
   - `{{patient_email}}`
   - `{{patient_phone}}`
   - `{{service}}`
   - `{{preferred_date}}`
   - `{{message}}`
   - `{{to_email}}` → Your clinic email
   - `{{reply_to}}` → Patient's email

5. Copy your:
   - Service ID
   - Template ID
   - Public Key

6. Update `.env` file:
```
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_TEMPLATE_ID=template_abc123xyz
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

### Step 4: Update Google Maps
1. Open Google Maps
2. Search for your clinic
3. Click Share → Embed a map
4. Copy the embed URL
5. Update in `.env`:
```
VITE_MAP_EMBED_URL=https://www.google.com/maps/embed?pb=...
```

### Step 5: Run the Website (0.5 min)
```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

---

## 📝 Customization Quick Reference

### Change Clinic Name & Info
Edit `.env`:
```
VITE_CLINIC_PHONE=your_phone
VITE_CLINIC_WHATSAPP=your_whatsapp
VITE_CLINIC_EMAIL=your_email
VITE_CLINIC_ADDRESS=your_address
```

### Update Homepage Content
- **Hero section**: Edit `src/components/Hero.jsx`
- **About section**: Edit `src/components/About.jsx`
- **Services**: Edit `src/components/Services.jsx` (add/remove services)
- **Reviews**: Edit `src/components/Reviews.jsx` (update testimonials)
- **FAQ**: Edit `src/components/FAQ.jsx` (add/remove questions)

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  dental: {
    600: '#0284c7', // Primary color
    // ...
  }
}
```

---

## 🏗️ Build for Production

### Local Testing
```bash
npm run build
npm run preview
```

### Deploy (Choose One)

#### 🌐 Netlify (Recommended)
1. Push code to GitHub
2. Go to https://netlify.com
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Add `.env` variables in Netlify dashboard
8. Done! 🎉

#### Vercel
1. Go to https://vercel.com
2. Import your GitHub repo
3. Framework: Vite
4. Deploy
5. Add environment variables

#### GitHub Pages
```bash
npm install --save-dev gh-pages
```
Update `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

---

## 📧 Testing EmailJS Locally

1. Open http://localhost:3000
2. Scroll to "Book Your Appointment"
3. Fill form:
   - Name: Test Patient
   - Email: your_email@test.com
   - Phone: 9876543210
   - Service: Root Canal Treatment
   - Date: Select any date
4. Click "Send Booking Request"
5. Check your clinic email inbox ✅

---

## ✅ Verification Checklist

- [ ] EmailJS credentials added to `.env`
- [ ] Google Maps embed URL updated
- [ ] Clinic phone/email/address in `.env`
- [ ] Website runs without errors (`npm run dev`)
- [ ] Form submission works (test locally)
- [ ] Mobile responsive (check on phone)
- [ ] All links working (click through sections)
- [ ] Build completes successfully (`npm run build`)

---

## 🔧 Troubleshooting

### Form not sending emails?
- ✓ Check EmailJS credentials in `.env`
- ✓ Verify EmailJS service is active
- ✓ Check browser console for errors

### Google Maps not showing?
- ✓ Verify embed URL in `.env`
- ✓ Check URL format (should start with `https://www.google.com/maps/embed`)

### Styling looks wrong?
```bash
npm run build  # Force rebuild
```

### Dependencies error?
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Support Resources

- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **EmailJS**: https://www.emailjs.com/docs/
- **Google Maps**: https://developers.google.com/maps/documentation/embed

---

## 🎉 You're All Set!

Your professional dental clinic website is ready. Make any customizations above and you're ready to launch!

Need to use this for another clinic? Simply update the `.env` file and you're good to go! 🚀
