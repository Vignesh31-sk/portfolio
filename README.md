# Vignesh S - Portfolio

A modern, interactive portfolio website built with Next.js, Material-UI, and Framer Motion.

## Features

- 🌓 **Dark/Light Mode Toggle**: Seamless theme switching with smooth animations
- 📱 **Fully Responsive**: Optimized for all device sizes
- ✨ **Smooth Animations**: Built with Framer Motion for engaging user experience
- 🎨 **Modern Design**: Clean, professional UI with gradient accents
- 🔄 **Dynamic Content**: Easy-to-update JSON-based content management
- 🚀 **Performance Optimized**: Fast loading times and smooth interactions
- 🔗 **GitHub Integration**: Automatic fetching of latest repositories
- 📊 **Interactive Sections**: Animated filtering, expandable timelines, and more

## Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **UI Library**: Material-UI (MUI)
- **Animations**: Framer Motion
- **Styling**: CSS-in-JS with MUI theming
- **Icons**: Material-UI Icons + React Icons
- **Fonts**: Inter, Poppins, Roboto

## Project Structure

```
portfolio/
├── app/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Navigation header with profile info
│   │   ├── Hero.tsx         # Hero section with CTA buttons
│   │   ├── Skills.tsx       # Skills showcase with filtering
│   │   ├── ExperienceTimeline.tsx  # Work experience timeline
│   │   ├── Projects.tsx     # Projects grid with GitHub integration
│   │   ├── Achievements.tsx # Awards and certifications
│   │   ├── Education.tsx    # Educational background
│   │   ├── Extracurriculars.tsx  # Activities and leadership
│   │   └── Footer.tsx       # Contact info and links
│   ├── contexts/
│   │   └── ThemeContext.tsx # Dark/light mode provider
│   ├── layout.tsx           # Root layout with fonts and providers
│   └── page.tsx             # Main portfolio page
├── data/                    # Content management (JSON files)
│   ├── profile.json         # Personal information
│   ├── skills.json          # Technical skills
│   ├── experience.json      # Work experience
│   ├── projects.json        # Project showcases
│   ├── achievements.json    # Awards and certifications
│   ├── education.json       # Educational background
│   └── extracurriculars.json # Activities and leadership
└── public/                  # Static assets
    ├── headshot.jpg         # Profile picture
    ├── projects/            # Project images
    ├── achievements/        # Achievement badges
    ├── certifications/      # Certificate images
    └── education/           # Institution logos
```

## Quick Start

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Add your profile picture**

   - Add your headshot as `public/headshot.jpg`

4. **Update your information**

   - Edit the JSON files in the `data/` directory
   - See "Updating Content" section below

5. **Run the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`

## Updating Content

### Personal Information (`data/profile.json`)

```json
{
  "name": "Your Name",
  "title": "Your Professional Title",
  "location": "Your Location",
  "email": "your.email@example.com",
  "phone": "+1234567890",
  "github": "your-github-username",
  "linkedin": "linkedin.com/in/your-profile",
  "bio": "Your professional bio...",
  "headshot": "/headshot.jpg"
}
```

### Skills (`data/skills.json`)

Organize your skills into three categories:

- `languages`: Programming languages
- `tools`: Development tools
- `frameworks`: Frameworks and libraries

Available icons: Check `app/components/Skills.tsx` for the icon mapping.

### Experience (`data/experience.json`)

Add your work experience with:

- Company details
- Role and duration
- Tech stack used
- Detailed description

### Projects (`data/projects.json`)

Showcase your projects with:

- Project images (store in `public/projects/`)
- Tech stack
- GitHub and live demo links
- Categories for filtering

### Education (`data/education.json`)

Include your educational background:

- Institution details
- Degree and specialization
- Duration and grades
- Institution logos (store in `public/education/`)

### Achievements & Certifications (`data/achievements.json`)

List your accomplishments:

- Set `type` to either "achievement" or "certification"
- Include issuer information for certifications
- Add images (store in `public/achievements/` or `public/certifications/`)

### Extracurricular Activities (`data/extracurriculars.json`)

Highlight your involvement:

- Organization details
- Your role and duration
- Impact and achievements
- Activity type (affects icon and color)

## Customization

### Colors and Themes

Edit `app/contexts/ThemeContext.tsx` to customize:

- Primary and secondary colors
- Dark and light mode palettes
- Typography settings

### Animations

Modify animation settings in individual components:

- Animation durations
- Easing functions
- Stagger delays
- Hover effects

### Layout and Styling

Components use Material-UI's `sx` prop for styling:

- Responsive breakpoints
- Spacing and layout
- Colors and effects

## GitHub Integration

The portfolio automatically fetches your latest GitHub repositories. Make sure:

1. Your GitHub username is correct in `data/profile.json`
2. Your repositories are public
3. Add descriptions to your repos for better display

## Adding Images

### Supported Formats

- JPEG, PNG, WebP for photos
- SVG for logos and icons

### Recommended Sizes

- **Profile Picture**: 400x400px
- **Project Images**: 800x400px (2:1 ratio)
- **Achievement/Certification Images**: 600x400px
- **Institution Logos**: 200x200px (square)

### Optimization Tips

- Compress images before adding
- Use appropriate formats (WebP for photos, SVG for logos)
- Consider using Next.js Image optimization

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Deploy automatically on every push

### Other Platforms

- **Netlify**: Drag and drop the `out` folder after `npm run build`
- **GitHub Pages**: Use `npm run export` and deploy the `out` folder

## Performance Tips

1. **Image Optimization**: Use Next.js Image component
2. **Lazy Loading**: Components load on scroll using `viewport` prop
3. **Code Splitting**: Components are automatically split by Next.js
4. **Font Loading**: Fonts are optimized with `next/font`

## Accessibility

The portfolio includes:

- Proper ARIA labels
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Common Issues

1. **GitHub API Rate Limiting**

   - The portfolio handles this gracefully with fallbacks
   - Consider implementing GitHub token authentication for higher limits

2. **Image Loading Issues**

   - Check file paths and extensions
   - Ensure images are in the correct public directories

3. **Animation Performance**
   - Reduce animation complexity on slower devices
   - Consider `prefers-reduced-motion` media query

### Development Issues

1. **Module Not Found**

   ```bash
   npm install
   ```

2. **TypeScript Errors**

   - Check component imports
   - Ensure all required props are provided

3. **Build Errors**
   ```bash
   npm run build
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Vignesh S**

For questions or support, reach out via the contact information in the portfolio.
