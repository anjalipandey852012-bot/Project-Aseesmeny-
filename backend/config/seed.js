import User from '../models/User.js';
import Game from '../models/Game.js';
import Tournament from '../models/Tournament.js';
import Leaderboard from '../models/Leaderboard.js';
import CommunityPost from '../models/CommunityPost.js';
import { recalculateRanksForPeriod } from '../services/leaderboardService.js';

const hoursFromNow = (h) => new Date(Date.now() + h * 60 * 60 * 1000);

const buildSvgAvatar = (seed, bg = '11111f') => {
  const initials = seed.replace(/[^A-Z0-9]/gi, '').slice(0, 2).toUpperCase() || 'AN';
  const accent = bg === '11111f' ? '%2338D9FF' : '%239B5CFF';
  const secondary = bg === '11111f' ? '%239B5CFF' : '%2338D9FF';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${accent}'/><stop offset='100%' stop-color='${secondary}'/></linearGradient></defs><rect width='96' height='96' rx='18' fill='%23080812'/><path d='M48 10 L82 26 V58 L48 86 L14 58 V26 Z' fill='%23${bg}' stroke='url(%23g)' stroke-width='3'/><text x='48' y='56' text-anchor='middle' font-family='Orbitron,Arial,sans-serif' font-size='26' font-weight='800' fill='%23ffffff'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
};

