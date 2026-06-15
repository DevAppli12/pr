// Simple fetch-based helper to send records to Supabase REST API.
// Replace the placeholders below or inject values at build time.
const SUPABASE_URL = 'REPLACE_WITH_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'REPLACE_WITH_SUPABASE_ANON_KEY';

async function postToTable(table, payload) {
  if (SUPABASE_URL.startsWith('REPLACE')) throw new Error('Set SUPABASE_URL in supabase.js or use a server to inject env');
  const url = `${SUPABASE_URL}/rest/v1/${table}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  return res.json();
}

async function getFromTable(table, select = '*') {
  const url = `${SUPABASE_URL}/rest/v1/${table}?select=${encodeURIComponent(select)}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
    }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  return res.json();
}

async function insertUser(user) {
  // expected keys: name, username, email, age, gender
  const payload = [{
    name: user.name || null,
    username: user.username || null,
    email: user.email || null,
    age: user.age ? Number(user.age) : null,
    gender: user.gender || null
  }];
  return postToTable('users', payload);
}

async function insertReview(review) {
  // expected keys: app_name, username, rating, description, user_id
  const payload = [{
    app_name: review.app_name || null,
    username: review.username || null,
    rating: Number.isFinite(review.rating) ? review.rating : null,
    description: review.description || null,
    user_id: review.user_id || null
  }];
  return postToTable('reviews', payload);
}

async function getUsers() {
  return getFromTable('users', '*');
}

async function getReviews() {
  return getFromTable('reviews', 'id,app_name,rating,description,username,created_at');
}

// expose to page
window.insertUser = insertUser;
window.insertReview = insertReview;
window.getUsers = getUsers;
window.getReviews = getReviews;

// expose to page
window.insertUser = insertUser;
window.insertReview = insertReview;
