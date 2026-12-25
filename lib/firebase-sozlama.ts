// Firebase loyihasi manzili. Bu qiymatlar maxfiy emas: himoyani firestore.rules qoidalari ta'minlaydi.
export const FB = {
  apiKey: process.env.NEXT_PUBLIC_FB_KEY ?? 'AIzaSyCKrVuYPmSH6oA66R1BCgF525XrI5t7JHI',
  authDomain: process.env.NEXT_PUBLIC_FB_DOMAIN ?? 'digital-ustoz.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FB_PROJECT ?? 'digital-ustoz',
  appId: process.env.NEXT_PUBLIC_FB_APP ?? '1:1019150156358:web:3423bd260d219cb7450047',
};
export const ULANGAN = !!(FB.apiKey && FB.projectId);
export const EMU = process.env.NEXT_PUBLIC_FB_EMU === '1';
export const FS_URL = EMU ? 'http://127.0.0.1:8080' : 'https://firestore.googleapis.com';
