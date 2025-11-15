# Payloop In-Store BNPL Flow

## 🛍️ Scenario
Customer buys a blouse at ZARA and pays using Payloop BNPL at checkout.

## 📱 Complete Flow (7 Screens)

### P1: Zara Checkout Screen
**Location:** POS Terminal  
**Purpose:** Customer selects Payloop as payment method

**Features:**
- Order summary with product details (Blouse, ₼89.99)
- Payment method selection:
  - Card payment 💳
  - Cash payment 💵
  - **Payloop - Installments** 🔄 (Highlighted & Recommended)
- Total amount display
- "Show QR Code" button (enabled when Payloop selected)

**Flow:**
1. Customer picks Payloop option
2. System highlights it with "0% interest installment available"
3. Customer/Cashier clicks "Show QR Code"

---

### P2: QR Display Screen (POS)
**Location:** POS Terminal  
**Purpose:** Display QR code for customer to scan

**Features:**
- Large, animated QR code (simulated with grid pattern)
- Payloop branding 🔄
- Merchant name: ZARA
- Amount: ₼89.99
- Countdown timer (2 minutes)
- Step-by-step instructions:
  1. Open Payloop app
  2. Scan QR code
  3. Select installment plan

**Technical:**
- QR code has center logo for branding
- Auto-refresh if expired
- Animated pulse effect on QR

---

### P3: Payloop App - QR Scanner
**Location:** Customer's Mobile App  
**Purpose:** Scan the POS QR code

**Features:**
- Full-screen camera overlay
- Animated scanning frame with purple corners
- Horizontal scanning line animation
- Torch/Flash toggle button
- Close button to exit
- Instructions: "Scan the store QR code to continue"
- Test simulation button (for development)

**Responsive Design:**
- 360×800 mobile frame
- Auto-focus camera
- Vibration feedback on scan (in real app)

---

### P4: Payloop App - Installment Plan Selection
**Location:** Customer's Mobile App  
**Purpose:** Choose payment plan

**Features:**
- Merchant info card (ZARA with gradient background)
- Total amount display: ₼89.99
- 4 installment options in 2×2 grid:
  - **3 months** - ₼29.99/month (Interest-free) ✅
  - **6 months** - ₼14.99/month (Interest-free) ✅
  - **9 months** - ₼10.55/month (+₼5 service fee)
  - **12 months** - ₼8.33/month (+₼10 service fee)

**Payment Details Card:**
- Monthly payment amount (dynamic)
- Installment term
- First payment date (15 Jan 2025)
- Service fee (if applicable)
- Total payment amount

**Schedule Preview:**
- Auto-payment on 15th of each month
- Calendar icon indicator

**Action:**
- "Confirm and Pay" button
- Terms & conditions note

---

### P5: Payloop App - OTP Verification ⭐ NEW & RESPONSIVE
**Location:** Customer's Mobile App  
**Purpose:** Secure payment confirmation

**Features:**
- 🔒 Security icon with purple background
- Title: "Enter SMS code"
- Phone number display (masked)
- **6-digit OTP input fields** - FULLY RESPONSIVE:
  - Auto-focus on first input
  - Auto-advance to next field
  - Backspace navigation
  - Paste support (try copying "123456")
  - Responsive sizing: `clamp(1.25rem, 5vw, 1.75rem)`
  - Works perfectly on 360px width screens
  - Touch-friendly 48×56px tap targets
  
**Input Behavior:**
- Only accepts digits
- Visual feedback on focus (purple border)
- Smooth transitions
- Pattern validation

**Additional:**
- Resend code timer (60 seconds countdown)
- Security reminder: "Never share the code"
- "Verify" button (disabled until all 6 digits entered)

**Responsive Optimizations:**
- Flexible gap spacing (8px on mobile, 12px on larger)
- Font size adapts to viewport
- Maintains accessibility (AA contrast)
- Paste tooltip helper

---

### P6: Payloop App - Payment Success
**Location:** Customer's Mobile App  
**Purpose:** Confirmation and receipt

