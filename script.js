function getUsers() {
  return JSON.parse(localStorage.getItem('gov_users')) || [];
}
function saveUsers(users) {
  localStorage.setItem('gov_users', JSON.stringify(users));
}
function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  let users = getUsers();

  if (!username || !password) return alert('Fill all fields');
  if (users.find(u => u.username === username)) return alert('Username taken');

  let newUser = { username, password, balance: 0 };

  // Check referral
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get('ref');
  if (ref) {
    let refUser = users.find(u => u.username === ref);
    if (refUser) refUser.balance += 2; // Add referral bonus
  }

  users.push(newUser);
  saveUsers(users);
  alert('Registered! You can now log in.');
  window.location.href = 'login.html';
}
function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  let users = getUsers();
  let user = users.find(u => u.username === username && u.password === password);

  if (!user) return alert('Invalid login');
  localStorage.setItem('gov_logged_user', username);
  window.location.href = 'index.html';
}
function loadWallet() {
  const username = localStorage.getItem('gov_logged_user');
  if (!username) return window.location.href = 'login.html';

  const users = getUsers();
  const user = users.find(u => u.username === username);
  if (!user) return alert('User not found');

  document.getElementById('wallet').textContent = user.balance.toFixed(2);
  document.getElementById('refLink').value = `${window.location.origin}/register.html?ref=${user.username}`;
}
function updateWallet(amount) {
  const username = localStorage.getItem('gov_logged_user');
  let users = getUsers();
  let user = users.find(u => u.username === username);
  if (!user) return;

  user.balance += amount;
  saveUsers(users);
  document.getElementById("wallet").textContent = user.balance.toFixed(2);
}
function playGame() {
  const result = Math.random() < 0.7;
  const msg = document.getElementById("game-result");

  if (result) {
    updateWallet(1);
    msg.textContent = "You won GHS 1.00!";
  } else {
    msg.textContent = "Try again! No reward this time.";
  }
}
function claimReferralBonus() {
  updateWallet(2);
  alert("GHS 100.00 referral bonus added to wallet.");
}
if (document.body.contains(document.getElementById("wallet"))) loadWallet();