# Authentication & Protected Routes

## Overview
This application implements a simple authentication system with protected routes for both User Dashboard and Admin Panel.

## How It Works

### Protected Routes
- **User Dashboard** (`/dashboard`): Requires authentication
- **Admin Panel** (`/admin`): Requires authentication + admin privileges

### Authentication Flow

#### For Regular Users:
1. Go to `/auth` (Sign In page)
2. Enter email and password
3. Click "Sign In" (without checking "Sign in as Admin")
4. User is redirected to `/dashboard`

#### For Admin Users:
1. Go to `/auth` (Sign In page)
2. Enter email and password
3. **Check the "Sign in as Admin" checkbox**
4. Click "Sign In"
5. User is redirected to `/admin`

#### For New Users (Registration):
1. Go to `/auth` and switch to "Register" tab
2. Fill in the registration form
3. Click "Create Account"
4. User is automatically logged in and redirected to `/dashboard`

### Access Control

#### Unauthorized Access:
- If a user tries to access `/dashboard` without being logged in → Redirected to `/auth`
- If a user tries to access `/admin` without admin privileges → Redirected to `/auth`

#### Logout:
- Click the "Logout" button in Dashboard or Admin sidebar
- User is logged out and redirected to `/auth`
- All authentication data is cleared

## Technical Implementation

### Storage
Authentication state is stored in `localStorage`:
- `isAuthenticated`: "true" or "false"
- `isAdmin`: "true" or "false"

### Components
- **ProtectedRoute**: Wrapper component that checks authentication
- **Auth Page**: Handles login and registration
- **Dashboard**: Protected user dashboard
- **Admin**: Protected admin panel

### Files Modified
1. `src/components/ProtectedRoute.tsx` - New protected route component
2. `src/App.tsx` - Added protected route wrappers
3. `src/pages/Auth.tsx` - Added authentication logic with admin checkbox
4. `src/pages/Dashboard.tsx` - Added logout functionality
5. `src/pages/Admin.tsx` - Added logout functionality

## Testing

### Test User Dashboard Access:
1. Go to `http://localhost:5173/auth`
2. Sign in without checking admin checkbox
3. Should redirect to `/dashboard`

### Test Admin Panel Access:
1. Go to `http://localhost:5173/auth`
2. Sign in WITH admin checkbox checked
3. Should redirect to `/admin`

### Test Protected Routes:
1. Clear localStorage or use incognito mode
2. Try to access `http://localhost:5173/dashboard` directly
3. Should redirect to `/auth`
4. Try to access `http://localhost:5173/admin` directly
5. Should redirect to `/auth`

## Future Enhancements
- Replace localStorage with secure token-based authentication (JWT)
- Add backend API integration
- Implement refresh tokens
- Add role-based access control (RBAC)
- Add session timeout
- Add "Remember Me" functionality
