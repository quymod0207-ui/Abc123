// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAAkdmqxkFkwA9K6bsFDDo3f9PUxibunTA",
  authDomain: "app-store-f07fe.firebaseapp.com",
  databaseURL: "https://app-store-f07fe-default-rtdb.firebaseio.com",
  projectId: "app-store-f07fe",
  storageBucket: "app-store-f07fe.firebasestorage.app",
  messagingSenderId: "41393181268",
  appId: "1:41393181268:web:7aae063032102b682153c1",
  measurementId: "G-8XW44NV9SN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };