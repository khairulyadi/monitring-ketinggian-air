import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase,
  ref,
  onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbixkglppDxkhCKRfjaP3-o1BbHLW64To",
  authDomain: "monitoring-ketinggian-ai-3a9f9.firebaseapp.com",
  databaseURL: "https://monitoring-ketinggian-ai-3a9f9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "monitoring-ketinggian-ai-3a9f9",
  storageBucket: "monitoring-ketinggian-ai-3a9f9.firebasestorage.app",
  messagingSenderId: "893348642203",
  appId: "1:893348642203:web:92b3873ab6ea29e572b53e"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// DOM
const valueEl = document.getElementById("distanceValue");
const statusEl = document.getElementById("statusText");

const green = document.getElementById("greenLight");
const yellow = document.getElementById("yellowLight");
const red = document.getElementById("redLight");

// Firebase
const dbRef = ref(db, "WaterLevel/TinggiAir");

onValue(dbRef, (snapshot) => {
  let val = Number(snapshot.val());

  if (isNaN(val)) return;

  update(val);
});

function update(d) {

  valueEl.innerText = d;

  green.classList.remove("active");
  yellow.classList.remove("active");
  red.classList.remove("active");

  // LOGIKA SESUAI KAMU
  if (d <= 0) {
    green.classList.add("active");
    statusEl.innerText = "KRITIS";
  }
  else if (d <= 8) {
    yellow.classList.add("active");
    statusEl.innerText = "WASPADA";
  }
  else {
    red.classList.add("active");
    statusEl.innerText = "BAHAYA";
  }
}