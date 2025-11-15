# Future Tech Systems Limited - Next.js Website

This is the Next.js conversion of the Future Tech Systems Limited WordPress website. It's a modern, responsive website built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

- **Modern Stack**: Built with Next.js 14, React 18, and TypeScript
- **Responsive Design**: Fully responsive using Tailwind CSS
- **SEO Optimized**: Server-side rendering and metadata optimization
- **Fast Performance**: Optimized images and code splitting
- **Modern UI**: Clean, professional design with smooth animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: SVG icons (no external dependencies)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:

```bash
cd future-tech-systems-ltd
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Email Configuration (Contact Form)

The contact form uses nodemailer to send emails via Gmail. To enable email functionality:

### Local Development

1. Create a `.env.local` file in the root directory (never commit this file!):

```bash
SMTP_USER=futuretechsystemsltd@gmail.com
SMTP_PASSWORD=your-gmail-app-password-here
```

2. **For Gmail**, you need to generate an App Password:

   - Go to https://myaccount.google.com/security
   - Enable "2-Step Verification" if not already enabled
   - Go to App passwords: https://myaccount.google.com/apppasswords
   - Generate an App Password for "Mail"
   - Use the generated App Password (not your regular Gmail password)

3. The contact form will send emails to `futuretechsystemsltd@gmail.com` when submitted.

**⚠️ SECURITY WARNING**: 
- **Never commit `.env.local` to Git** - it's already in `.gitignore`
- **Never share your App Password** publicly
- **For production deployment**, set environment variables through your hosting platform's dashboard (see Deployment section)

**Note**: The displayed contact email on the site remains `miannavid131@yahoo.com`, but form submissions are sent to the Gmail account and CC'd to the Yahoo address.

## Project Structure

```
future-tech-systems-ltd/
├── app/                    # Next.js App Router directory
│   ├── about-us/          # About Us page
│   ├── careers/           # Careers page
│   ├── contact-us/        # Contact Us page
│   ├── ourservices/       # Services listing page
│   ├── services/          # Individual service pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── Footer.tsx        # Footer component
│   └── Hero.tsx          # Hero slider component
├── public/               # Static assets (images, etc.)
└── package.json          # Dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Converting Assets

To complete the conversion, you need to copy the WordPress assets to the Next.js public directory:

```bash
# Copy images from WordPress to Next.js public directory
cp -r wp-content/themes/shieldsystem/assets/* public/
cp -r wp-content/uploads/* public/wp-content/uploads/
```

## Deployment

### Security: Environment Variables

**⚠️ IMPORTANT: Never commit `.env.local` or any file containing passwords to Git!**

The `.env.local` file is already included in `.gitignore` to prevent accidental commits. When deploying, you must configure environment variables on your hosting platform instead of uploading the file.

### Setting Environment Variables for Deployment

#### Vercel (Recommended)

1. After importing your repository to Vercel:
2. Go to your project settings → Environment Variables
3. Add the following variables:
   - `SMTP_USER` = `futuretechsystemsltd@gmail.com`
   - `SMTP_PASSWORD` = `your-gmail-app-password-here`
4. Select the environment (Production, Preview, Development)
5. Save and redeploy

#### Netlify

1. Go to Site settings → Environment variables
2. Add `SMTP_USER` and `SMTP_PASSWORD`
3. Save and redeploy

#### Other Platforms

Configure environment variables in your platform's settings/dashboard:
- **AWS Amplify**: App settings → Environment variables
- **Railway**: Project → Variables
- **Render**: Environment → Environment Variables
- **Traditional servers**: Use your server's environment variable configuration

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel

1. **Before pushing to GitHub**: Make sure `.env.local` is NOT in your repository (it's in `.gitignore`)
2. Push your code to GitHub
3. Import your repository in Vercel
4. **Configure environment variables** in Vercel dashboard (see above)
5. Vercel will automatically deploy your Next.js application

### Deploy to Other Platforms

Next.js can be deployed to any platform that supports Node.js:

- Vercel (recommended)
- Netlify
- AWS Amplify
- Railway
- Render
- Docker
- Traditional web servers with Node.js

**Remember**: Always set environment variables through your hosting platform's dashboard, never commit them to Git!

## Features Overview

### Pages

- **Home**: Hero slider, services overview, testimonials
- **About Us**: Company information and values
- **Services**: Complete list of all services with detailed pages
- **Contact Us**: Contact form and company information
- **Careers**: Career opportunities and benefits

### Components

- **Header**: Responsive navigation with mobile menu
- **Footer**: Company footer with copyright information
- **Hero**: Image slider with automatic transitions

## Customization

### Colors

Edit the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Content

Update content in the respective page files in the `app` directory.

## Support

For questions or issues, please contact Future Tech Systems Limited at miannavid131@yahoo.com

## License

© 2025 Future Tech Systems Limited. All Rights Reserved.
