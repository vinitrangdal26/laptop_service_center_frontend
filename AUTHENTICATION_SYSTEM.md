# Laptop Service Website - Authentication System

This document describes the comprehensive authentication system implemented for the Laptop Service website.

## Features Implemented

### 1. Login/Registration System
- **Login Page**: Complete login form with email and password validation
- **Registration Page**: User registration with name, email, password, and confirmation
- **Google Sign-In**: UI ready for Google authentication integration
- **Password Recovery**: Forgot password functionality (UI ready)

### 2. Authentication Context
- **Global State Management**: React Context for authentication state
- **Persistent Sessions**: LocalStorage for maintaining login state
- **Token Management**: Mock JWT token system
- **User Profile**: User information management

### 3. Navigation Integration
- **Dynamic User Button**: Shows login button when not authenticated
- **Logout Button**: Shows logout button with custom icon when authenticated
- **User Welcome Message**: Displays user name when logged in
- **Dashboard Link**: Quick access to user dashboard

### 4. Auto-Popup System
- **30-Second Timer**: Automatically shows login popup after 30 seconds for non-authenticated users
- **Countdown Timer**: 10-second countdown before redirect
- **User Choice**: Option to login now or stay on page
- **Smart Detection**: Only shows on non-login pages

### 5. Protected Routes
- **Route Protection**: Authentication required for sensitive pages
- **Automatic Redirects**: Redirects to login with return path
- **Loading States**: Proper loading indicators during auth checks

### 6. Checkout/Purchase Protection
- **Authentication Required**: Users must be logged in to purchase or book services
- **Seamless Redirect**: After login, users return to checkout page
- **User Context**: Checkout page shows user information

### 7. Mock API System
- **Complete API Layer**: Mock endpoints for all authentication operations
- **Realistic Delays**: Simulated API response times
- **Error Handling**: Proper error responses and validation
- **Service Integration**: Ready for service booking and product purchase APIs

## File Structure

```
src/
├── contexts/
│   └── AuthContext.tsx          # Authentication context and state management
├── components/
│   ├── AuthPopup.tsx            # 30-second auto-popup component
│   ├── ProtectedRoute.tsx       # Route protection wrapper
│   └── Navigation.tsx           # Updated navigation with auth features
├── pages/
│   ├── Login.tsx                # Login/registration page
│   ├── Checkout.tsx             # Protected checkout page
│   └── Dashboard.tsx            # User dashboard
├── api/
│   └── auth.ts                  # Mock API endpoints
└── App.tsx                      # Updated with auth provider and routes
```

## Usage Examples

### 1. Basic Authentication Flow
```typescript
// Login
const { login } = useAuth();
await login('user@example.com', 'password');

// Check authentication status
const { isAuthenticated, user } = useAuth();
if (isAuthenticated) {
  console.log(`Welcome, ${user?.name}!`);
}

// Logout
const { logout } = useAuth();
logout();
```

### 2. Protected Routes
```typescript
// Wrap any component that requires authentication
<ProtectedRoute>
  <Checkout />
</ProtectedRoute>
```

### 3. Navigation Integration
```typescript
// The navigation automatically shows:
// - Login button when not authenticated
// - User welcome message and logout button when authenticated
// - Dashboard link for authenticated users
```

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify` - Token verification
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset

### Service Endpoints
- `POST /api/services/book` - Book a service
- `GET /api/services/user` - Get user's services

### Product Endpoints
- `POST /api/products/purchase` - Purchase a product
- `GET /api/products/orders` - Get user's orders

## Security Features

1. **Token-Based Authentication**: JWT-style token system
2. **Persistent Sessions**: Secure localStorage implementation
3. **Route Protection**: Automatic redirects for unauthorized access
4. **Input Validation**: Form validation on both client and server side
5. **Error Handling**: Comprehensive error handling and user feedback

## Customization

### Adding New Protected Routes
```typescript
// In App.tsx
<Route 
  path="/new-protected-page" 
  element={
    <ProtectedRoute>
      <NewProtectedPage />
    </ProtectedRoute>
  } 
/>
```

### Extending User Profile
```typescript
// In AuthContext.tsx, extend the User interface
interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;        // Add new fields
  address?: string;
  preferences?: any;
}
```

### Customizing Auto-Popup Timing
```typescript
// In AuthPopup.tsx, change the timeout
setTimeout(() => {
  setShowPopup(true);
  startCountdown();
}, 60000); // Change from 30000 (30s) to 60000 (60s)
```

## Testing the System

1. **Start the application**: `npm run dev`
2. **Test login flow**: Click the user button in navigation
3. **Test registration**: Use the register tab on login page
4. **Test auto-popup**: Wait 30 seconds without logging in
5. **Test protected routes**: Try accessing `/checkout` without login
6. **Test redirect**: Login from checkout page and verify return

## Future Enhancements

1. **Real Backend Integration**: Replace mock APIs with actual backend
2. **Social Login**: Implement Google, Facebook, Apple sign-in
3. **Two-Factor Authentication**: Add 2FA support
4. **Password Strength**: Implement password strength requirements
5. **Email Verification**: Add email verification for new accounts
6. **Session Management**: Add session timeout and refresh tokens
7. **Role-Based Access**: Implement different user roles and permissions

## Notes

- All authentication is currently mocked for demonstration purposes
- The system is designed to be easily integrated with a real backend
- The logout icon is provided as `logout.png` in the assets folder
- The system maintains user state across browser refreshes
- All forms include proper validation and error handling
