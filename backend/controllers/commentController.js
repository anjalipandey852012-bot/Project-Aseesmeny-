import Comment from '../models/Comment.js';
import CommunityPost from '../models/CommunityPost.js';
import { createNotification } from '../services/notificationService.js';

export async function getCommentsByPost(req, res, next) {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username fullName avatar role')
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (err) {
    return next(err);
  }
}

export async function addComment(req, res, next) {
  try {
    const { content } = req.body;
    const { postId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Comment content is required.' });
    }

    const post = await CommunityPost.findById(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const comment = await Comment.create({
      post: postId,
      author: req.user._id,
      content: content.trim(),
    });

    post.commentsCount += 1;
    await post.save();

    if (post.author.toString() !== req.user._id.toString()) {
      await createNotification({
        userId: post.author,
        title: 'New Comment on Your Post',
        message: `${req.user.username} commented on "${post.title}".`,
        type: 'community',
        link: '/community',
      });
    }

    const populated = await comment.populate('author', 'username fullName avatar role');
    return res.status(201).json({
      success: true,
      message: 'Comment added.',
      comment: populated,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteComment(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found.' });
    }

    const isOwner = comment.author.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment.',
      });
    }

    await CommunityPost.findByIdAndUpdate(comment.post, { $inc: { commentsCount: -1 } });
    await comment.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Comment deleted.',
    });
  } catch (err) {
    return next(err);
  }
}
