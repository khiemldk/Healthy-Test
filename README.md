# Healthy - Health Management Dashboard
- **Github**: https://github.com/khiemldk/Healthy-Test

A modern health tracking web application built with Next.js 15, featuring achievement tracking, body records, exercise logs, and personalized recommendations.

## 📋 Problem Statement

Users need a comprehensive platform to:
- Track their daily food intake across different meal times
- Monitor body metrics and progress over time
- Record exercise activities
- Maintain a personal diary
- Receive personalized health, diet, and beauty recommendations

## 💡 Solution Overview

Healthy provides four main interfaces:

### 1. **Login Page** (`/login`)
- **Clean Authentication Interface**: Minimal, distraction-free login experience
- **No Header/Footer**: Standalone layout for focused user authentication
- **Responsive Design**: Split-screen layout on desktop, single-column on mobile
- **Brand Showcase**: Right panel with logo and brand information (desktop only)
- **Quick Access**: One-click login button for demo purposes

### 2. **Landing Page** (`/`)
- **Achievement Display**: Circular progress indicator showing daily goals
- **Progress Chart**: Visual representation of body metrics over time
- **Food Categories**: Filter and browse food entries by meal time (Morning, Lunch, Dinner, Snack)
- **Pagination**: Load more entries as needed

### 3. **Profile Page** (`/profile`)
- **My Records Dashboard**: Quick access to body, exercise, and diary sections
- **Body Record Chart**: Interactive chart with time period filters (Day/Week/Month/Year)
- **Exercise Log**: Detailed activity tracking with calorie calculations
- **Diary Entries**: Personal journal with date-based organization

### 4. **Recommend Page** (`/recommend`)
- **Category Filters**: Browse recommendations by type (Diet, Beauty, Health)
- **Dynamic Content**: Personalized articles and tips
- **Load More**: Pagination for extended browsing

## 🏗️ Architecture

### Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: 
  - React Query (Server state)
  - Zustand (Client state)
- **Charts**: Recharts
- **Internationalization**: Lingui
- **HTTP Client**: Axios

### Data Flow Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    UI Components                         │
│  (LandingPage, ProfilePage, RecommendPage)              │
└────────────────────┬────────────────────────────────────┘
                     │ Props (data, handlers)
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  Custom Hooks                            │
│  (useCategories, useChart, useDiary, useRecommend)      │
│  • Local state management                               │
│  • Event handlers                                        │
│  • Business logic                                        │
└────────────────────┬────────────────────────────────────┘
                     │ React Query hooks
                     ↓
┌─────────────────────────────────────────────────────────┐
│              React Query Layer                           │
│  (useGetOrderItem, useGetChart, useGetDiary, etc.)     │
│  • Caching                                              │
│  • Automatic refetching                                 │
│  • Loading & error states                              │
└────────────────────┬────────────────────────────────────┘
                     │ API requests
                     ↓
┌─────────────────────────────────────────────────────────┐
│                 API Layer                                │
│  (requests.ts, types.ts, mocks.ts)                     │
│  • HTTP requests                                        │
│  • Error handling                                       │
│  • Type definitions                                     │
│  • Mock data (development)                             │
└─────────────────────────────────────────────────────────┘
```

### Key Design Patterns

#### 1. **Separation of Concerns**
- **Data Layer** (`/src/apis/`): API requests, types, mocks
- **Business Logic** (`/src/modules/*/hooks/`): Custom hooks
- **UI Layer** (`/src/modules/*/components/`): Pure presentational components

#### 2. **Component Composition**
```typescript
Page Component
  ├── Custom Hook (data fetching + state)
  │   └── React Query Hook
  │       └── API Request
  └── Child Components (UI only)
      ├── Receives data as props
      └── Emits events to parent
```

#### 3. **Type Safety**
- Comprehensive TypeScript interfaces
- Type-safe API contracts
- Prop type checking

#### 4. **Conditional Layout Rendering**
- **LayoutProvider** intelligently detects the current route using Next.js `usePathname` hook
- **Login Page Exception**: Routes starting with `/login` bypass the standard layout (no header/footer)
- **Standard Pages**: All other routes render with full layout (Header, Footer, scroll-to-top button)

## 📁 Project Structure

```
src/
├── apis/                      # API layer
│   └── orders/
│       ├── queries.ts         # React Query hooks
│       ├── requests.ts        # API request functions
│       ├── types.ts           # TypeScript interfaces
│       ├── mocks.ts           # Mock data
│       └── keys.ts            # Query keys
│
├── modules/                   # Feature modules
│   ├── LoginPage/
│   │   └── LoginPage.tsx         # Standalone login page (no header/footer)
│   │
│   ├── LandingPage/
│   │   ├── components/        # UI components
│   │   │   ├── Achievement.tsx
│   │   │   ├── Chart.tsx
│   │   │   ├── Categories.tsx
│   │   │   └── OrderItem.tsx
│   │   ├── hooks/
│   │   │   └── useCategories.ts  # Business logic
│   │   └── LandingPage.tsx       # Main page component
│   │
│   ├── ProfilePage/
│   │   ├── components/
│   │   │   ├── Records.tsx
│   │   │   ├── Chart.tsx
│   │   │   ├── Exercise.tsx
│   │   │   └── Diary.tsx
│   │   ├── hooks/
│   │   │   ├── useChart.tsx
│   │   │   └── useDiary.tsx
│   │   └── ProfilePage.tsx
│   │
│   └── RecommendPage/
│       ├── components/
│       │   ├── Filter.tsx
│       │   ├── List.tsx
│       │   └── BoxRecommend.tsx
│       ├── hooks/
│       │   └── useRecommend.tsx
│       └── RecommendPage.tsx
│
├── components/                # Shared components
│   ├── common/               # Basic UI components
│   ├── form/                 # Form components
│   ├── layout/               # Layout components
│   └── ui/                   # UI components
│
├── hooks/                    # Shared hooks
├── libs/                     # Utilities and providers
├── stores/                   # Global state (Zustand)
├── types/                    # Shared TypeScript types
└── utils/                    # Helper functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Routes

- **`/login`** - Authentication page (no header/footer)
- **`/`** - Landing page with achievements and food tracking
- **`/profile`** - User profile with body records, exercise, and diary
- **`/recommend`** - Personalized health and beauty recommendations

### Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
```

## ✅ Verification Procedure

### 1. Installation Verification
```bash
pnpm install
pnpm dev
```
✓ Server starts on port 3000  
✓ No compilation errors  
