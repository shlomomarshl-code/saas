# Calisthenics SaaS Application

An interactive calisthenics training program with PayPal payment integration and multi-language support (Hebrew & English).

## Features

✅ User Authentication (Register/Login)
✅ PayPal Payment Integration
✅ Monthly Calisthenics Training Program
✅ Workout Tracking & Progress Monitoring
✅ Hebrew & English Language Support
✅ Subscription Management

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Payment**: PayPal API
- **Frontend**: React (to be added)
- **Authentication**: JWT

## Setup Instructions

### Backend Setup

```bash
npm install
cp .env.example .env
# Update .env with your PayPal credentials
npm run dev
```

### Environment Variables

Create a `.env` file with:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PAYPAL_CLIENT_ID` - PayPal Client ID
- `PAYPAL_SECRET` - PayPal Secret
- `RETURN_URL` - URL after successful payment
- `CANCEL_URL` - URL if payment is canceled

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Payments
- `POST /api/payments/create-order` - Create PayPal order
- `POST /api/payments/capture-order` - Capture payment

### Program
- `GET /api/program/current` - Get current training program
- `POST /api/program/log-workout` - Log completed workout

### Users
- `GET /api/users/profile` - Get user profile
- `POST /api/users/update-language` - Update language preference

## Program Structure

The training program consists of:
- **Week 1-2**: Foundation building
- Progressive increase in reps and difficulty
- Rest days included
- Exercises: Push-ups, Squats, Pull-ups, Planks, Lunges, Dips, etc.

## Next Steps

1. Add React Frontend
2. Add Email Notifications
3. Add Progress Analytics Dashboard
4. Mobile Responsive Design

## License

MIT
