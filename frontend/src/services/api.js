import {
  SAMPLE_COMMUNITY_EVENTS,
  SAMPLE_GAMES,
  SAMPLE_LEADERBOARD,
  SAMPLE_PLAYER_HIGHLIGHTS,
  SAMPLE_TOURNAMENTS,
} from '../data/sampleData';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000/api')
  .trim()
  .replace(/\/$/, '');

export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api$/, '');
export const isBackendConfigured = Boolean(API_BASE_URL);

export function resolveAssetUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (pathOrUrl.startsWith('/uploads/')) {
    return `${BACKEND_ORIGIN}${pathOrUrl}`;
  }
  return pathOrUrl;
}

async function requestJson(endpoint, options = {}) {
  const token = localStorage.getItem('anjavash_auth_token');
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || payload.error || `Request failed (${response.status})`);
  }
  return payload;
}

// ---------- AUTH ----------
export async function loginApi(credentials) {
  return requestJson('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export async function signupApi(payload) {
  return requestJson('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function logoutApi() {
  return requestJson('/auth/logout', { method: 'POST' });
}

export async function getMeApi() {
  return requestJson('/auth/me');
}

export async function forgotPasswordApi(email) {
  return requestJson('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function resetPasswordApi(token, payload) {
  return requestJson(`/auth/reset-password/${encodeURIComponent(token)}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// ---------- USER DASHBOARD ----------
export async function fetchUserDashboardApi() {
  return requestJson('/users/dashboard');
}

export async function updateProfileApi(payload) {
  return requestJson('/users/profile', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function uploadAvatarApi(file) {
  const formData = new FormData();
  formData.append('avatar', file);
  return requestJson('/users/avatar', {
    method: 'POST',
    body: formData,
  });
}

// ---------- GAMES ----------
export async function fetchGames(params = {}) {
  try {
    const query = new URLSearchParams();
    if (params.search) query.set('search', params.search);
    if (params.category && params.category !== 'All') query.set('category', params.category);
    if (params.trending) query.set('trending', 'true');
    if (params.popular) query.set('popular', 'true');
    const qs = query.toString() ? `?${query.toString()}` : '';
    const res = await requestJson(`/games${qs}`);
    const list = (res.games || []).map((g) => ({
      ...g,
      image: resolveAssetUrl(g.image),
    }));
    return { data: list, source: 'api' };
  } catch {
    return { data: SAMPLE_GAMES, source: 'sample' };
  }
}

export async function createGameApi(payload) {
  return requestJson('/games', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateGameApi(id, payload) {
  return requestJson(`/games/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteGameApi(id) {
  return requestJson(`/games/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// ---------- TOURNAMENTS & REGISTRATIONS ----------
export async function fetchTournaments(status) {
  try {
    const qs = status && status !== 'All' ? `?status=${encodeURIComponent(status)}` : '';
    const res = await requestJson(`/tournaments${qs}`);
    const list = (res.tournaments || []).map((t) => ({
      ...t,
      banner: resolveAssetUrl(t.banner),
      registrationDeadlineFormatted: new Date(t.registrationDeadline).toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'UTC',
      }) + ' UTC',
    }));
    return { data: list, source: 'api' };
  } catch {
    return { data: SAMPLE_TOURNAMENTS, source: 'sample' };
  }
}

export async function registerTournamentApi(tournamentId, registration) {
  return requestJson(`/tournaments/${encodeURIComponent(tournamentId)}/register`, {
    method: 'POST',
    body: JSON.stringify(registration),
  });
}

export async function cancelRegistrationApi(registrationId) {
  return requestJson(`/registrations/${encodeURIComponent(registrationId)}/cancel`, {
    method: 'PATCH',
  });
}

export async function fetchMyRegistrationsApi() {
  return requestJson('/registrations/my');
}

export async function createTournamentApi(payload) {
  return requestJson('/tournaments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateTournamentResultsApi(id, payload) {
  return requestJson(`/tournaments/${encodeURIComponent(id)}/results`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteTournamentApi(id) {
  return requestJson(`/tournaments/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// ---------- LEADERBOARD ----------
export async function fetchLeaderboard(period = 'weekly') {
  try {
    const res = await requestJson(`/leaderboard?period=${encodeURIComponent(period)}`);
    const list = (res.leaderboard || []).map((p) => ({
      ...p,
      avatar: resolveAssetUrl(p.avatar),
    }));
    return { data: list, source: 'api' };
  } catch {
    const fallback = SAMPLE_LEADERBOARD[period] || SAMPLE_LEADERBOARD.weekly;
    return { data: fallback, source: 'sample' };
  }
}

// ---------- COMMUNITY & COMMENTS ----------
export async function fetchCommunityData() {
  return {
    events: SAMPLE_COMMUNITY_EVENTS,
    highlights: SAMPLE_PLAYER_HIGHLIGHTS,
    source: 'sample',
  };
}

export async function fetchCommunityPostsApi(params = {}) {
  const query = new URLSearchParams();
  if (params.category && params.category !== 'All') query.set('category', params.category);
  if (params.search) query.set('search', params.search);
  const qs = query.toString() ? `?${query.toString()}` : '';
  return requestJson(`/community${qs}`);
}

export async function createCommunityPostApi(payload) {
  return requestJson('/community', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function toggleLikePostApi(postId) {
  return requestJson(`/community/${encodeURIComponent(postId)}/like`, {
    method: 'POST',
  });
}

export async function reportPostApi(postId, reason) {
  return requestJson(`/community/${encodeURIComponent(postId)}/report`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  });
}

export async function deletePostApi(postId) {
  return requestJson(`/community/${encodeURIComponent(postId)}`, {
    method: 'DELETE',
  });
}

export async function fetchPostCommentsApi(postId) {
  return requestJson(`/comments/${encodeURIComponent(postId)}`);
}

export async function addPostCommentApi(postId, content) {
  return requestJson(`/comments/${encodeURIComponent(postId)}`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
}

// ---------- NOTIFICATIONS ----------
export async function fetchNotificationsApi() {
  return requestJson('/notifications');
}

export async function markNotificationReadApi(id) {
  return requestJson(`/notifications/${encodeURIComponent(id)}/read`, {
    method: 'PATCH',
  });
}

export async function markAllNotificationsReadApi() {
  return requestJson('/notifications/read-all', {
    method: 'PATCH',
  });
}

// ---------- ADMIN ----------
export async function fetchAdminStatsApi() {
  return requestJson('/admin/stats');
}

export async function fetchAdminUsersApi() {
  return requestJson('/admin/users');
}

export async function toggleBlockUserApi(userId) {
  return requestJson(`/admin/users/${encodeURIComponent(userId)}/block`, {
    method: 'PATCH',
  });
}

export async function fetchAdminRegistrationsApi() {
  return requestJson('/admin/registrations');
}

export async function fetchAdminPostsApi() {
  return requestJson('/admin/posts');
}

export async function clearPostFlagApi(postId) {
  return requestJson(`/admin/posts/${encodeURIComponent(postId)}/clear-flag`, {
    method: 'PATCH',
  });
}

export async function deletePostAdminApi(postId) {
  return requestJson(`/admin/posts/${encodeURIComponent(postId)}`, {
    method: 'DELETE',
  });
}

// ---------- CONTACT ----------
export async function submitContactApi(payload) {
  return requestJson('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
