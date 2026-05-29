# Calisthenics SaaS Application

An interactive calisthenics training program with PayPal payment integration and multi-language support (Hebrew & English).

## ✨ Features

✅ User Authentication (Register/Login)
✅ PayPal Payment Integration - **65 ILS/month**
✅ Monthly Calisthenics Training Program
✅ Complete Nutrition Plan
✅ Workout Tracking & Progress Monitoring
✅ Hebrew & English Language Support
✅ Subscription Management
✅ **NO REFUNDS - Non-refundable subscription**
✅ Phone Payment Option (0505163049)

## 💰 Pricing & Terms

- **Monthly Price**: 65 ILS
- **Currency**: Israeli Shekel (ILS)
- **Billing Cycle**: Every 30 days (Automatic Renewal)
- **Refund Policy**: ❌ NO REFUNDS - All sales are final
- **Cancellation**: Can cancel anytime before next billing date
- **Terms**: Non-refundable subscription agreement required

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Payment**: PayPal API
- **Frontend**: React with React Router
- **Authentication**: JWT
- **Localization**: i18next (Hebrew & English)

## Setup Instructions

### Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Update .env with your PayPal credentials and settings
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm start
```

### Environment Variables

Create a `.env` file with:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PAYPAL_CLIENT_ID` - PayPal Client ID
- `PAYPAL_SECRET` - PayPal Secret
- `RETURN_URL` - URL after successful payment
- `CANCEL_URL` - URL if payment is canceled
- `PHONE_NUMBER` - Customer service phone (0505163049)
- `MONTHLY_PRICE` - 65 ILS

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Payments
- `POST /api/payments/create-order` - Create PayPal order (65 ILS)
- `POST /api/payments/capture-order` - Capture payment
- `GET /api/payments/phone` - Get phone number
- `GET /api/payments/pricing` - Get pricing info
- `POST /api/payments/request-refund` - Request refund (DENIED)

### Program
- `GET /api/program/current` - Get current training program
- `POST /api/program/log-workout` - Log completed workout

### Nutrition
- `GET /api/nutrition/plan` - Get nutrition plan for day
- `POST /api/nutrition/log-meal` - Log meal intake
- `GET /api/nutrition/nutrition-log` - Get nutrition history

### Users
- `GET /api/users/profile` - Get user profile
- `POST /api/users/update-language` - Update language preference

## Payment Flow

1. User clicks "Pay with PayPal" (65 ILS)
2. **Must agree to**: No Refund Policy
3. Redirects to PayPal Checkout
4. Payment is processed
5. Subscription activated for 30 days
6. Auto-renewal set for next 30 days
7. **NO REFUNDS** - All sales are final

## Refund Policy

**IMPORTANT**: This subscription is **NON-REFUNDABLE**

- ❌ No refunds after payment is completed
- ❌ No partial refunds
- ❌ No refund requests accepted
- ✅ Can cancel before next billing date
- ✅ No charges if cancelled before renewal

## Program Structure

The training program consists of:
- **Week 1-2**: Foundation building with calisthenics
- **Progressive increase**: Reps increase each week
- **Rest days**: Built-in recovery days
- **Nutrition**: Daily meal plans with macros
- **Water tracking**: Daily water intake monitoring

## Exercises Included

Push-ups, Squats, Pull-ups, Planks, Lunges, Dips, Shoulder Taps, Arm Circles, Sprints

## Nutrition Plan

- **5 Meals per day**: Breakfast, Snack, Lunch, Pre-Workout, Dinner
- **Macro tracking**: Calories, Protein, Carbs, Fat
- **2 Day plans**: Rotating nutrition examples
- **3L Water daily**: Recommended intake

## Languages

- 🇮🇱 **Hebrew** - Full support
- 🇬🇧 **English** - Full support
- RTL/LTR support for both languages

## Next Steps

1. ✅ Deploy Backend (Heroku, Render, etc.)
2. ✅ Deploy Frontend (Vercel, Netlify, etc.)
3. ✅ Setup MongoDB Atlas (Cloud)
4. ✅ Add PayPal Production Keys
5. ✅ Google Play Store Upload
6. ✅ App Store Upload (if iOS)

## Google Play Store Ready

This app is ready to be converted to React Native and uploaded to Google Play Store:
- All backend APIs ready
- Multi-language support
- Payment integration
- Non-refundable policy implemented

## License

MIT

## Contact

📞 Phone: 0505163049
💬 WhatsApp: Available
📧 Email: (Add your email)
