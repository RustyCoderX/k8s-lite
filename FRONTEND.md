# Mini Kubernetes Dashboard - Frontend

A modern, industry-ready Next.js frontend for managing Docker containers and Kubernetes jobs.

## 🚀 Features

- **Modern UI**: Clean, professional interface built with Tailwind CSS
- **Real-time Updates**: Auto-refreshing job status every 5 seconds
- **Type-Safe**: Full TypeScript support with proper typing
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Error Handling**: Comprehensive error management with user-friendly messages
- **Loading States**: Visual feedback for all async operations
- **Toast Notifications**: Non-intrusive success/error notifications
- **Job Statistics**: Dashboard stats showing job counts by status

## 📁 Project Structure

```
app/
├── components/           # Reusable React components
│   ├── JobForm.tsx      # Job submission form
│   ├── JobCard.tsx      # Individual job display
│   ├── JobList.tsx      # Jobs list container
│   ├── Toast.tsx        # Toast notifications
│   ├── ui.tsx           # UI utilities (Header, Stats)
│   └── index.ts         # Component exports
├── api/
│   └── jobs/
│       └── route.ts     # API endpoint handlers
├── globals.css          # Global styles and animations
├── layout.tsx           # Root layout with metadata
└── page.tsx             # Main dashboard page

lib/
├── types.ts             # TypeScript interfaces
├── api.ts               # API client with error handling
├── constants.ts         # Application constants
├── utils.ts             # Utility functions
├── hooks.ts             # Custom React hooks
├── db.ts                # Database utilities
├── docker.ts            # Docker integration
└── scheduler.ts         # Job scheduling

public/                  # Static assets
```

## 🛠️ Technology Stack

- **Framework**: Next.js 16.2.1 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Runtime**: React 19.2.4
- **Container Runtime**: Docker (via dockerode)
- **Database**: PostgreSQL (via pg)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start

# Run linting
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🎨 Component Architecture

### JobForm
- Handles job submission with validation
- Shows loading state during submission
- Error handling with user feedback
- Props: `onSubmit`, `isLoading`

### JobCard
- Displays individual job information
- Status badge with visual indicators
- Created/Updated timestamps
- Container ID and error display
- Props: `job`

### JobList
- Grid layout of job cards
- Loading skeleton state
- Empty state message
- Error state with retry button
- Auto-refresh capability
- Props: `jobs`, `isLoading`, `error`, `onRefresh`

### Toast
- Non-intrusive notifications
- Auto-dismiss after 4 seconds
- Success/error/info variants
- Props: `message`, `type`, `onClose`

## 🔌 API Integration

The frontend uses a centralized API client (`lib/api.ts`) with:
- Automatic content-type headers
- Consistent error handling
- TypeScript response types
- Methods: `get()`, `post()`, `put()`, `delete()`

## 🎯 Hooks & Utilities

### Custom Hooks
- `useAsync()`: Handle async operations with loading/error states
- `useDebounce()`: Debounce value changes

### Type System
All API responses are typed with:
- `Job`: Job object interface
- `JobsResponse`: GET /api/jobs response
- `JobSubmitResponse`: POST /api/jobs response
- `ApiResponse<T>`: Generic API response wrapper

## 🚀 Advanced Features

### Auto-Refresh
Jobs list automatically refreshes every 5 seconds to show latest status

### Smart Error Handling
- Network error detection
- API error parsing
- User-friendly error messages
- Retry capabilities

### Performance
- Optimized re-renders with React hooks
- Debounced updates
- Lazy loading ready
- Image optimization with Next.js

### Accessibility
- Proper semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus management

## 🎨 Styling & Theme

The application uses:
- **Color Palette**: Blue (#2563eb) as primary
- **Spacing**: Tailwind's 4px grid system
- **Animations**: Smooth transitions and fade-ins
- **Typography**: Geist font family from Vercel

Custom animations:
- `animate-in`: Fade in effect
- `slide-in-from-bottom-4`: Slide up from bottom

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔐 Security

- HTTPS-ready configuration
- Content-Type headers set automatically
- No sensitive data in localStorage
- CSRF-ready (add tokens as needed)

## 📊 Monitoring & Debugging

Enable debug output in browser console:
```javascript
// Check job list
fetch('/api/jobs').then(r => r.json()).then(console.log)

// Submit test job
fetch('/api/jobs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify([{ image: 'nginx:latest' }])
}).then(r => r.json()).then(console.log)
```

## 🤝 Contributing

When adding features:
1. Keep components focused and reusable
2. Add TypeScript types
3. Handle loading and error states
4. Test on mobile devices
5. Follow Tailwind CSS conventions

## 📝 License

MIT
