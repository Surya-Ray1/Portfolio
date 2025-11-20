# 🚀 Modern Portfolio Website

A stunning, responsive portfolio website built with React and Vite, perfect for showcasing your software development skills and projects.

## ✨ Features

- 🎨 Modern, gradient-based design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🎭 Smooth animations and transitions
- 📧 Contact form
- 📄 Resume download
- 🔗 Social media integration
- 🎯 Easy to customize

## 🛠️ Tech Stack

- React 19
- Vite
- CSS3 with modern features
- Font Awesome icons

## 📋 Sections

1. **Hero** - Eye-catching introduction with call-to-actions
2. **About** - Personal story and statistics
3. **Skills** - Technical skills with progress bars
4. **Projects** - Portfolio of your best work
5. **Contact** - Get in touch form and social links
6. **Footer** - Quick links and additional info

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio-site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## ⚙️ Customization

### Update Your Information

1. **Personal Details**: 
   - Open each component file and replace placeholder text with your information
   - Update name, tagline, email, social links

2. **Profile Image**:
   - Replace the emoji in `Hero.jsx` with an actual image
   - Add your image to `src/assets/` folder

3. **Skills**:
   - Edit `src/components/Skills.jsx` to update your technical skills
   - Adjust skill levels (0-100)

4. **Projects**:
   - Update `src/components/Projects.jsx` with your actual projects
   - Add real GitHub links and live demo URLs
   - Replace emoji icons with project screenshots

5. **Resume**:
   - Replace `public/offcampusssss.pdf` with your resume
   - Update the filename in `Navbar.jsx` if needed

6. **Colors & Styling**:
   - Main gradient: `#667eea` to `#764ba2`
   - Accent color: `#ffd700`
   - Modify CSS files to change color scheme

## 📦 Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🌐 Deploy to Vercel

### Method 1: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

### Method 2: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in
3. Click "Add New Project"
4. Import your GitHub repository (you'll need to push your code to GitHub first)
5. Vercel will automatically detect the settings
6. Click "Deploy"

### Method 3: Deploy Directly (No Git)

1. Build your project:
```bash
npm run build
```

2. Install Vercel CLI:
```bash
npm install -g vercel
```

3. Navigate to your project:
```bash
cd portfolio-site
```

4. Deploy:
```bash
vercel --prod
```

5. Follow the prompts and your site will be live!

## 🔗 After Deployment

Your site will be available at a Vercel URL like:
`https://your-portfolio-name.vercel.app`

You can:
- Add a custom domain in Vercel settings
- Enable analytics
- Set up automatic deployments from GitHub

## 📝 To-Do After Setup

- [ ] Replace all placeholder text with your information
- [ ] Add your actual profile photo
- [ ] Update social media links (GitHub, LinkedIn, Email)
- [ ] Add your real projects with screenshots
- [ ] Upload your resume PDF
- [ ] Test all links and forms
- [ ] Optimize images for faster loading
- [ ] Add meta tags for SEO
- [ ] Set up contact form backend (EmailJS, Formspree, etc.)
- [ ] Test on multiple devices and browsers

## 🎨 Color Scheme

- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Accent: `#ffd700` (Gold)
- Background: `#f8f9fa` (Light Gray)
- Text: `#2d3748` (Dark Gray)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Icons by [Font Awesome](https://fontawesome.com/)
- Built with [Vite](https://vitejs.dev/)
- Powered by [React](https://react.dev/)

---

**Made with ❤️ and React**

Happy coding! 🚀
