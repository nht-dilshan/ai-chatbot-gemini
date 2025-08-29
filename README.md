# 🤖 AI Chatbot - Gemini Powered

A modern, responsive AI chatbot built with React and Vite, powered by Google's Gemini AI. Features beautiful markdown rendering, responsive design, and a user-friendly interface.

## ✨ Features

- 💬 **Real-time Chat** - Instant responses from Gemini AI
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎯 **Enhanced Markdown** - Colorful bullet points, numbered lists, and rich formatting
- 🔒 **Secure API Key Management** - Environment variable configuration
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🌈 **Rich Text Display** - Colored headings, code blocks, tables, and more

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- A Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nht-dilshan/ai-chatbot-gemini.git
   cd online-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   ```
   
   Edit `.env` and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🔑 Getting Your Gemini API Key

### Step 1: Visit Google AI Studio
Go to [Google AI Studio](https://aistudio.google.com/)

### Step 2: Sign In
Sign in with your Google account

### Step 3: Create API Key
1. Click on "Get API Key" in the left sidebar
2. Click "Create API Key"
3. Choose "Create API key in new project" or select an existing project
4. Copy the generated API key

### Step 4: Configure Your Project
1. Open the `.env` file in your project root
2. Replace `your_actual_api_key_here` with your copied API key
3. Save the file

⚠️ **Important**: Never commit your `.env` file to version control. It's already added to `.gitignore`.

## 📦 Dependencies

### Core Dependencies
- **React** `^19.1.1` - UI framework
- **React DOM** `^19.1.1` - DOM rendering for React

### UI & Styling
- **Tailwind CSS** `^4.1.12` - Utility-first CSS framework
- **@tailwindcss/postcss** `^4.1.12` - PostCSS plugin for Tailwind v4
- **@tailwindcss/typography** `^0.5.16` - Typography plugin for enhanced text styling
- **PostCSS** `^8.5.6` - CSS post-processor
- **Autoprefixer** `^10.4.21` - CSS vendor prefixes

### Components & Icons
- **React Markdown** `^10.1.0` - Markdown rendering with custom components
- **Lucide React** `^0.542.0` - Beautiful icons (Send, Bot, User, Loader2, etc.)

### Development Tools
- **Vite** `^7.1.2` - Build tool and development server
- **ESLint** `^9.33.0` - Code linting
- **@eslint/js** `^9.33.0` - ESLint JavaScript configuration
- **eslint-plugin-react-hooks** `^5.2.0` - React hooks linting rules
- **eslint-plugin-react-refresh** `^0.4.20` - React refresh linting rules
- **@vitejs/plugin-react** `^5.0.0` - Vite React plugin
- **@types/react** `^19.1.10` - TypeScript type definitions for React
- **@types/react-dom** `^19.1.7` - TypeScript type definitions for React DOM
- **globals** `^16.3.0` - Global variables for ESLint

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🎨 UI Features

### Responsive Design
- **Mobile First**: Optimized for mobile devices (320px+)
- **Tablet Support**: Perfect layout for tablets (640px+)
- **Desktop Enhancement**: Full features on desktop (1024px+)

### Message Formatting
- **Headings**: Color-coded H1 (blue), H2 (indigo), H3 (purple)
- **Lists**: 
  - Bullet points with blue colored bullets
  - Numbered lists with gradient circular badges
- **Text Styling**:
  - **Bold text** in blue
  - *Italic text* in purple
  - `Inline code` with red text and gray background
- **Code Blocks**: Gray background with blue left border
- **Tables**: Professional styling with blue headers
- **Links**: Blue with hover effects and external opening

### Interactive Elements
- **Auto-scroll** to latest messages
- **Copy message** functionality
- **Clear chat** option
- **Character counter** for input
- **Loading animations** with spinning icons
- **Typing indicators** when AI is responding

## 🔧 Configuration

### Environment Variables
Create a `.env` file with:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### Tailwind Configuration
The project uses Tailwind CSS v4 with:
- Typography plugin for enhanced markdown styling
- Custom color schemes
- Responsive breakpoints
- Custom animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Add environment variable `VITE_GEMINI_API_KEY` in Vercel dashboard
3. Deploy automatically

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Add environment variable in Site settings > Environment variables
3. Deploy automatically

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request



## 🆘 Troubleshooting

### Common Issues

**API Key Error**
- Make sure your `.env` file exists in the project root
- Verify the API key is correct and active
- Restart the development server after adding the API key

**Styling Issues**
- Clear browser cache
- Make sure Tailwind CSS is properly configured
- Check that all dependencies are installed

**Build Issues**
- Delete `node_modules` and run `npm install` again
- Make sure Node.js version is 16 or higher

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Look through existing GitHub issues
3. Create a new issue with detailed information

## 🎉 Acknowledgments

- Google Gemini AI for the powerful language model
- React team for the amazing framework
- Tailwind CSS for the utility-first styling
- Lucide React for beautiful icons
- All contributors and users of this project

---

**Made with ❤️ using React, Vite, and Gemini AI**
