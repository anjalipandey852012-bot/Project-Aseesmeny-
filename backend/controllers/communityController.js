import CommunityPost from '../models/CommunityPost.js';
import Comment from '../models/Comment.js';

export async function getPosts(req, res, next) {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { content: regex }, { game: regex }];
    }

    const posts = await CommunityPost.find(filter)
      .populate('author', 'username fullName avatar role')
      .sort({ isPinned: -1, createdAt: -1 })
      .limit(50);

    return res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (err) {
    return next(err);
  }
}

export async function createPost(req, res, next) {
  try {
    const { title, content, category, game } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Post title and content are required.',
      });
    }

    const post = await CommunityPost.create({
      author: req.user._id,
      title: title.trim(),
      content: content.trim(),
      category: category || 'General',
      game: game || 'All Games',
    });

    const populated = await post.populate('author', 'username fullName avatar role');

    req.user.recentActivity.unshift({
      action: 'Community Post',
      detail: `Published "${title.trim()}"`,
    });
    req.user.recentActivity = req.user.recentActivity.slice(0, 15);
    await req.user.save();

    return res.status(201).json({
      success: true,
      message: 'Community post published.',
      post: populated,
    });
  } catch (err) {
    return next(err);
  }
}

export async function toggleLikePost(req, res, next) {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const userIdStr = req.user._id.toString();
    const alreadyLiked = post.likes.some((id) => id.toString() === userIdStr);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userIdStr);
      post.likesCount = Math.max(0, post.likesCount - 1);
    } else {
      post.likes.push(req.user._id);
      post.likesCount += 1;
    }

    await post.save();
    return res.status(200).json({
      success: true,
      liked: !alreadyLiked,
      likesCount: post.likesCount,
      post,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deletePost(req, res, next) {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const isOwner = post.author.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own posts.',
      });
    }

    await Comment.deleteMany({ post: post._id });
    await post.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Post deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
}

export async function reportPost(req, res, next) {
  try {
    const { reason } = req.body;
    const post = await CommunityPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const alreadyReported = post.reports.some(
      (r) => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReported) {
      return res.status(409).json({
        success: false,
        message: 'You have already reported this post.',
      });
    }

    post.reports.push({
      user: req.user._id,
      reason: (reason || 'Inappropriate content').trim(),
    });
    post.isFlagged = true;
    await post.save();

    return res.status(200).json({
      success: true,
      message: 'Post reported for moderator review.',
    });
  } catch (err) {
    return next(err);
  }
}
