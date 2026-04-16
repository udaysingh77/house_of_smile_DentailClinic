# House of Smile Dental Clinic Website

A professional, fully responsive, SEO-friendly dental clinic website built with **React.js (Vite)** and **Tailwind CSS**. Perfect for any dental clinic looking for a modern, production-ready frontend solution.

## ✨ Features

- ✅ **Fully Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ✅ **SEO Optimized** - Schema.org markup, meta tags, and semantic HTML
- ✅ **Modern UI** - Clean, professional design with smooth animations
- ✅ **Fast Performance** - Built with Vite for lightning-fast load times
- ✅ **Booking Form** - EmailJS integration for appointment requests
- ✅ **Form Validation** - Client-side validation with error handling
- ✅ **Reviews Section** - Display patient testimonials and ratings
- ✅ **FAQ Section** - Expandable Q&A section
- ✅ **Location Map** - Embedded Google Maps
- ✅ **Mobile Navigation** - Hamburger menu for mobile devices
- ✅ **CTA Buttons** - Call, WhatsApp, and booking buttons
- ✅ **Floating Action Buttons** - Quick access to call and chat
- ✅ **Environment Variables** - Secure configuration management

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool (ultra-fast)
- **Tailwind CSS** - Utility-first CSS framework
- **EmailJS** - Email service for form submissions
- **Google Maps** - Embedded location

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone/Download the project**
```bash
cd style_smile_dentail_clinic
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Environment Variables**

Copy `.env.example` to `.env` and update with your clinic details:

```bash
cp .env.example .env
```

Edit `.env` and fill in:
```
VITE_CLINIC_PHONE=+919870611172
VITE_CLINIC_WHATSAPP=919870611172
VITE_CLINIC_EMAIL=contact@houseofsmile.com
VITE_CLINIC_ADDRESS=Your clinic address
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_MAP_EMBED_URL=your_google_maps_embed_url
```

### 🔑 Setting Up EmailJS

1. **Create a free account at [EmailJS.com](https://www.emailjs.com/)**

2. **Create an Email Service**
   - Go to "Email Services" and add a new service (Gmail, Outlook, etc.)
   - Copy the Service ID

3. **Create an Email Template**
   - Go to "Email Templates" and create a new template
   - Use these template variables:
     ```
     {{to_email}}
     {{patient_name}}
     {{patient_email}}
     {{patient_phone}}
     {{service}}
     {{preferred_date}}
     {{message}}
     {{reply_to}}
     ```
   - Copy the Template ID

4. **Get Your Public Key**
   - Go to "Account" and copy your Public Key

5. **Update `.env` file** with these credentials

### 🗺️ Setting Up Google Maps Embed

1. Go to [Google Maps Embed API](https://maps.google.com/)
2. Right-click on your clinic location
3. Select "Share" and then copy the Embed URL
4. Update `VITE_MAP_EMBED_URL` in `.env`

## 🚀 Running the Project

### Development Mode
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Build for Production
```bash
npm run build
```
Creates optimized files in `dist/` folder

### Preview Build
```bash
npm run preview
```
Preview the production build locally

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation & sticky header
│   ├── Hero.jsx            # Hero section with CTA
│   ├── About.jsx           # About clinic section
│   ├── Services.jsx        # Services offered
│   ├── Reviews.jsx         # Patient testimonials
│   ├── BookingForm.jsx     # Appointment booking form
│   ├── FAQ.jsx             # Frequently asked questions
│   ├── Contact.jsx         # Contact info & map
│   └── Footer.jsx          # Footer with floating CTAs
├── App.jsx                 # Main app component
├── index.css              # Global styles
└── main.jsx               # React entry point

index.html                 # HTML entry point with SEO tags
.env                       # Environment variables (local)
.env.example              # Environment template
tailwind.config.js        # Tailwind configuration
vite.config.js           # Vite configuration
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  dental: {
    50: '#f0f9ff',
    600: '#0284c7',
    // ... etc
  }
}
```

### Clinic Information
All clinic details are in `.env` file:
- Phone number
- WhatsApp number
- Email
- Address
- Google Maps embed

### Services
Edit `src/components/Services.jsx` to add/remove services

### Reviews
Edit `src/components/Reviews.jsx` to update patient testimonials

### FAQ
Edit `src/components/FAQ.jsx` to modify Q&A content

## 📊 SEO Features

- ✅ Meta tags (description, keywords, og:)
- ✅ Schema.org JSON-LD for medical business
- ✅ Semantic HTML structure
- ✅ Mobile-friendly responsive design
- ✅ Fast loading with Vite
- ✅ Sitemap-ready structure

## 🔒 Security

- ✅ No sensitive data in code
- ✅ Environment variables for config
- ✅ Form validation on client-side
- ✅ Safe external links (rel="noopener noreferrer")
- ✅ No backend required (frontend only)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🚀 Deployment

### Deploy to Netlify
1. Connect your git repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables in Netlify dashboard

### Deploy to Vercel
1. Import project from git
2. Framework: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
```
Update `package.json` with homepage and deploy scripts.

## 📝 Notes

- The form currently shows a success message but doesn't require a backend
- EmailJS handles sending emails directly to your clinic email
- All patient data is validated before sending
- Responses are immediate (no backend latency)

## 🤝 Reusability

This template is designed to be easily adapted for:
- Different dental clinics (just update `.env`)
- Other medical practices (doctors, physiotherapy, etc.)
- Service-based businesses
- Professional service websites

Simply update the content, colors, and environment variables!

## 📞 Support

For EmailJS issues, visit [EmailJS Docs](https://www.emailjs.com/docs/)

For Tailwind CSS help, visit [Tailwind Docs](https://tailwindcss.com/docs)

## 📄 License

This template is provided as-is for clinic use.

---

**Ready to launch your clinic website?** 🚀 Follow the setup steps above and you'll have a professional website in minutes!
