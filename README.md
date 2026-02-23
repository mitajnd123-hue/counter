# 🚀 Counter - Full Stack Todo Application

A modern, feature-rich Todo application built with React, showcasing best practices, advanced patterns, and production-ready features perfect for interviews and portfolio.

![React Version](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features Showcase

### 🎯 Core Features
- ✅ **Complete Todo Management** - CRUD operations with priority levels
- 📊 **Interactive Dashboard** - Real-time charts and analytics
- 👤 **Authentication System** - Login/logout with protected routes
- 🎨 **Modern UI/UX** - Professional design with animations
- 🌓 **Theme Toggle** - Light/dark mode support
- 💾 **Data Persistence** - LocalStorage for data retention
- 🌐 **API Integration** - Async operations with JSONPlaceholder

### 🔥 Advanced Features
- 📈 **Data Visualization** - SVG-based Pie, Progress & Bar charts
- 🔔 **Toast Notifications** - Context-based notification system
- 🖼️ **Image Upload** - Drag & drop with preview
- ⚙️ **Settings Page** - Complete preferences management
- 📤 **Export/Import** - JSON-based data backup/restore
- 🔍 **Search** - Real-time search across todos
- 📱 **Fully Responsive** - Mobile-first design
- 🎭 **Loading States** - Elegant loading indicators
- ⌨️ **Keyboard Shortcuts** - Power user features

### 🏗️ Technical Highlights
- 🧩 **Component Architecture** - Modular & reusable
- 🔄 **Context API** - Global state management
- 🪝 **Custom Hooks** - useLocalStorage, useAuth, useToast
- 🛡️ **Route Protection** - Authentication guards
- 🎨 **Professional Styling** - Sidebar layout with header
- 📦 **Code Organization** - Clean folder structure
- ♿ **Accessibility** - ARIA labels & keyboard navigation
- 🎯 **Performance** - Memoization and optimization

## 🛠️ Technologies

- **React 19.2.4** - Latest React features
- **React Router DOM 7.13.0** - Client-side routing
- **Context API** - State management
- **LocalStorage API** - Data persistence
- **CSS3** - Modern styling features
- **ES6+** - Modern JavaScript

## 📦 Quick Start

## 📦 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Visit `http://localhost:3000`

**Demo Credentials:**
- Username: `admin`
- Password: `password`

## 📱 Pages Overview

### 1. Dashboard (`/`)
- 📊 Statistics cards (Total, Completed, Pending, High Priority)
- 📈 Circular progress chart showing completion percentage
- 🥧 Pie chart for priority distribution
- 📊 Bar chart for task status overview

### 2. Todos (`/todos`)
- ➕ Add todos with title, priority, and due date
- ✏️ Edit todos inline
- 🗑️ Delete with undo functionality
- 🔍 Filter by status and search
- 🌐 Toggle API mode for live data
- 📊 Real-time statistics

### 3. Profile (`/profile`)
- 🖼️ Upload profile picture (drag & drop)
- 📝 Edit personal information
- 💾 LocalStorage persistence
- 📊 Account statistics

### 4. Settings (`/settings`)
- 🔔 Notification preferences
- 🎨 App customization
- 📤 Export data as JSON
- 📥 ImportFrom backup
- 🗑️ Clear all data

### 5. Counter (`/counter`)
- 🔢 Simple counter demo
- Increment, decrement, reset

### 6. About (`/about`)
- ℹ️ Project information
- 📚 Features list

## 🎨 UI Features

### Sidebar Navigation
- Fixed sidebar with gradient background
- Active page highlighting
- Icons for each menu item
- Collapsible on mobile

### Header
- Search bar functionality
- Notification badge
- User profile dropdown
- Responsive hamburger menu

### Responsive Design Breakpoints
- 📱 Mobile: 320px - 768px
- 📲 Tablet: 768px - 1024px
- 💻 Desktop: 1024px+

## 🔥 Key Implementations

### Custom Hooks
```javascript
// useLocalStorage
const [value, setValue] = useLocalStorage('key', defaultValue);

// useAuth  
const { user, login, logout } = useAuth();

// useToast
const toast = useToast();
toast.success('Message');
```

### Context Providers
- **AuthContext** - Authentication state
- **ToastContext** - Notification system

### API Integration
- Async/await patterns
- Error handling
- Loading states
- Toggle between local/API data

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── ProtectedRoute.jsx
│   └── Toast.jsx
├── context/            # Context providers
│   └── AuthContext.js
├── hooks/              # Custom hooks
│   └── useLocalStorage.js
├── pages/              # Page components
│   ├── Dashboard.jsx   # Charts & analytics
│   ├── TodoPage.jsx    # Todo management
│   ├── Profile.jsx     # User profile
│   ├── Settings.jsx    # App settings
│   ├── About.jsx       # About page
│   └── Home.jsx
├── services/           # API services
│   └── api.js          # Todo API
├── App.js             # Main app
└── App.css            # Global styles
```

## 🎯 Interview Talking Points

### Architecture Decisions
- **Component Composition** - Reusable, single-responsibility components
- **Context over Props Drilling** - Clean state management
- **Custom Hooks** - Encapsulated logic & reusability
- **Protected Routes** - Security implementation

### Performance Optimizations
- **useCallback** - Memoized functions
- **useMemo** - Cached computations
- **Lazy Loading** - Code splitting ready
- **LocalStorage** - Reduced API calls

### Best Practices
- **Semantic HTML** - Proper markup
- **Accessibility** - ARIA labels, keyboard navigation
- **Error Boundaries** - Graceful error handling
- **Loading States** - Better UX
- **Responsive Design** - Mobile-first approach

### Code Quality
- **Clean Code** - Readable and maintainable
- **Consistent Naming** - Clear conventions
- **Component Organization** - Logical structure
- **Comments** - Where necessary

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to:
- ✅ Vercel (Recommended)
- ✅ Netlify
- ✅ GitHub Pages
- ✅ Firebase Hosting

## 🧪 Testing

```bash
npm test              # Run tests
npm test -- --coverage # With coverage
```

## 📝 Scripts

| Script | Description |
|--------|-------------|

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

| Script | Description |
|--------|-------------|
| `npm start` | Development server |
| `npm build` | Production build |
| `npm test` | Run test suite |

## 🌟 Features Deep Dive

### Toast Notification System
- 4 types: success, error, warning, info
- Auto-dismiss after duration
- Context-based implementation
- Queue management for multiple toasts

### Charts Implementation
- **Circular Progress** - CPU/Memory-style gauge
- **Pie Chart** - Priority distribution with SVG paths
- **Bar Chart** - Status comparison with animations

### Data Export/Import
- Export all todos, profile & settings as JSON
- Import with validation
- Backup & restore functionality

### Image Upload
- Drag & drop interface
- File validation (size, type)
- Base64 encoding for LocalStorage
- Preview before upload

## 📊 Data Flow

```
User Action → Component → Context/Hook → LocalStorage/API
                                ↓
                          State Update
                                ↓
                           Re-render
```

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ React fundamentals (props, state, lifecycle)
- ✅ Advanced hooks (useContext, useMemo, useCallback)
- ✅ Routing & navigation 
- ✅ API integration & async operations
- ✅ State management patterns
- ✅ CSS styling & animations
- ✅ Responsive design principles
- ✅ Component architecture
- ✅ Error handling strategies
- ✅ Performance optimization

## 🐛 Known Issues & Improvements

### Potential Enhancements
- Add dark mode persistence
- Implement search history
- Add todo categories/tags
- Real-time collaboration
- Backend integration
- Unit test coverage
- E2E testing with Cypress
- PWA support
- Offline functionality

## 📄 License

MIT License - feel free to use this project for learning and portfolio purposes.

## 👨‍💻 Author

Created as a comprehensive React practice project showcasing modern development practices.

## 🙏 Acknowledgments

- React team for amazing framework
- JSONPlaceholder for mock API
- Create React App for bootstrap

---

⭐ **Star this repo** if you find it helpful!  
🐛 **Issues and PRs** are welcome!  

**Happy Coding! 🚀**