**Features:**
- ✨ Animated success icon (scale + rotate animation)
- "Payment Completed!" message
- Digital receipt card:
  - Receipt ID (auto-generated)
  - Merchant: ZARA
  - Amount: ₼89.99
  - Installment plan: 6 months
  - Monthly payment: ₼14.99/month
  - Transaction date & time
  - Download button

**Next Payment Info:**
- First payment: 15 January 2025
- Calendar reminder

**Actions:**
- "View Schedule" → Opens payment schedule
- "Return Home" → Goes to app home

**Confirmation:**
- Email receipt sent notification

---

### P7: Zara POS - Payment Confirmation
**Location:** POS Terminal  
**Purpose:** Notify cashier that payment is approved

**Features:**
- ✅ Green gradient header with success badge
- "Payment Approved" status
- Large success checkmark animation
- "Payment Successful!" message
- Transaction details:
  - Receipt number
  - Amount: ₼89.99 (green)
  - Payment method: Payloop 🔄
  - Date & time

**Order Summary:**
- Product: Blouse
- Size: M, Color: White
- Total: ₼89.99

**Thank You Message:**
- Colorful gradient card
- "Thank you!" 🎉
- Note about providing receipt to customer

**Actions:**
- "Print Receipt" → Print paper receipt
- "New Transaction" → Return to checkout

---

## 🎯 Complete User Journey

```
[Customer at ZARA checkout with blouse]
         ↓
    P1: Select Payloop
         ↓
    P2: QR Code Displayed (POS shows)
         ↓
    P3: Customer scans QR (Opens Payloop app)
         ↓
    P4: Selects 6-month plan (₼14.99/month)
         ↓
    P5: Enters OTP code (SMS verification) ⭐
         ↓
    P6: Payment Success! (Customer sees receipt)
         ↓
    P7: POS confirms payment (Cashier completes)
         ↓
   [Customer leaves with product]
```

## 🧪 Testing Navigation

Use the **purple buttons** (P1-P7) at the bottom of the screen:
- **P1** - Zara Checkout (Start)
- **P2** - QR Display
- **P3** - QR Scanner
- **P4** - Installment Plan
- **P5** - OTP Verification ⭐
- **P6** - Payment Success
- **P7** - POS Confirmation

## 🎨 Design Highlights

### Color Palette
- **Payloop Purple:** #6C63FF
- **Success Green:** Green shades (100-600)
- **ZARA Black:** #000000
- **White:** #FFFFFF

### Animations
- QR code pulse effect
- Success icon spring animation (rotate + scale)
- Scanning line movement
- Tab selection slide
- Button press scale (0.98)

### Responsive Features
- 360×800 mobile frame
- 8pt grid system
- AA accessible contrast
- Touch-friendly tap targets (min 44×44px)
- OTP inputs with responsive sizing ⭐

## 💡 Key Features

### Security
- OTP verification required
- Time-limited QR codes (2 min)
- Secure payment flow
- Receipt tracking

### User Experience
- Clear step indicators
- Real-time feedback
- Auto-advance inputs
- Paste support for OTP
- Loading states
- Success animations

### Business Value
- 0% interest options
- Service fees transparent
- Multiple installment terms
- Automatic monthly payments
- Digital receipts

## 📱 Platform Support
- **iOS:** Optimized
- **Android:** Optimized
- **Frame:** 360×800px
- **Language:** Azerbaijani

## 🔧 OTP Input Implementation ⭐

The OTP verification screen features a fully responsive 6-digit input:

```tsx
- Auto-focus first field
- Auto-advance on digit entry
- Backspace navigation
- Paste support (clipboard)
- Responsive font sizing
- Touch-optimized (48×56px)
- Visual feedback
- Accessibility compliant
```

**Try it:**
1. Navigate to P5 (OTP screen)
2. Type digits - auto-advances
3. Press backspace - goes back
4. Copy "123456" and paste in first field - fills all
