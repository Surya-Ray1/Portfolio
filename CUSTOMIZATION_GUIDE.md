# 📝 CUSTOMIZATION CHECKLIST

## 🎯 Your Portfolio is Ready! Now Let's Personalize It

### Step 1: Update Personal Information in Hero Section
**File:** `src/components/Hero.jsx`

Replace these lines:
```jsx
Line 8: Hi, I'm <span className="highlight">Your Name</span>
Line 10: <h2 className="hero-subtitle">Software Developer</h2>
Line 11-13: Update the description paragraph
Line 18: href="https://github.com/yourusername" → Your GitHub
Line 21: href="https://linkedin.com/in/yourusername" → Your LinkedIn
Line 24: href="mailto:your.email@example.com" → Your Email
```

---

### Step 2: Update About Section
**File:** `src/components/About.jsx`

Lines 11-23: Rewrite the three paragraphs about yourself
- Who are you?
- What's your journey in software development?
- What do you do when not coding?

Update stats (Lines 25-35):
- Number of projects completed
- Technologies you know
- Your commitment level

---

### Step 3: Update Skills
**File:** `src/components/Skills.jsx`

Lines 6-31: Update skill categories and levels
```jsx
Example:
{ name: 'React', level: 90 }  // Change to your actual skill level (0-100)
```

Add/Remove skills based on what you know:
- Frontend skills
- Backend skills
- Tools & technologies

---

### Step 4: Update Projects (MOST IMPORTANT!)
**File:** `src/components/Projects.jsx`

For each project (Lines 7-53), update:
```jsx
{
  title: 'Your Project Name',
  description: 'What does it do? What problem does it solve?',
  technologies: ['Tech1', 'Tech2', 'Tech3'],  // Technologies used
  image: '🎨',  // Or replace with actual image
  github: 'https://github.com/yourusername/your-repo',  // Your GitHub repo
  live: 'https://your-live-demo.com'  // Live demo URL
}
```

**How to add project images:**
1. Save image in `src/assets/project1.jpg`
2. Import: `import project1 from '../assets/project1.jpg';`
3. Use: `image: project1` (instead of emoji)

---

### Step 5: Update Contact Information
**File:** `src/components/Contact.jsx`

Update:
- Line 44: Email address
- Line 45: Email link
- Line 52: LinkedIn URL
- Line 60: GitHub URL

**Optional: Set up real contact form**
- Use [Formspree](https://formspree.io/) or [EmailJS](https://www.emailjs.com/)
- Free and easy to integrate
- See their docs for React integration

---

### Step 6: Update Footer
**File:** `src/components/Footer.jsx`

- Line 11: Replace "Your Name"
- Lines 19-23: Update navigation links if needed
- Line 32: GitHub URL
- Line 35: LinkedIn URL
- Line 38: Email
- Line 41: Twitter (optional)
- Line 51: Replace "Your Name"

---

### Step 7: Update Navbar
**File:** `src/components/Navbar.jsx`

- Line 24: Replace `<YourName />` with your name
- Line 33: Update resume filename if different

---

### Step 8: Update HTML Meta Tags
**File:** `index.html`

- Line 7: Update description
- Line 8: Update title with your name

---

### Step 9: Update Resume
**Already Done!** Your resume is in `public/offcampusssss.pdf`

If you want to rename it:
1. Rename file in `public/` folder
2. Update link in `src/components/Navbar.jsx` (Line 33)

---

### Step 10: Add Your Profile Picture (Optional)

**Method 1: Use an actual image**
1. Add your photo to `src/assets/profile.jpg`
2. In `src/components/Hero.jsx`, replace:
```jsx
import profileImg from './assets/profile.jpg';

// Then replace line 30-32 with:
<div className="profile-img">
  <img src={profileImg} alt="Profile" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%'}} />
</div>
```

**Method 2: Keep it simple with initials**
Replace the emoji (👨‍💻) with your initials like "SK" or "JS"

---

## 🎨 Change Color Scheme (Optional)

All gradient colors use:
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Accent: `#ffd700` (Gold)

To change:
1. Find and replace `#667eea` with your primary color
2. Find and replace `#764ba2` with your secondary color
3. Find and replace `#ffd700` with your accent color

Use VS Code's Find & Replace (Ctrl+H) across all files!

---

## ✅ Testing Checklist

Before deploying, check:
- [ ] All personal information updated
- [ ] All links work (GitHub, LinkedIn, Email)
- [ ] Resume downloads correctly
- [ ] Projects have real links
- [ ] Mobile responsive (test on phone or use browser dev tools)
- [ ] All sections look good
- [ ] No placeholder text remaining

---

## 🚀 Ready to Deploy?

Once you've customized everything:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

3. **Share your portfolio!**
   - Add to resume
   - Update LinkedIn
   - Share on Twitter
   - Add to GitHub profile

---

## 💡 Pro Tips

1. **Keep it updated:** Add new projects regularly
2. **Quality over quantity:** Show your 4-6 best projects
3. **Real links matter:** Ensure all GitHub repos are public
4. **Write good descriptions:** Explain what problem each project solves
5. **Mobile first:** Most recruiters will view on mobile
6. **Fast loading:** Optimize images (use tinypng.com)
7. **SEO matters:** Update meta tags with relevant keywords

---

## 🎯 What Recruiters Look For

✅ Clean, professional design
✅ Working projects with live demos
✅ Good GitHub profile with code
✅ Clear contact information
✅ Easy navigation
✅ Fast loading time
✅ Mobile responsive
✅ Recent activity/projects

---

**Need help?** Check the `PORTFOLIO_README.md` and `DEPLOY_INSTRUCTIONS.md` files!

Good luck with your job search! 🚀
