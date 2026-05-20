// src/config/firebase.config.ts
import admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID || "pravaah-consultings-apps",
  });
}

export const db = admin.firestore();
export const adminApp = admin;