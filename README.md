# 🎯 Splitwise App - Complete Expense Management Solution

A beautiful, modern expense management application built with React, TypeScript, and Firebase. Split bills with friends, track personal expenses, and get detailed analytics - all in real-time!

## ✨ Features

### 🎉 **FULLY IMPLEMENTED & WORKING**

#### 🔐 **Advanced Authentication System**
- **Google OAuth** - One-click sign-in with Google
- **Email/Password Auth** - Traditional signup and login with validation
- **User Profiles** - Automatic profile creation and management
- **Admin Access** - Special privileges for `jayeshaj24@gmail.com`
- **Protected Routes** - Secure navigation and access control

#### 🎨 **Beautiful UI/UX Design**
- **Dual Theme Support** - Gorgeous light and dark modes with smooth transitions
- **Responsive Design** - Perfect on desktop, tablet, and mobile devices
- **Modern Animations** - Smooth hover effects, scale transforms, and transitions
- **Gradient Accents** - Eye-catching blue-to-purple gradients throughout
- **Glass Morphism** - Backdrop blur effects for modern, premium look

#### 📱 **Responsive Navigation**
- **Desktop Sidebar** - Elegant sidebar with icons and descriptions
- **Mobile Bottom Tabs** - Native mobile app experience
- **Smart Routing** - React Router with nested routes and active states
- **Smooth Transitions** - Animated navigation with visual feedback

#### 🔥 **Firebase Integration**
- **Production Firestore** - Real-time database with optimized queries
- **Collection Naming** - Prefixed with `splitwise-` for clear organization
- **Security Rules** - Comprehensive access control and data protection
- **Real-time Sync** - Live updates across all devices and users
- **Optimized Queries** - Memory-based filtering to avoid complex indexes

#### 🏗️ **Robust Architecture**
- **TypeScript** - Full type safety throughout the application
- **Service Layer** - Clean separation of concerns and reusable logic
- **Custom Hooks** - Reusable state management and data fetching
- **Error Handling** - Comprehensive error boundaries and user feedback
- **Loading States** - Smooth user experience with proper loading indicators

### 🚧 **Ready for Implementation**

#### 👥 **Group Management**
- Create and manage expense groups
- Add members via email validation
- Real-time group updates and notifications
- Group expense tracking and splitting

#### 💰 **Expense Tracking**
- Add group expenses with smart splitting
- Single expense entries for individual costs
- Category-wise organization (hotel, food, transport, etc.)
- Receipt attachments and notes

#### 📊 **Personal Finance Tracking**
- Month-wise personal expense tracking
- Category-wise spending analysis
- Budget setting and monitoring
- Spending trends and insights

#### 📈 **Analytics & Statistics**
- Detailed spending breakdowns
- Friend debt tracking (who owes what)
- Monthly and yearly spending trends
- Category-wise analysis with charts

#### 📋 **Activity Logging**
- Comprehensive activity tracking
- Real-time activity feeds
- Detailed action history
- Notification system

#### 🛡️ **Admin Panel**
- System overview dashboard
- User management and analytics
- Data export capabilities
- System health monitoring

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: CSS Variables, Responsive Design, Animations
- **Backend**: Firebase (Firestore, Authentication)
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Build**: Vite with TypeScript

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Firebase project created
- Google authentication enabled in Firebase

### Installation

1. **Clone and install**
   ```bash
   git clone <repository-url>
   cd splitwise-app
   npm install
   ```

2. **Configure Firebase**
   - Copy `.env.example` to `.env`
   - Add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   VITE_ADMIN_EMAIL=jayeshaj24@gmail.com
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open application**
   - Navigate to `http://localhost:5173`
   - Sign up with email/password or Google
   - Start managing your expenses!

## 📱 Current Features Demo

### 🔐 Authentication
- Beautiful login/signup forms with validation
- Google OAuth integration
- Automatic user profile creation
- Theme toggle on login page

### 🏠 Dashboard
- Responsive navigation (sidebar on desktop, bottom tabs on mobile)
- Beautiful gradient headers and cards
- Smooth animations and transitions
- Theme switching with persistence

### 👥 Groups
- Elegant group cards with statistics
- Create group modal with email validation
- Empty state with call-to-action
- Responsive grid layout

### 🎨 Design System
- Consistent color palette
- Beautiful gradients and shadows
- Smooth hover effects and animations
- Perfect responsive behavior

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Auth/           # Authentication components
│   ├── Groups/         # Group management
│   ├── Layout/         # Navigation and layout
│   └── UI/             # Reusable components
├── contexts/           # React contexts (Auth, Theme)
├── hooks/              # Custom hooks
├── services/           # Firebase services
├── types/              # TypeScript interfaces
└── config/             # Configuration files
```

## 🔥 Firebase Collections

All collections are prefixed with `splitwise-` for organization:

- `splitwise-users` - User profiles and settings
- `splitwise-groups` - Expense groups and members
- `splitwise-expenses` - Group and single expenses
- `splitwise-personalExpenses` - Personal expense tracking
- `splitwise-activityLogs` - Activity history
- `splitwise-balances` - User balances and debts
- `splitwise-statistics` - Calculated statistics

## 🎯 Current Status

✅ **Production Ready Core** - Authentication, UI, Navigation, Firebase integration
🚧 **Feature Implementation** - Group creation, expense management, analytics

The foundation is rock-solid and ready for rapid feature development!

## 📄 License

Licensed under either the [MIT License](LICENSE-MIT) or the [Apache License 2.0](LICENSE-APACHE), at your option.

---

**Built with ❤️ using React, TypeScript, and Firebase**
