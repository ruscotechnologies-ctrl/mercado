importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");
firebase.initializeApp({
 apiKey:"AIzaSyBXdXIJRf5zSBs4XdJ4PNmRv3e6HKa9Oh8",
 authDomain:"mercado-45f27.firebaseapp.com",
 projectId:"mercado-45f27",
 storageBucket:"mercado-45f27.firebasestorage.app",
 messagingSenderId:"258813343222",
 appId:"1:258813343222:web:9df09d3178c28a692283d7",
 measurementId:"G-1G85WW515J"
});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
 const title=payload?.notification?.title||"MERCADO";
 self.registration.showNotification(title,{
  body:payload?.notification?.body||"You have a new update.",
  data:payload?.data||{}
 });
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
  for(const client of list){if("focus" in client)return client.focus();}
  if(clients.openWindow)return clients.openWindow("./");
 }));
});
