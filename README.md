# Isabela Munevar - Academic Portfolio Website

A modern, SEO-optimized academic portfolio website built with React and Vite, showcasing research publications, teaching experience, and professional achievements in Development Economics and Economics of Education.

## 🚀 Features

- **SEO Optimized**: Comprehensive meta tags, structured data, and search engine optimization
- **Responsive Design**: Mobile-first approach with Bootstrap integration
- **Academic Focus**: Specialized sections for research, publications, and teaching
- **Performance Optimized**: Built with Vite for fast loading and development
- **Accessibility**: Following web accessibility best practices

## 📁 Project Structure

```
src/
├── components/
│   ├── analytics/          # Google Analytics integration
│   ├── featured/           # Featured papers component
│   ├── footer/             # Site footer
│   ├── navbar/             # Navigation bar
│   ├── research/           # Research category component
│   ├── seo/                # SEO helper components
│   └── teaching/           # Teaching experience component
├── pages/
│   ├── 404/                # Not found page
│   ├── contact/            # Contact page
│   ├── home/               # Homepage
│   ├── research/           # Research publications page
│   └── teaching/           # Teaching experience page
├── utils/
│   └── structuredData.js   # Structured data for SEO
└── assets/                 # Images and static assets
```

## 🔍 SEO Features

### Meta Tags & Open Graph
- Comprehensive meta descriptions for each page
- Open Graph tags for social media sharing
- Twitter Card integration
- Canonical URLs to prevent duplicate content

### Structured Data
- Person schema for homepage
- Academic publication schemas
- Educational content markup
- JSON-LD structured data implementation

### Technical SEO
- XML Sitemap (`/sitemap.xml`)
- Robots.txt configuration
- Optimized image alt texts
- Semantic HTML structure
- Clean URL structure

### Performance SEO
- Preconnect to external resources
- DNS prefetch for fonts
- Optimized meta viewport
- Efficient asset loading

## 🛠️ Technologies Used

- **React 19**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **React Bootstrap**: UI component library
- **React Helmet**: Dynamic head management for SEO
- **CSS Modules**: Scoped styling

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone [repository-url]
cd bela
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

5. Preview production build
```bash
npm run preview
```

## 📊 SEO Checklist

- ✅ Meta titles and descriptions for all pages
- ✅ Open Graph and Twitter Card tags
- ✅ Structured data (JSON-LD)
- ✅ XML Sitemap
- ✅ Robots.txt
- ✅ Canonical URLs
- ✅ Image alt texts
- ✅ Semantic HTML
- ✅ Mobile-responsive design
- ✅ Fast loading times
- ✅ Clean URL structure

## 🔧 SEO Configuration

### Google Analytics (Optional)
To add Google Analytics tracking:

1. Get your Google Analytics tracking ID
2. Update the `GoogleAnalytics` component in `/src/components/analytics/`
3. Add the component to your main App.jsx

### Sitemap Updates
When adding new pages:
1. Update `/public/sitemap.xml`
2. Add appropriate meta tags using the SEO helpers
3. Include structured data where relevant

## 📝 Content Management

### Adding Research Publications
Update `/src/pages/research/papers.js` with new publications. The structure supports:
- Work in progress
- Peer-reviewed publications
- Policy briefs
- Book chapters

### Updating Teaching Experience
Modify the teaching data in `/src/pages/teaching/Teaching.jsx` to reflect current positions and courses.

## 🎨 Styling

The project uses CSS Modules for component-scoped styling:
- Global styles: `/src/index.css` and `/src/App.css`
- Component styles: `[ComponentName].module.css`
- Bootstrap integration for responsive grid and utilities

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 576px
- Tablet: 576px - 768px
- Desktop: > 768px

## 🔍 SEO Best Practices Implemented

1. **Page-specific meta tags**: Each page has unique titles and descriptions
2. **Structured data**: Rich snippets for better search results
3. **Internal linking**: Proper navigation structure
4. **Image optimization**: Alt texts and responsive images
5. **URL structure**: Clean, descriptive URLs
6. **Site speed**: Optimized loading performance
7. **Mobile-first**: Responsive design for all devices

## 📈 Performance Optimization

- Vite for fast development and building
- Code splitting with React Router
- Optimized images and assets
- Preconnect hints for external resources
- Efficient CSS with modules

## 🤝 Contributing

When contributing:
1. Maintain SEO best practices
2. Update meta tags for new pages
3. Include structured data where appropriate
4. Test responsive design
5. Validate HTML and accessibility

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- [Universidad de Los Andes, Chile](https://www.uandes.cl/)
- [Harvard Center for International Development](https://www.hks.harvard.edu/centers/cid)
- [Columbia University](https://www.columbia.edu/)

---

Built with ❤️ for academic excellence and research dissemination.
