# BNPL Mobile App - Flow Guide

## 📱 Overview
Complete Buy Now Pay Later (BNPL) mobile application for iOS & Android (360×800px) with Azerbaijani language interface.

## 🎯 Screen Flow

### 01. Onboarding & Authentication
- **OnboardingScreen**: Welcome screen with app features
- **PhoneLoginScreen**: Phone number input
- **OTPScreen**: SMS verification code
- **PermissionsScreen**: Camera & notification permissions

### 02. Scoring & Approval
- **ScoringConsentScreen**: Credit check consent with checkbox
- **ScoringProgressScreen**: Loading with progress bar and steps

### 03. Offer Selection
- **OffersListScreen**: Bank offers with limits, APR, terms (filters available)
- **OfferDetailScreen**: Cost breakdown, payment schedule, fees

### 04. Limit Approval
- **LimitApprovalScreen**: Success screen with e-contract checkbox and OTP confirmation

### 05. Checkout & Payment
- **CheckoutScreen**: Entry point with "Scan QR" and recent stores
- **QRScannerScreen**: Camera overlay with manual code fallback
- **InstallmentSelectionScreen**: 3/6/9/12 month options with dynamic amounts

### 06. Success & Management
- **PaymentSuccessScreen**: Receipt with "View schedule" and "Home" actions
- **HomeScreen**: Dashboard with due amount, available limit, quick scan
- **HistoryScreen**: Past and upcoming payments with filters and autopay toggle
- **PaymentDetailScreen**: Remaining amount, schedule, "Pay now" button

### 07. Settings & States
- **NotificationsSettingsScreen**: Push/email settings, reminder cadence
- **EmptyStatesScreen**: Error states (insufficient limit, expired QR, offline, etc.)

## 🎨 Design System Components

### Button
- Variants: primary, secondary, outline, ghost
- Sizes: sm, md, lg
- States: default, pressed, disabled, loading

### Input
- Standard text input with label
- Icon support
- Error state
- Password toggle

### Card
- Variants: default, outlined, elevated
- Clickable/tappable with scale animation

### AppBar
- Back button
- Title
- Action button slot

### BottomSheet
- Modal overlay
- Drag handle
- Title with close button

### Tabs
- Animated tab switcher
- Active state indicator

## 🚀 Interactive Hotspots (Navigation Flow)

**Main Flow:**
1. Onboarding → Phone Login → OTP → Permissions
2. Scoring Consent → Scoring Progress → Offers List
3. Offer Detail → Limit Approval → Home
4. Home → Checkout → QR Scanner → Installment Selection
5. Payment Success → (View Schedule OR Home)
6. Home → History → Payment Detail

**Quick Navigation Bar:**
- Numbers 01-14 at bottom of screen for rapid testing
- Click any number to jump to that screen

## 🎯 Key Features

### Accessibility
- AA contrast ratios
- Clear tap targets (min 44px)
- Readable text sizes
- Focus states

### Layout System
- 8pt grid system
- 360×800 mobile frame
- Responsive cards and spacing
- Consistent padding/margins

### States & Feedback
- Loading skeletons
- Success animations
- Error messages
- Empty states

### Azerbaijani Language
All text in Azerbaijani including:
- Button labels
- Form fields
- Error messages
- Success screens

## 📦 Mock Data

### Banks
- Kapital Bank (₼5,000 limit, 0% APR)
- Bank Respublika (₼4,000 limit, 18% APR)
- Expressbank (₼3,500 limit, 0% APR)
- Yelo Bank (₼3,000 limit, 15% APR)

### Payment Terms
- 3, 6, 9, 12 months available
- Interest-free options marked
- Service fees shown separately

### Merchants
- Bravo Market 🛒
- Kontakt Home 🏠
- Koton 👔
- Teknosmart 💻

## 🧪 Testing

Use the bottom navigation bar to jump between screens:
- 01: Onboarding
- 02: Phone Login
- 04: Offers List
- 05: Offer Detail
- 06: Limit Approval
- 07: Checkout
- 10: Home Dashboard
- 11: History
- 12: Payment Detail
- 13: Notifications
- 14: Empty States

## 🎨 Color Palette

- Primary: #6C63FF (Purple)
- Success: Green shades
- Warning: Orange shades
- Error: Red shades
- Neutral: Gray scale

## 📱 Component States

All interactive components include:
- ✅ Default state
- 🟦 Pressed/Active state
- 🚫 Disabled state
- ⏳ Loading state (where applicable)
