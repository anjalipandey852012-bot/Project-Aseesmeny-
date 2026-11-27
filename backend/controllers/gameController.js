import Game, { GAME_CATEGORIES } from '../models/Game.js';
import { isValidObjectId, slugify } from '../utils/validators.js';

function formatPlayersCount(count) {
  const num = Number(count) || 0;
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return String(num);
}

export async function getGames(req, res, next) {
  try {
    const { search, category, trending, popular, status } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (trending === 'true') filter.trending = true;
    if (popular === 'true') filter.popular = true;
    if (status) filter.status = status;

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { category: regex }];
    }

    const games = await Game.find(filter).sort({ featured: -1, playerCount: -1, createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: games.length,
      categories: GAME_CATEGORIES,
      games,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getGameById(req, res, next) {
  try {
    const { id } = req.params;
    const game = isValidObjectId(id)
      ? await Game.findById(id)
      : await Game.findOne({ slug: id.toLowerCase() });

    if (!game) {
      return res.status(404).json({ success: false, message: 'Game not found.' });
    }
    return res.status(200).json({ success: true, game });
  } catch (err) {
    return next(err);
  }
}

export async function createGame(req, res, next) {
  try {
    const {
      title,
      name,
      description,
      category,
      image,
      platform,
      status,
      releaseDate,
      playerCount,
      rating,
      mode,
      badge,
      trending,
      popular,
      featured,
    } = req.body;

    const resolvedTitle = (title || name || '').trim();
    if (!resolvedTitle || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Game title, description, and category are required.',
      });
    }

    const countNum = Number(playerCount) || 0;
    const slug = `${slugify(resolvedTitle)}-${Date.now().toString(36).slice(-4)}`;

    const game = await Game.create({
      title: resolvedTitle,
      slug,
      description: description.trim(),
      category,
      image: req.file ? `/uploads/${req.file.filename}` : image || '/images/game-shooter.jpg',
      platform: platform || 'PC / Cross-Play',
      status: status || 'Active',
      releaseDate: releaseDate ? new Date(releaseDate) : new Date(),
      playerCount: countNum,
      players: formatPlayersCount(countNum),
      rating: rating !== undefined ? Number(rating) : 4.8,
      mode: mode || 'Competitive Arena',
      badge: badge || 'NEW RELEASE',
      trending: Boolean(trending),
      popular: Boolean(popular),
      featured: Boolean(featured),
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Game added to ANJAVASH catalog.',
      game,
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateGame(req, res, next) {
  try {
    const { id } = req.params;
    const game = isValidObjectId(id)
      ? await Game.findById(id)
      : await Game.findOne({ slug: id.toLowerCase() });

    if (!game) {
      return res.status(404).json({ success: false, message: 'Game not found.' });
    }

    const allowed = [
      'title',
      'description',
      'category',
      'image',
      'platform',
      'status',
      'releaseDate',
      'rating',
      'mode',
      'badge',
      'trending',
      'popular',
      'featured',
    ];
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        game[key] = req.body[key];
      }
    }
    if (req.body.name && !req.body.title) {
      game.title = req.body.name;
    }
    if (req.body.playerCount !== undefined) {
      game.playerCount = Number(req.body.playerCount) || 0;
      game.players = formatPlayersCount(game.playerCount);
    }
    if (req.file) {
      game.image = `/uploads/${req.file.filename}`;
    }

    await game.save();
    return res.status(200).json({
      success: true,
      message: 'Game updated successfully.',
      game,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteGame(req, res, next) {
  try {
    const { id } = req.params;
    const game = isValidObjectId(id)
      ? await Game.findByIdAndDelete(id)
      : await Game.findOneAndDelete({ slug: id.toLowerCase() });

    if (!game) {
      return res.status(404).json({ success: false, message: 'Game not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Game deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
}
