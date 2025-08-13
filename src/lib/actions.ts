'use server';

import { redirect } from 'next/navigation';

export async function signIn(data: FormData) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // In a real app, you would validate credentials here.
  // For this demo, we'll just redirect.
  console.log('User signed in with data:', Object.fromEntries(data));
  redirect('/dashboard');
}

export async function signUp(data: FormData) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // In a real app, you would create a new user here.
  // For this demo, we'll redirect to OTP verification.
  console.log('User signed up with data:', Object.fromEntries(data));
  redirect('/auth/verify-otp');
}

export async function verifyOtp(data: FormData) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // In a real app, you would verify the OTP here.
  // For this demo, we'll redirect to the dashboard.
  console.log('OTP verified with data:', Object.fromEntries(data));
  redirect('/dashboard');
}

export async function updateUser(data: FormData) {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('User updated with data:', Object.fromEntries(data));
    // In a real app, you might revalidate data or show a toast.
}
