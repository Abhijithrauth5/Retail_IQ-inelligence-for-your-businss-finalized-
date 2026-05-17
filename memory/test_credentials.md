# RetailIQ Test Credentials

## Admin Accounts

### Default Admin (with demo data)
- **Email**: admin@retailiq.com
- **Password**: admin123
- **Role**: Admin
- **Referral Code**: 42CA278F
- **Note**: This account has pre-populated demo data (products, orders, revenue)

### Demo Merchant Admin (Full KYC)
- **Email**: demo.merchant@retailiq.com
- **Password**: demo123
- **Role**: Admin
- **Phone**: +91 98765 43210
- **Name**: Rajesh Kumar
- **Shop**: Kumar Electronics & Appliances
- **Category**: Electronics & Appliances
- **Address**: Shop No. 45, MG Road, Lajpat Nagar, New Delhi, Delhi - 110024
- **GSTIN**: 07AABCU9603R1ZM
- **PAN**: AABCU9603R
- **Bank**: HDFC Bank
- **Account (Last 4)**: 6789
- **IFSC**: HDFC0001234
- **Subscription**: Pro (₹999/month)
- **Note**: This account has demo data

### Fresh Merchant (NEW USER EXPERIENCE)
- **Email**: fresh.merchant@retailiq.com
- **Password**: fresh123
- **Role**: Admin
- **Note**: This account starts with ZERO data - perfect for testing new user onboarding experience
- **Shows**: Welcome checklist, guided tour, empty state UI

## Test Customer
- Create via signup page or Google OAuth
- Any email/password combination works for signup
- Use referral link: /auth?ref=42CA278F to get ₹50 credit

## Demo OTP for Merchant Onboarding
- **OTP Code**: 123456 (works in demo mode)

## External Service Credentials

### Twilio (SMS OTP) - CONFIGURED
- TWILIO_ACCOUNT_SID: ACc17e9721aa2859e06307a5c728f334b7
- TWILIO_AUTH_TOKEN: 60346f232551552348ae5cfee520173c
- TWILIO_PHONE_NUMBER: +19785408455
- TWILIO_VERIFY_SERVICE: VAef3f059869d311ef9b5c86c344d70bd0
- **Note**: Falls back to demo OTP (123456) when trial limitations hit

### Stripe (Payments)
- STRIPE_API_KEY: sk_test_emergent (test key)

### SendGrid (Email)
- SENDGRID_API_KEY: YOUR_SENDGRID_API_KEY (placeholder)

### Google Maps
- GOOGLE_MAPS_API_KEY: YOUR_GOOGLE_MAPS_API_KEY (placeholder)
- **Note**: Using free Leaflet + OpenStreetMap instead
