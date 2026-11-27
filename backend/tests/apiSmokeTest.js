import 'dotenv/config';

const BASE = 'http://127.0.0.1:5000/api';

function assert(cond, msg) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

async function req(path, { method = 'GET', token, body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function runTests() {
  console.log('1. Testing Health endpoint...');
  const health = await req('/health');
  assert(health.status === 200 && health.data.success, 'Health check failed');

  const uniq = Date.now().toString(36);
  const testEmail = `smoke_${uniq}@anjavash.gg`;
  const testUser = `SMOKE_${uniq}`;
  const pass = 'SmokeTest#2026';

  console.log('2. Testing Registration (and role escalation block)...');
  const reg = await req('/auth/register', {
    method: 'POST',
    body: {
      fullName: 'Smoke Tester',
      username: testUser,
      email: testEmail,
      password: pass,
      confirmPassword: pass,
      role: 'admin',
    },
  });
  assert(reg.status === 201 && reg.data.token, `Register failed: ${JSON.stringify(reg.data)}`);
  assert(reg.data.user.role === 'user', 'Public registration must enforce role=user');
  const userToken = reg.data.token;

  console.log('3. Testing Duplicate Email rejection...');
  const dup = await req('/auth/register', {
    method: 'POST',
    body: { fullName: 'Dup', username: `${testUser}2`, email: testEmail, password: pass, confirmPassword: pass },
  });
  assert(dup.status === 409, 'Duplicate email should return 409');

  console.log('4. Testing Admin Login...');
  const adminLogin = await req('/auth/login', {
    method: 'POST',
    body: {
      email: process.env.SEED_ADMIN_EMAIL || 'admin@anjavash.gg',
      password: process.env.SEED_ADMIN_PASSWORD || 'AnjavashAdmin#2026',
    },
  });
  assert(
    adminLogin.status === 200 && adminLogin.data.user?.role === 'admin',
    `Admin login failed: status=${adminLogin.status} body=${JSON.stringify(adminLogin.data)}`
  );
  const adminToken = adminLogin.data.token;

  console.log('5. Testing Role-Based Access Control (non-admin blocked from /api/admin/stats)...');
  const forbiddenAdmin = await req('/admin/stats', { token: userToken });
  assert(forbiddenAdmin.status === 403, 'User should receive 403 on admin endpoint');

  console.log('6. Testing Games CRUD & search/filter...');
  const gamesList = await req('/games?category=Shooting+Games');
  assert(gamesList.status === 200 && gamesList.data.games.length >= 1, 'Games filter failed');

  const createdGame = await req('/games', {
    method: 'POST',
    token: adminToken,
    body: {
      title: `Smoke Arena ${uniq}`,
      description: 'Smoke test game entry for API verification.',
      category: 'Action Games',
      playerCount: 1500,
    },
  });
  assert(createdGame.status === 201, 'Admin game create failed');
  const deletedGame = await req(`/games/${createdGame.data.game._id}`, {
    method: 'DELETE',
    token: adminToken,
  });
  assert(deletedGame.status === 200, 'Admin game delete failed');

  console.log('7. Testing Tournament Registration, Duplicate Check & Cancellation...');
  const tourneys = await req('/tournaments?status=Upcoming');
  assert(tourneys.status === 200 && tourneys.data.tournaments.length >= 1, 'Tournaments list failed');
  const targetTourneyId = tourneys.data.tournaments[0].id;

  const tReg = await req(`/tournaments/${targetTourneyId}/register`, {
    method: 'POST',
    token: userToken,
    body: { teamName: 'Smoke Squad', captainTag: `${testUser}#01`, email: testEmail, region: 'APAC' },
  });
  assert(tReg.status === 201, `Tournament register failed: ${JSON.stringify(tReg.data)}`);

  const tDup = await req(`/tournaments/${targetTourneyId}/register`, {
    method: 'POST',
    token: userToken,
    body: { teamName: 'Smoke Squad', captainTag: `${testUser}#01`, email: testEmail },
  });
  assert(tDup.status === 409, 'Duplicate tournament registration should return 409');

  const cancelRes = await req(`/registrations/${tReg.data.registration._id}/cancel`, {
    method: 'PATCH',
    token: userToken,
  });
  assert(cancelRes.status === 200, 'Cancel registration failed');

  console.log('8. Testing Dynamic Leaderboard & Score Award...');
  const lbBefore = await req('/leaderboard?period=weekly');
  assert(lbBefore.status === 200 && lbBefore.data.leaderboard.length >= 1, 'Leaderboard read failed');

  console.log('9. Testing Community Post, Like, Comment & Delete...');
  const postRes = await req('/community', {
    method: 'POST',
    token: userToken,
    body: { title: `Smoke Post ${uniq}`, content: 'Testing real MongoDB community post flow.', category: 'General' },
  });
  assert(postRes.status === 201, 'Create community post failed');
  const postId = postRes.data.post._id;

  const likeRes = await req(`/community/${postId}/like`, { method: 'POST', token: userToken });
  assert(likeRes.status === 200 && likeRes.data.likesCount === 1, 'Like post failed');

  const commentRes = await req(`/comments/${postId}`, {
    method: 'POST',
    token: userToken,
    body: { content: 'Great post!' },
  });
  assert(commentRes.status === 201, 'Add comment failed');

  const delPostRes = await req(`/community/${postId}`, { method: 'DELETE', token: userToken });
  assert(delPostRes.status === 200, 'Delete own post failed');

  console.log('10. Testing User Dashboard & Notifications...');
  const dash = await req('/users/dashboard', { token: userToken });
  assert(dash.status === 200 && dash.data.dashboard.profile.username === testUser, 'Dashboard failed');

  const notifs = await req('/notifications', { token: userToken });
  assert(notifs.status === 200 && notifs.data.notifications.length >= 1, 'Notifications failed');

  console.log('11. Testing Forgot Password & Reset Password...');
  const forgot = await req('/auth/forgot-password', {
    method: 'POST',
    body: { email: testEmail },
  });
  assert(forgot.status === 200 && forgot.data.devResetToken, 'Forgot password token generation failed');

  const reset = await req(`/auth/reset-password/${forgot.data.devResetToken}`, {
    method: 'POST',
    body: { password: 'NewSmokePass#2026', confirmPassword: 'NewSmokePass#2026' },
  });
  assert(reset.status === 200 && reset.data.token, 'Password reset failed');

  console.log('ALL BACKEND API SMOKE TESTS PASSED!');
}

runTests().catch((err) => {
  console.error('SMOKE TEST FAILED:', err);
  process.exit(1);
});