export async function seedInitialData() {
  // 1. Seed initial Admin if env variables provided & no admin exists
  let adminUser = await User.findOne({ role: 'admin' });
  if (!adminUser && process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
    adminUser = await User.create({
      fullName: process.env.SEED_ADMIN_NAME || 'ANJAVASH Commander',
      username: process.env.SEED_ADMIN_USERNAME || 'ANJAVASH_ADMIN',
      email: process.env.SEED_ADMIN_EMAIL,
      password: process.env.SEED_ADMIN_PASSWORD,
      role: 'admin',
      bio: 'Official ANJAVASH Platform Administrator & Tournament Director.',
      achievements: ['Platform Founder', 'Tournament Marshall'],
      stats: { totalScore: 5200, wins: 42, matchesPlayed: 50, tournamentsWon: 3 },
    });
    console.log(`[SEED] Admin account provisioned: ${adminUser.email}`);
  }

  // 2. Seed sample player if needed for community posts
  let samplePlayer = await User.findOne({ username: 'ZERO_K41' });
  if (!samplePlayer) {
    samplePlayer = await User.create({
      fullName: 'Kenji Takahashi',
      username: 'ZERO_K41',
      email: 'zero.k41@anjavash.gg',
      password: process.env.SEED_ADMIN_PASSWORD || 'PlayerDemo#2026',
      role: 'user',
      avatar: buildSvgAvatar('ZERO_K41', '11111f'),
      bio: '5v5 Cyber Defusal IGL for Obsidian Vipers.',
      favoriteGame: 'NEO-STRIKE: ZERO',
      country: 'JP',
      stats: { totalScore: 18490, wins: 132, matchesPlayed: 156, tournamentsWon: 4 },
      achievements: ['Apex Tier I', 'Season 04 MVP', '100 Wins Club'],
    });
  }

  // 3. Seed Games
  const gamesCount = await Game.countDocuments();
  if (gamesCount === 0) {
    await Game.insertMany([
      {
        title: 'NEO-STRIKE: ZERO',
        slug: 'neo-strike-zero',
        category: 'Shooting Games',
        description:
          '5v5 tactical cyber defusal arena with ultra-responsive 128-tick servers, operator abilities, and ranked competitive ladders.',
        image: '/images/game-shooter.jpg',
        platform: 'PC / Cross-Play',
        status: 'Active',
        playerCount: 248400,
        players: '248.4K',
        rating: 4.9,
        mode: '5v5 Tactical FPS',
        badge: 'SEASON 04 LIVE',
        trending: true,
        popular: true,
        featured: true,
        createdBy: adminUser?._id,
      },
      {
        title: 'SHADOW PROTOCOL: RONIN',
        slug: 'shadow-protocol-ronin',
        category: 'Action Games',
        description:
          'High-speed cyberpunk melee combat RPG featuring parry-driven blade duels, cybernetic augments, and boss rush trials.',
        image: '/images/game-action.jpg',
        platform: 'PC / Console',
        status: 'Active',
        playerCount: 164200,
        players: '164.2K',
        rating: 4.8,
        mode: 'Co-Op & Arena PvP',
        badge: 'TRENDING #1',
        trending: true,
        popular: true,
        featured: true,
        createdBy: adminUser?._id,
      },
      {
        title: 'HYPERION DRIFT X',
        slug: 'hyperion-drift-x',
        category: 'Racing Games',
        description:
          'Anti-gravity cyber street racing across rain-slicked neon megacities at 450 km/h with custom plasma boosters.',
        image: '/images/game-racing.jpg',
        platform: 'PC / Console',
        status: 'Active',
        playerCount: 118900,
        players: '118.9K',
        rating: 4.8,
        mode: '16-Player Grand Prix',
        badge: 'NITRO CIRCUIT',
        trending: true,
        popular: false,
        featured: true,
        createdBy: adminUser?._id,
      },
      {
        title: 'ASTRAL RIFT ODYSSEY',
        slug: 'astral-rift-odyssey',
        category: 'Adventure Games',
        description:
          'Explore fractured dimensional monoliths, decode ancient alien vaults, and conquer dynamic co-op world raids.',
        image: '/images/game-adventure.jpg',
        platform: 'PC / Cloud',
        status: 'Active',
        playerCount: 96500,
        players: '96.5K',
        rating: 4.7,
        mode: 'Open-World Co-Op',
        badge: 'EXPANSION II',
        trending: false,
        popular: true,
        featured: false,
        createdBy: adminUser?._id,
      },
      {
        title: 'VELOCITY CYBERBALL 2099',
        slug: 'velocity-cyberball-2099',
        category: 'Sports Games',
        description:
          'Zero-gravity futuristic arena league blending exo-suit acrobatics, magnetic passing, and global club championships.',
        image: '/images/game-sports.jpg',
        platform: 'Cross-Platform',
        status: 'Active',
        playerCount: 142000,
        players: '142.0K',
        rating: 4.8,
        mode: '3v3 / 5v5 League',
        badge: 'PRO LEAGUE',
        trending: true,
        popular: true,
        featured: false,
        createdBy: adminUser?._id,
      },
      {
        title: 'AETHER NEXUS COMMAND',
        slug: 'aether-nexus-command',
        category: 'Strategy Games',
        description:
          'Real-time orbital fleet warfare where macro logistics, starlane control, and split-second tactical jumps decide empires.',
        image: '/images/game-strategy.jpg',
        platform: 'PC Native',
        status: 'Active',
        playerCount: 84300,
        players: '84.3K',
        rating: 4.9,
        mode: '1v1 / 2v2 Ranked RTS',
        badge: 'GRANDMASTER',
        trending: false,
        popular: true,
        featured: false,
        createdBy: adminUser?._id,
      },
    ]);
    console.log('[SEED] Games catalog initialized.');
  }

  // 4. Seed Tournaments
  const tournamentsCount = await Tournament.countDocuments();
  if (tournamentsCount === 0) {
    await Tournament.insertMany([
      {
        name: 'CYBER CLASH INVITATIONAL 2026',
        slug: 'cyber-clash-invitational-2026',
        game: 'NEO-STRIKE: ZERO',
        category: 'Shooting Games',
        description: 'Flagship 5v5 international championship featuring top cyber squads worldwide.',
        banner: '/images/tournament-banner.jpg',
        startDate: hoursFromNow(58),
        endDate: hoursFromNow(110),
        registrationDeadline: hoursFromNow(48),
        prizePool: '$150,000',
        prizeValue: 150000,
        maxPlayers: 128,
        slotsFilled: 114,
        format: '5v5 Double Elimination',
        region: 'Global • Tokyo / Frankfurt / NA',
        status: 'Upcoming',
        featured: true,
        schedule: [
          { stage: 'Open Qualifiers', time: 'Day 1 • 14:00 UTC' },
          { stage: 'Top 16 Playoffs', time: 'Day 2 • 17:00 UTC' },
          { stage: 'Grand Finals BO5', time: 'Day 3 • 19:00 UTC' },
        ],
        createdBy: adminUser?._id,
      },
      {
        name: 'RONIN APEX BLADE MASTERS',
        slug: 'ronin-apex-blade-masters',
        game: 'SHADOW PROTOCOL: RONIN',
        category: 'Action Games',
        description: 'High-reflex 1v1 blade duelists battle through Swiss & Top 8 brackets.',
        banner: '/images/game-action.jpg',
        startDate: hoursFromNow(104),
        endDate: hoursFromNow(152),
        registrationDeadline: hoursFromNow(88),
        prizePool: '$75,000',
        prizeValue: 75000,
        maxPlayers: 256,
        slotsFilled: 198,
        format: '1v1 Swiss + Top 8 Bracket',
        region: 'APAC & EU',
        status: 'Upcoming',
        featured: false,
        schedule: [
          { stage: 'Swiss Rounds 1–5', time: 'Day 1 • 18:00 UTC' },
          { stage: 'Championship Duel', time: 'Day 2 • 20:00 UTC' },
        ],
        createdBy: adminUser?._id,
      },
      {
        name: 'HYPERION NITRO GRAND PRIX',
        slug: 'hyperion-nitro-grand-prix',
        game: 'HYPERION DRIFT X',
        category: 'Racing Games',
        description: 'Time-attack qualifiers and 16-racer anti-gravity circuit finals.',
        banner: '/images/game-racing.jpg',
        startDate: hoursFromNow(162),
        endDate: hoursFromNow(210),
        registrationDeadline: hoursFromNow(140),
        prizePool: '$45,000',
        prizeValue: 45000,
        maxPlayers: 64,
        slotsFilled: 51,
        format: '16-Racer Heats',
        region: 'Global Cross-Play',
        status: 'Upcoming',
        featured: false,
        schedule: [
          { stage: 'Time Trial Seeding', time: 'Day 1 • 20:00 UTC' },
          { stage: 'Final Apex Lap', time: 'Day 2 • 21:00 UTC' },
        ],
        createdBy: adminUser?._id,
      },
      {
        name: 'VELOCITY CYBERBALL PRO SPLIT',
        slug: 'velocity-cyberball-pro-split',
        game: 'VELOCITY CYBERBALL 2099',
        category: 'Sports Games',
        description: 'Live 3v3 zero-gravity arena showdown with top league clubs.',
        banner: '/images/game-sports.jpg',
        startDate: hoursFromNow(-4),
        endDate: hoursFromNow(12),
        registrationDeadline: hoursFromNow(-6),
        prizePool: '$35,000',
        prizeValue: 35000,
        maxPlayers: 32,
        slotsFilled: 32,
        format: '3v3 Pro League',
        region: 'NA / EU',
        status: 'Ongoing',
        featured: false,
        schedule: [
          { stage: 'Semifinals Live', time: 'Today • 18:00 UTC' },
          { stage: 'Finals Broadcast', time: 'Today • 21:00 UTC' },
        ],
        createdBy: adminUser?._id,
      },
      {
        name: 'AETHER NEXUS AUTUMN INVITATIONAL',
        slug: 'aether-nexus-autumn-invitational',
        game: 'AETHER NEXUS COMMAND',
        category: 'Strategy Games',
        description: 'Completed grand strategy invitational crowned our Season 03 Grandmaster.',
        banner: '/images/game-strategy.jpg',
        startDate: hoursFromNow(-120),
        endDate: hoursFromNow(-72),
        registrationDeadline: hoursFromNow(-140),
        prizePool: '$60,000',
        prizeValue: 60000,
        maxPlayers: 64,
        slotsFilled: 64,
        format: '1v1 Best-of-5',
        region: 'Global',
        status: 'Completed',
        featured: false,
        winners: [
          { rank: 1, username: 'SYNTH_WRAITH', teamName: 'Zero Latency', prize: '$32,000' },
          { rank: 2, username: 'VALKYRIE_9', teamName: 'Aether Queens', prize: '$18,000' },
          { rank: 3, username: 'ZERO_K41', teamName: 'Obsidian Vipers', prize: '$10,000' },
        ],
        createdBy: adminUser?._id,
      },
    ]);
    console.log('[SEED] Tournaments initialized.');
  }

  // 5. Seed Leaderboard across weekly, monthly, all-time
  const lbCount = await Leaderboard.countDocuments();
  if (lbCount === 0) {
    const basePlayers = [
      { username: 'ZERO_K41', tag: 'APEX', team: 'Obsidian Vipers', game: 'NEO-STRIKE: ZERO', country: 'JP', user: samplePlayer._id },
      { username: 'VALKYRIE_9', tag: 'NOVA', team: 'Aether Queens', game: 'SHADOW PROTOCOL: RONIN', country: 'KR' },
      { username: 'TITAN_V', tag: 'IRON', team: 'Kronos Syndicate', game: 'NEO-STRIKE: ZERO', country: 'DE' },
      { username: 'NYX_PHANTOM', tag: 'VOID', team: 'Neon Specters', game: 'HYPERION DRIFT X', country: 'US' },
      { username: 'KAEL_SURGE', tag: 'VOLT', team: 'Pulse Brigade', game: 'VELOCITY CYBERBALL 2099', country: 'IN' },
      { username: 'SYNTH_WRAITH', tag: 'CYBR', team: 'Zero Latency', game: 'AETHER NEXUS COMMAND', country: 'GB' },
      { username: 'ORION_BLAZE', tag: 'STAR', team: 'Hyperion Guild', game: 'ASTRAL RIFT ODYSSEY', country: 'CA' },
      { username: 'ECHO_DRIFT', tag: 'DRFT', team: 'Apex Velocity', game: 'HYPERION DRIFT X', country: 'BR' },
    ];

    const records = [];
    const multipliers = {
      weekly: [3490, 3180, 2945, 2710, 2580, 2430, 2295, 2140],
      monthly: [14390, 14820, 12640, 11890, 13210, 11020, 10450, 9820],
      'all-time': [48900, 47250, 44100, 41800, 43600, 39400, 36950, 34200],
    };
    const winsMap = {
      weekly: [27, 24, 21, 19, 18, 16, 15, 14],
      monthly: [102, 108, 88, 83, 94, 77, 71, 66],
      'all-time': [384, 372, 341, 319, 336, 298, 275, 260],
    };

    for (const period of ['weekly', 'monthly', 'all-time']) {
      basePlayers.forEach((p, i) => {
        const wins = winsMap[period][i];
        records.push({
          ...p,
          period,
          points: multipliers[period][i],
          wins,
          matches: wins + Math.max(4, Math.round(wins * 0.2)),
          avatar: buildSvgAvatar(p.username, i % 2 === 0 ? '11111f' : '16162a'),
        });
      });
    }

    await Leaderboard.insertMany(records);
    await recalculateRanksForPeriod('weekly');
    await recalculateRanksForPeriod('monthly');
    await recalculateRanksForPeriod('all-time');
    console.log('[SEED] Leaderboard initialized.');
  }

  // 6. Seed Community Posts
  const postCount = await CommunityPost.countDocuments();
  if (postCount === 0 && samplePlayer) {
    await CommunityPost.insertMany([
      {
        author: samplePlayer._id,
        title: 'LFG: 2 Flex Operatives for Cyber Clash Qualifiers (APAC)',
        content:
          'Obsidian Vipers academy squad is scrimming tonight at 20:00 UTC on Tokyo 128-tick nodes. Looking for disciplined entry & controller mains with Apex+ MMR.',
        category: 'LFG',
        game: 'NEO-STRIKE: ZERO',
        likesCount: 18,
      },
      {
        author: samplePlayer._id,
        title: 'Season 04 Neo-Strike Recoil & Economy Breakdown',
        content:
          'After 30 scrim maps on patch 4.2, double-smokes on B-site open huge mid-round split timings. Sharing our squad playbook for teams entering the weekend bracket.',
        category: 'Strategy',
        game: 'NEO-STRIKE: ZERO',
        likesCount: 34,
      },
    ]);
    console.log('[SEED] Community posts initialized.');
  }
}
