# Recovery Centre - Professional Addiction Rehabilitation Website
## Complete Setup & Customization Guide

---

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [Website Features](#website-features)
3. [Customization Guide](#customization-guide)
4. [Google Sheets Integration](#google-sheets-integration)
5. [Form Submission Setup](#form-submission-setup)
6. [Deployment Guide](#deployment-guide)
7. [Performance Optimization](#performance-optimization)
8. [SEO Optimization](#seo-optimization)
9. [Accessibility](#accessibility)
10. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### Step 1: Files Included
- `index.html` - Complete HTML structure with all sections
- `style.css` - Modern responsive styling with animations
- `script.js` - Interactive features and form handling

### Step 2: Basic Setup
1. Create a folder: `recovery-centre`
2. Place all three files (index.html, style.css, script.js) in this folder
3. Open `index.html` in a web browser

### Step 3: Optional - Local Testing with Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

---

## ✨ Website Features

### 1. **Navigation Bar**
- Fixed sticky navbar with smooth scrolling
- Mobile-responsive hamburger menu
- Active link indicators
- Glassmorphism effect with backdrop blur

### 2. **Hero Section**
- Full-screen hero with animated background
- Animated floating elements
- Call-to-action buttons
- Animated statistics counter

### 3. **About Us Section**
- Mission and Vision cards
- Professional team introduction
- Modern layout with image placeholder

### 4. **Services Section**
- 8 service offerings
- Glassmorphism cards with hover effects
- Smooth reveal animations

### 5. **Recovery Process Timeline**
- 6-step recovery journey
- Animated timeline with numbered markers
- Mobile-responsive design

### 6. **Why Choose Us**
- 6 key feature cards
- Icon animations on hover
- Zoom and scale effects

### 7. **Success Stories**
- Testimonial slider/carousel
- Auto-sliding every 8 seconds
- Manual navigation with arrows
- Star ratings display

### 8. **Registration Form**
- Comprehensive patient intake form
- Form validation
- Multi-field layout
- Success confirmation modal

### 9. **FAQ Accordion**
- 6 common questions
- Smooth accordion animations
- Expandable/collapsible sections

### 10. **Contact Section**
- 4 contact method cards
- Embedded Google Map
- Professional contact information

### 11. **Footer**
- Quick links
- Service listings
- Social media integration
- Copyright information

### Additional Features:
- WhatsApp floating button (bottom right)
- Back-to-top button
- Emergency 24/7 support banner
- Smooth scroll animations
- Mobile-first responsive design
- Touch-friendly interface

---

## 🎨 Customization Guide

### Change Contact Information
**File:** `index.html`

Find and replace these values:
```html
<!-- Phone Numbers -->
"+91 8888-888-888" → "Your phone number"

<!-- Email -->
"support@recoverycentre.com" → "Your email"

<!-- Address -->
"123 Healing Lane, Metro City" → "Your address"

<!-- WhatsApp -->
"+91 8888-888-888" → "Your WhatsApp number"
```

### Change Color Scheme
**File:** `style.css` (Lines 2-14)

```css
:root {
    --primary-color: #0F172A;      /* Deep Navy Blue */
    --secondary-color: #14B8A6;    /* Teal Green */
    --accent-color: #22C55E;       /* Green */
    --danger-color: #EF4444;       /* Red */
    /* ... */
}
```

### Update Business Name
Replace "Recovery Centre" throughout the files:
- Header logo in `index.html`
- Section titles
- Footer information
- Meta tags in `<head>`

### Update Service Descriptions
**File:** `index.html` (Services Section)

Each service card has:
```html
<div class="service-card">
    <div class="service-icon"><i class="fas fa-..."></i></div>
    <h4>Service Name</h4>
    <p>Service description...</p>
</div>
```

### Add Team Member Photos
**File:** `index.html` (About Section)

Replace the image placeholder:
```html
<div class="image-placeholder">
    <!-- Replace with actual image -->
    <img src="path/to/your/image.jpg" alt="Team">
</div>
```

### Update Testimonials
**File:** `index.html` (Testimonials Section)

```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">R</div>
        <div class="testimonial-info">
            <h4>Patient Name</h4>
            <p class="testimonial-role">Role/Duration</p>
        </div>
    </div>
    <p class="testimonial-text">"Your testimonial text here..."</p>
</div>
```

### Customize FAQ Questions
**File:** `index.html` (FAQ Section)

```html
<div class="faq-item">
    <button class="faq-question">
        <span>Your question here?</span>
        <i class="fas fa-chevron-down"></i>
    </button>
    <div class="faq-answer">
        <p>Your answer here...</p>
    </div>
</div>
```

---

## 📊 Google Sheets Integration

### Setup Option 1: Using Formspree (Recommended - No Coding Required)

1. **Create Formspree Account**
   - Go to https://formspree.io
   - Sign up with your email
   - Create new form
   - Copy your form ID

2. **Update Form Action in HTML**
   - Find in `index.html`: `<form id="registrationForm" action="https://formspree.io/f/mbjezygk"`
   - Replace `mbjezygk` with your Formspree ID
   - Formspree will email you submissions

3. **Connect to Google Sheets (Formspree Dashboard)**
   - In Formspree, add Google Sheets integration
   - Authorize Google account
   - Select spreadsheet and sheet
   - Submissions will auto-sync

### Setup Option 2: Using Google Apps Script (Advanced)

1. **Create Google Sheet**
   - Open Google Sheets
   - Create new spreadsheet
   - Name it "Registration Submissions"
   - Add columns: Timestamp, Name, Age, Gender, Phone, Email, Address, Addiction Type, Emergency Contact, Message

2. **Create Google Apps Script**
   - Click "Tools" → "Script editor"
   - Paste this code:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  
  const data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.timestamp || new Date().toLocaleString(),
    data.name || '',
    data.age || '',
    data.gender || '',
    data.phone || '',
    data.email || '',
    data.address || '',
    data.addiction || '',
    data.emergency_contact || '',
    data.message || ''
  ]);
  
  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy as Web App**
   - Click "Deploy" → "New deployment"
   - Type: "Web app"
   - Execute as: Your email
   - Who has access: "Anyone"
   - Copy deployment URL

4. **Update JavaScript**
   - Open `script.js`
   - Find line: `const googleSheetURL = 'https://script.google.com/...'`
   - Replace with your deployment URL

### Setup Option 3: Using Zapier (Easy Integration)

1. Go to Zapier.com
2. Create Zap: Formspree trigger → Google Sheets action
3. Formspree automatically sends to Google Sheets

---

## 📧 Form Submission Setup

### Current Configuration:
- **Service:** Formspree.io
- **Validation:** Client-side JavaScript
- **Success Message:** Modal popup
- **Confirmation Email:** Automatic

### To Enable Email Notifications:

1. **Formspree (Recommended)**
   - Already sends email notifications
   - Configure email recipients in Formspree dashboard

2. **Custom Email via Google Sheets**
   - Use Google Apps Script to send emails
   - Add to the Google Apps Script:

```javascript
function sendConfirmationEmail(email, name) {
  MailApp.sendEmail(
    email,
    "Registration Confirmation - Recovery Centre",
    `Dear ${name},\n\nThank you for registering with Recovery Centre. Our team will contact you within 24 hours.\n\nBest regards,\nRecovery Centre Team`
  );
  
  MailApp.sendEmail(
    "support@recoverycentre.com",
    "New Registration Submission",
    `New patient registration:\n${JSON.stringify(data)}`
  );
}
```

---

## 🚀 Deployment Guide

### Option 1: Deploy on Netlify (Free, Recommended)

1. **Create Netlify Account**
   - Go to netlify.com
   - Sign up with GitHub/Google account

2. **Deploy Files**
   - Drag and drop your files to Netlify
   - Or connect GitHub repository

3. **Get Custom Domain**
   - Add custom domain in Netlify settings
   - Configure DNS settings

### Option 2: Deploy on GitHub Pages (Free)

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/recovery-centre.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Repository settings → Pages
   - Select main branch
   - Your site: https://yourusername.github.io/recovery-centre

### Option 3: Deploy on Vercel (Free)

1. Go to vercel.com
2. Connect GitHub repository
3. Auto-deploys on push
4. Gets https automatically

### Option 4: Traditional Web Hosting

1. **Download All Files**
2. **Upload to Hosting via FTP**
   - Connect via FTP client
   - Upload index.html, style.css, script.js
   - Ensure proper folder structure

3. **Configure Domain**
   - Point domain to hosting provider
   - Update DNS records

### Option 5: Docker Containerization

```dockerfile
FROM nginx:latest
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/
EXPOSE 80
```

---

## ⚡ Performance Optimization

### Already Implemented:
1. **CSS Variables** - Efficient styling
2. **Minimal DOM Manipulation** - Fast rendering
3. **Event Delegation** - Optimized listeners
4. **Lazy Loading** - Images load on demand
5. **CSS Animations** - Hardware accelerated
6. **Async Script Loading** - Non-blocking
7. **Responsive Images** - Mobile optimized

### Additional Optimization Tips:

1. **Enable Gzip Compression**
   - Configure on your server
   - Reduces file size by ~70%

2. **Use CDN**
   - Already using CDN for:
     - Google Fonts
     - Font Awesome
     - AOS Library

3. **Image Optimization**
   - Replace placeholders with optimized images
   - Use WebP format for modern browsers
   - Compress images (TinyPNG.com)

4. **Minify Files (Optional)**
   ```bash
   # Install tools
   npm install -g terser csso-cli
   
   # Minify
   terser script.js -o script.min.js
   csso style.css -o style.min.css
   ```

5. **Enable Browser Caching**
   - Add to .htaccess or web server config:
   ```apache
   <IfModule mod_expires.c>
     ExpiresActive On
     ExpiresByType image/jpeg "access plus 1 year"
     ExpiresByType text/css "access plus 1 month"
     ExpiresByType application/javascript "access plus 1 month"
   </IfModule>
   ```

---

## 🔍 SEO Optimization

### Already Optimized:
1. Meta tags (description, keywords)
2. Semantic HTML
3. Heading hierarchy (H1-H6)
4. Image alt text (ready for your images)
5. Mobile responsive
6. Fast loading
7. Accessibility standards

### Additional SEO Steps:

1. **Update Meta Tags**
   **File:** `index.html` (Lines 5-8)
   ```html
   <meta name="description" content="Your business description">
   <meta name="keywords" content="relevant, keywords, here">
   ```

2. **Add Google Analytics**
   ```html
   <!-- Add before closing </head> tag -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_ID');
   </script>
   ```

3. **Add Google Search Console**
   - Submit sitemap to Google
   - Verify ownership
   - Monitor search performance

4. **Create XML Sitemap**
   ```xml
   <!-- sitemap.xml -->
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://yoursite.com/</loc>
       <lastmod>2024-01-15</lastmod>
     </url>
   </urlset>
   ```

5. **Add robots.txt**
   ```text
   User-agent: *
   Allow: /
   Sitemap: https://yoursite.com/sitemap.xml
   ```

---

## ♿ Accessibility

### Already Included:
1. Semantic HTML5 structure
2. ARIA labels for buttons
3. Keyboard navigation support
4. Color contrast compliance
5. Form labels and validation
6. Focus states on interactive elements

### Accessibility Checklist:

- [ ] Test with screen readers (NVDA, JAWS)
- [ ] Verify keyboard navigation (Tab through all links)
- [ ] Check color contrast (ratio ≥ 4.5:1)
- [ ] Ensure video captions (if adding videos)
- [ ] Provide alt text for all images
- [ ] Test on assistive devices

### Testing Tools:
- WAVE: https://wave.webaim.org
- Lighthouse: Chrome DevTools
- NVDA: Free screen reader
- AXLE DevTools: Browser extension

---

## 🐛 Troubleshooting

### Form Not Submitting
**Problem:** Form submission fails
**Solutions:**
1. Check internet connection
2. Verify Formspree form ID is correct
3. Check browser console for errors (F12)
4. Ensure required fields are filled
5. Try in incognito mode

### Images Not Showing
**Problem:** Image placeholders show but no real images
**Solution:** Replace placeholder with actual image paths
```html
<img src="images/your-image.jpg" alt="Description">
```

### Mobile Menu Not Working
**Problem:** Hamburger menu doesn't toggle
**Solutions:**
1. Check JavaScript is enabled
2. Clear browser cache
3. Check for JavaScript errors in console
4. Try in different browser

### Animations Not Smooth
**Problem:** Animations are choppy or laggy
**Solutions:**
1. Close unnecessary browser tabs
2. Disable browser extensions
3. Update graphics drivers
4. Try in Chrome/Firefox

### Form Validation Not Working
**Problem:** Form submits with invalid data
**Solutions:**
1. Check HTML form IDs match JavaScript
2. Verify input name attributes
3. Check browser console for errors
4. Test with different input values

### Slow Loading
**Problem:** Website takes long to load
**Solutions:**
1. Optimize images (reduce file size)
2. Enable server-side compression
3. Use CDN for static files
4. Reduce number of external scripts
5. Enable browser caching

### Styling Issues
**Problem:** CSS not loading or partial styling
**Solutions:**
1. Check CSS file path is correct
2. Clear browser cache (Ctrl+Shift+Del)
3. Check for CSS syntax errors
4. Verify CSS file is in same directory
5. Test in different browser

---

## 📱 Mobile Testing Checklist

- [ ] Test on iPhone, Android
- [ ] Check hamburger menu functionality
- [ ] Verify responsive layout
- [ ] Test form on mobile
- [ ] Check button sizes (min 44x44px)
- [ ] Verify touch-friendly spacing
- [ ] Test video/image loading
- [ ] Check horizontal scroll (none)
- [ ] Test all links work
- [ ] Verify loading speed

---

## 🔐 Security Recommendations

1. **HTTPS Only**
   - Redirect HTTP to HTTPS
   - Use SSL certificate

2. **Form Security**
   - Use Formspree (handles CSRF)
   - Validate all inputs server-side
   - Never trust client-side validation alone

3. **Data Privacy**
   - Comply with GDPR
   - Add Privacy Policy page
   - Add Terms of Service page
   - Secure data transmission

4. **Protect Contact Information**
   - Hide email behind form or image
   - Use Formspree instead of direct email
   - Don't expose admin emails

---

## 📞 Support & Maintenance

### Regular Maintenance:
1. Update contact information quarterly
2. Review and update testimonials monthly
3. Monitor form submissions
4. Check for broken links monthly
5. Update content as needed
6. Review analytics monthly

### Backup Strategy:
- Backup website files monthly
- Backup Google Sheets data
- Keep version history
- Store backups securely

---

## 📄 File Structure

```
recovery-centre/
├── index.html          (Main HTML file)
├── style.css          (Styling & animations)
├── script.js          (JavaScript functionality)
├── README.md          (This file)
└── images/            (Your images folder)
    ├── logo.png
    ├── team.jpg
    └── ...
```

---

## 🎓 Resources

- **HTML**: https://developer.mozilla.org/en-US/docs/Web/HTML
- **CSS**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **Formspree**: https://formspree.io/docs
- **Font Awesome**: https://fontawesome.com
- **Google Fonts**: https://fonts.google.com
- **AOS Library**: https://michalsnik.github.io/aos/

---

## 🎯 Next Steps

1. ✅ Customize contact information
2. ✅ Update color scheme if needed
3. ✅ Add real images
4. ✅ Set up form submission
5. ✅ Deploy to hosting
6. ✅ Configure domain
7. ✅ Add Google Analytics
8. ✅ Set up SSL certificate
9. ✅ Test all functionality
10. ✅ Launch and monitor

---

## 📄 License

This website template is provided as-is for use by the Recovery Centre and authorized personnel.

---

## 👥 Credits

**Built with:**
- HTML5, CSS3, JavaScript
- Google Fonts (Sora, Poppins)
- Font Awesome Icons
- AOS (Animate On Scroll)
- Formspree (Form Management)

---

## 📧 Questions?

For technical support or customization assistance, contact your development team or refer to the online resources above.

**Last Updated:** January 2024
**Version:** 1.0
**Status:** Production Ready ✅

---

**Thank you for choosing Recovery Centre! We wish you success in helping those seeking recovery. 💚**
