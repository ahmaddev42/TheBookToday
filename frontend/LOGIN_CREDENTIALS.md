# 🔐 Login Credentials & Testing Guide

## Sample User Accounts

### Regular User Account
```
Email: user@example.com
Password: user123
Access: User Dashboard only
```

### Admin Account
```
Email: admin@example.com
Password: admin123
Access: Admin Panel only
```

### Another User Account
```
Email: sarah@example.com
Password: sarah123
Access: User Dashboard only
```

---

## How to Test

### Test 1: User Login ✅
1. Go to `http://localhost:5173/auth`
2. Enter:
   - Email: `user@example.com`
   - Password: `user123`
3. Click "Sign In"
4. ✅ Should redirect to `/dashboard`
5. ✅ Should see "Welcome back, John Doe!"

### Test 2: Admin Login ✅
1. Go to `http://localhost:5173/auth`
2. Enter:
   - Email: `admin@example.com`
   - Password: `admin123`
3. Click "Sign In"
4. ✅ Should redirect to `/admin`
5. ✅ Should see "Admin User" in header

### Test 3: Invalid Login ❌
1. Go to `http://localhost:5173/auth`
2. Enter:
   - Email: `wrong@example.com`
   - Password: `wrongpass`
3. Click "Sign In"
4. ❌ Should show error: "Invalid email or password"
5. ❌ Should NOT redirect anywhere

### Test 4: Protected Routes ✅
1. Open incognito/private window
2. Try to access `http://localhost:5173/dashboard`
3. ✅ Should redirect to `/auth`
4. Try to access `http://localhost:5173/admin`
5. ✅ Should redirect to `/auth`

### Test 5: User Cannot Access Admin ❌
1. Login as regular user (user@example.com)
2. Manually go to `http://localhost:5173/admin`
3. ❌ Should redirect to `/auth`
4. ✅ Only admin accounts can access admin panel

### Test 6: Registration ✅
1. Go to `/auth` and click "Register" tab
2. Fill in:
   - Name: Your Name
   - Email: newemail@example.com
   - Phone: +1 234 567 8900
   - Password: password123
   - Confirm Password: password123
3. Click "Create Account"
4. ✅ Should redirect to `/dashboard`
5. ✅ New account created as regular user

### Test 7: Logout ✅
1. Login to dashboard or admin
2. Click "Logout" button in sidebar
3. ✅ Should redirect to `/auth`
4. ✅ Try accessing dashboard/admin again
5. ✅ Should redirect to `/auth` (logged out)

---

## Features Implemented

✅ **Email/Password Validation** - Only valid credentials work
✅ **Role-Based Access** - Users and Admins have different access
✅ **Protected Routes** - Cannot access without login
✅ **User Registration** - New users can register
✅ **Logout Functionality** - Clear session and redirect
✅ **Error Messages** - Clear feedback for invalid login
✅ **Success Messages** - Toast notifications for actions
✅ **Persistent Login** - Uses localStorage (stays logged in on refresh)

---

## Security Notes

⚠️ **This is a demo implementation**
- Passwords are stored in plain text (for demo only)
- In production, use:
  - Backend API for authentication
  - Encrypted passwords (bcrypt/argon2)
  - JWT tokens instead of localStorage
  - HTTPS only
  - Session timeout
  - CSRF protection

---

## Quick Start

```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173/auth` and use the credentials above!
