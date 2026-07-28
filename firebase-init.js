/*
  ==========================================================================
  FIREBASE SOZLASH — bu qismni to'ldirmasangiz sayt ishlamaydi!
  1. https://console.firebase.google.com > Add project
  2. Build > Authentication > Get started > "Email/Password" ni yoqing
  3. Build > Realtime Database > Create Database > "Start in test mode"
  4. Project settings (⚙️) > General > Your apps > Web (</>) > yangi app qo'shing
  5. Sizga beriladigan firebaseConfig obyektini pastga qo'ying
  ==========================================================================
*/
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT",
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

/* ---------- Auth guard: redirect if not logged in ---------- */
function requireLogin(onReady){
  auth.onAuthStateChanged(user=>{
    if(!user){
      window.location.href = 'index.html';
    } else {
      setupPresence(user);
      onReady(user);
    }
  });
}

/* ---------- Presence: mark user online/offline in real time ---------- */
function setupPresence(user){
  const userStatusRef = db.ref('presence/' + user.uid);
  const userInfoRef = db.ref('users/' + user.uid);

  db.ref('.info/connected').on('value', (snap)=>{
    if(snap.val() === false) return;
    userStatusRef.onDisconnect().set({online:false, lastSeen: firebase.database.ServerValue.TIMESTAMP})
      .then(()=>{
        userStatusRef.set({online:true, lastSeen: firebase.database.ServerValue.TIMESTAMP});
      });
  });

  userInfoRef.update({
    name: user.displayName || user.email.split('@')[0],
    email: user.email
  });
}

function logout(){
  const user = auth.currentUser;
  if(user){
    db.ref('presence/' + user.uid).set({online:false, lastSeen: firebase.database.ServerValue.TIMESTAMP});
  }
  auth.signOut().then(()=> window.location.href = 'index.html');
}

/* ---------- Shared floating chat widget (global, visible on every page) ---------- */
function initChatWidget(user){
  const toggleBtn = document.getElementById('chatToggle');
  const panel = document.getElementById('chatPanel');
  const messagesEl = document.getElementById('chatMessages');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSendBtn');

  if(!toggleBtn) return;

  toggleBtn.addEventListener('click', ()=>{
    panel.classList.toggle('open');
    if(panel.classList.contains('open')) messagesEl.scrollTop = messagesEl.scrollHeight;
  });

  const myName = user.displayName || user.email.split('@')[0];

  db.ref('chat/messages').limitToLast(50).on('child_added', (snap)=>{
    const m = snap.val();
    const div = document.createElement('div');
    div.className = 'chat-msg' + (m.uid === user.uid ? ' mine' : '');
    const who = document.createElement('span');
    who.className = 'who';
    who.textContent = m.name + ':';
    div.appendChild(who);
    div.appendChild(document.createTextNode(m.text));
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  });

  function send(){
    const text = input.value.trim();
    if(!text) return;
    db.ref('chat/messages').push({
      uid: user.uid,
      name: myName,
      text: text.slice(0, 300),
      date: firebase.database.ServerValue.TIMESTAMP
    });
    input.value = '';
  }
  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') send(); });
}

function escapeHtml(str){
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}
