import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  he: {
    translation: {
      welcome: 'ברוכים הבאים לתוכנית הקלישטניקס',
      register: 'הרשמה',
      login: 'התחברות',
      email: 'אימייל',
      password: 'סיסמה',
      name: 'שם',
      language: 'שפה',
      hebrew: 'עברית',
      english: 'אנגלית',
      submit: 'שלח',
      logout: 'התנתק',
      myProgram: 'התוכנית שלי',
      payment: 'תשלום',
      price: 'מחיר: 99 שקל',
      subscribe: 'הירשם לחודש',
      payWithPayPal: 'שלם דרך PayPal',
      week: 'שבוע',
      day: 'יום',
      exercises: 'תרגילים',
      logWorkout: 'רשום בדיקה',
      progress: 'התקדמות',
      completedWorkouts: 'בדיקות שהושלמו',
      restDay: 'יום חופשי',
      subscription: 'מנוי',
      active: 'פעיל',
      inactive: 'לא פעיל',
      expired: 'פג תוקף',
      userProfile: 'פרופיל משתמש',
      subscriptionStatus: 'מצב המנוי',
      startDate: 'תאריך התחלה',
      endDate: 'תאריך סיום',
      back: 'חזור',
      nutritionPlan: 'תוכנית תזונה',
      selectDay: 'בחר יום',
      meals: 'ארוחות',
      dailyTargets: 'יעדים יומיים',
      waterIntake: 'כמות מים',
      recommendedWater: 'מים מומלצים',
      currentWaterIntake: 'כמות מים נוכחית',
      notes: 'הערות',
      notesPlaceholder: 'כתוב הערות על התזונה שלך היום...',
      saveNutritionLog: 'שמור יומן תזונה',
      nutritionSaved: 'יומן התזונה נשמר בהצלחה!',
      phone: 'טלפון',
      contactUs: 'צור קשר',
      paymentInfo: 'תשלום ניתן גם בטלפון'
    }
  },
  en: {
    translation: {
      welcome: 'Welcome to Calisthenics Program',
      register: 'Register',
      login: 'Login',
      email: 'Email',
      password: 'Password',
      name: 'Name',
      language: 'Language',
      hebrew: 'Hebrew',
      english: 'English',
      submit: 'Submit',
      logout: 'Logout',
      myProgram: 'My Program',
      payment: 'Payment',
      price: 'Price: $30',
      subscribe: 'Subscribe for a Month',
      payWithPayPal: 'Pay with PayPal',
      week: 'Week',
      day: 'Day',
      exercises: 'Exercises',
      logWorkout: 'Log Workout',
      progress: 'Progress',
      completedWorkouts: 'Completed Workouts',
      restDay: 'Rest Day',
      subscription: 'Subscription',
      active: 'Active',
      inactive: 'Inactive',
      expired: 'Expired',
      userProfile: 'User Profile',
      subscriptionStatus: 'Subscription Status',
      startDate: 'Start Date',
      endDate: 'End Date',
      back: 'Back',
      nutritionPlan: 'Nutrition Plan',
      selectDay: 'Select Day',
      meals: 'Meals',
      dailyTargets: 'Daily Targets',
      waterIntake: 'Water Intake',
      recommendedWater: 'Recommended Water',
      currentWaterIntake: 'Current Water Intake',
      notes: 'Notes',
      notesPlaceholder: 'Write notes about your nutrition today...',
      saveNutritionLog: 'Save Nutrition Log',
      nutritionSaved: 'Nutrition log saved successfully!',
      phone: 'Phone',
      contactUs: 'Contact Us',
      paymentInfo: 'Payment also available by phone'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'he',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
