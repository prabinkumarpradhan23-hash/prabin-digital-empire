// 1) Paste your Firebase web-app config below after creating a Firebase project.
const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};

// This app uses Firebase Authentication + Firestore. No admin password is stored here.
const translations = {
  en: {
    admin:"Admin", tagline:"One destination for creativity, learning and opportunities.", explore:"Explore portals",
    ourPortals:"Our portals", bikeDesc:"Biker content, videos, creator updates and social links.",
    earnDesc:"Learn digital skills, explore safe opportunities and build projects.", electricDesc:"Electrical notes, formulas, quizzes and safety learning.",
    govTitle:"Government Portal", govDesc:"Quick access to selected official Indian government websites.",
    learnMore:"Learn more ↓", openLinks:"Open links ↓", earnHeading:"Build skills. Find opportunities.",
    earnBody:"Start with free learning, portfolio projects and age-appropriate opportunities. Never pay a fee to unlock a promised job or guaranteed income.",
    electricHeading:"Learn electrical fundamentals.", electricBody:"Use this portal for theory and revision. Practical electrical work must be supervised by a qualified adult or instructor and follow safety procedures.",
    govHeading:"Government services", govNote:"These links open external government websites. PRA_BIN DIGITAL EMPIRE is an independent private portal, not a government website.",
    noticeTitle:"Stay safe online", noticeBody:"Use official websites for applications and payments. Never share OTPs, passwords, Aadhaar details or banking PINs with anyone through this portal.",
    footer:"Independent private project • Not a government website", adminLogin:"Admin login",
    loginHint:"Sign in using the administrator account you create in Firebase Authentication."
  },
  hi: {
    admin:"एडमिन", tagline:"रचनात्मकता, सीखने और अवसरों के लिए एक जगह।", explore:"पोर्टल देखें",
    ourPortals:"हमारे पोर्टल", bikeDesc:"बाइक कंटेंट, वीडियो, क्रिएटर अपडेट और सोशल लिंक।",
    earnDesc:"डिजिटल कौशल सीखें, सुरक्षित अवसर खोजें और प्रोजेक्ट बनाएं।", electricDesc:"इलेक्ट्रिकल नोट्स, फ़ॉर्मूले, क्विज़ और सुरक्षा की जानकारी।",
    govTitle:"सरकारी पोर्टल", govDesc:"भारत की चुनिंदा आधिकारिक सरकारी वेबसाइटों के लिंक।",
    learnMore:"और जानें ↓", openLinks:"लिंक खोलें ↓", earnHeading:"कौशल बनाएं। अवसर खोजें।",
    earnBody:"मुफ़्त सीखने, पोर्टफोलियो प्रोजेक्ट और उम्र के अनुसार सुरक्षित अवसरों से शुरुआत करें। नौकरी या निश्चित कमाई के वादे के लिए कभी फीस न दें।",
    electricHeading:"इलेक्ट्रिकल की बुनियादी बातें सीखें।", electricBody:"इस पोर्टल का उपयोग थ्योरी और रिविज़न के लिए करें। प्रैक्टिकल काम योग्य वयस्क या प्रशिक्षक की देखरेख में और सुरक्षा नियमों के अनुसार ही करें।",
    govHeading:"सरकारी सेवाएं", govNote:"ये लिंक बाहरी सरकारी वेबसाइट खोलते हैं। PRA_BIN DIGITAL EMPIRE एक स्वतंत्र निजी पोर्टल है, सरकारी वेबसाइट नहीं।",
    noticeTitle:"ऑनलाइन सुरक्षित रहें", noticeBody:"आवेदन और भुगतान के लिए आधिकारिक वेबसाइट का उपयोग करें। OTP, पासवर्ड, आधार विवरण या बैंकिंग PIN किसी के साथ साझा न करें।",
    footer:"स्वतंत्र निजी प्रोजेक्ट • सरकारी वेबसाइट नहीं", adminLogin:"एडमिन लॉगिन",
    loginHint:"Firebase Authentication में बनाए गए एडमिन खाते से साइन इन करें।"
  }
};
let language = "en";
const langBtn = document.querySelector("#langBtn");
langBtn.addEventListener("click", () => {
  language = language === "en" ? "hi" : "en";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[language][el.dataset.i18n];
    if (value) el.textContent = value;
  });
  langBtn.textContent = language === "en" ? "हिन्दी" : "English";
});
document.querySelector("#year").textContent = new Date().getFullYear();
const dialog = document.querySelector("#adminDialog");
document.querySelector("#adminOpen").addEventListener("click", () => dialog.showModal());
document.querySelector(".close").addEventListener("click", () => dialog.close());
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.error));

const message = document.querySelector("#authMessage");
const loginPanel = document.querySelector("#loginPanel");
const dashboard = document.querySelector("#dashboard");
let auth, db, currentUser;
const loginBtn = document.querySelector("#loginBtn");
loginBtn.addEventListener("click", async () => {
  message.textContent = "";
  if (firebaseConfig.apiKey.startsWith("PASTE_")) {
    message.textContent = "First add your Firebase web config in app.js. See README.";
    return;
  }
  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js");
    const { getAuth, signInWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js");
    const { getFirestore, doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js");
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app); db = getFirestore(app);
    const credential = await signInWithEmailAndPassword(auth, document.querySelector("#email").value.trim(), document.querySelector("#password").value);
    currentUser = credential.user;
    const adminDoc = await getDoc(doc(db, "admins", currentUser.uid));
    if (!adminDoc.exists() || adminDoc.data().enabled !== true) {
      message.textContent = "This account is signed in but is not approved as an administrator.";
      const { signOut } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js");
      await signOut(auth); return;
    }
    loginPanel.hidden = true; dashboard.hidden = false;
    document.querySelector("#adminStatus").textContent = "Signed in as " + currentUser.email;
    const { getDoc: readDoc, doc: makeDoc } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js");
    const announcement = await readDoc(makeDoc(db, "site", "homepage"));
    document.querySelector("#announcement").value = announcement.exists() ? (announcement.data().announcement || "") : "";
  } catch (e) { message.textContent = e.message || "Login failed. Check your Firebase setup."; }
});
document.querySelector("#saveBtn").addEventListener("click", async () => {
  try {
    const { doc, setDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js");
    await setDoc(doc(db, "site", "homepage"), { announcement: document.querySelector("#announcement").value.trim(), updatedAt: serverTimestamp() }, { merge: true });
    message.textContent = "Announcement saved.";
  } catch (e) { message.textContent = e.message || "Could not save."; }
});
document.querySelector("#logoutBtn").addEventListener("click", async () => {
  const { signOut } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js");
  await signOut(auth); loginPanel.hidden = false; dashboard.hidden = true;
  document.querySelector("#password").value = ""; message.textContent = "Signed out.";
});