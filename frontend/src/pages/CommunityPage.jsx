import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Disc,
  Users,
  Calendar,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Twitch,
  Youtube,
  Twitter,
  Send,
  Heart,
  MessageSquare,
  Flag,
  Trash2,
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import {
  addPostCommentApi,
  createCommunityPostApi,
  deletePostApi,
  fetchCommunityData,
  fetchCommunityPostsApi,
  fetchPostCommentsApi,
  reportPostApi,
  toggleLikePostApi,
} from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const POST_CATEGORIES = ['All', 'General', 'LFG', 'Highlights', 'Strategy', 'Tournament'];

export default function CommunityPage() {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [events, setEvents] = useState([]);
  const [highlights, setHighlights] = useState([]);
  const [posts, setPosts] = useState([]);
  const [postCategory, setPostCategory] = useState('All');
  const [postForm, setPostForm] = useState({ title: '', content: '', category: 'LFG' });
  const [publishing, setPublishing] = useState(false);

  const [expandedPostId, setExpandedPostId] = useState(null);
  const [commentsByPost, setCommentsByPost] = useState({});
  const [commentText, setCommentText] = useState('');

  const [rsvpedIds, setRsvpedIds] = useState([]);
  const [joinedHub, setJoinedHub] = useState(false);
  const [squadTag, setSquadTag] = useState('');

  const discordUrl = import.meta.env.VITE_DISCORD_INVITE_URL || 'https://discord.gg/anjavash';

  const loadPosts = async (cat = postCategory) => {
    try {
      const res = await fetchCommunityPostsApi({ category: cat });
      setPosts(res.posts || []);
    } catch {
      // Keep current posts if offline
    }
  };

  useEffect(() => {
    fetchCommunityData().then((res) => {
      setEvents(res.events);
      setHighlights(res.highlights);
    });
  }, []);

  useEffect(() => {
    loadPosts(postCategory);
  }, [postCategory]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!user) {
      addToast({ type: 'info', title: 'Login Required', message: 'Sign in to publish posts.' });
      return;
    }
    if (!postForm.title.trim() || !postForm.content.trim()) {
      addToast({ type: 'error', title: 'Missing Fields', message: 'Enter title and content.' });
      return;
    }
    setPublishing(true);
    try {
      await createCommunityPostApi(postForm);
      addToast({ type: 'success', title: 'Post Published', message: 'Shared with the community.' });
      setPostForm({ title: '', content: '', category: 'LFG' });
      loadPosts(postCategory);
    } catch (err) {
      addToast({ type: 'error', title: 'Publish Failed', message: err.message });
    } finally {
      setPublishing(false);
    }
  };

  const handleLike = async (postId) => {
    if (!user) {
      addToast({ type: 'info', title: 'Login Required', message: 'Sign in to like posts.' });
      return;
    }
    try {
      const res = await toggleLikePostApi(postId);
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, likesCount: res.likesCount } : p))
      );
    } catch (err) {
      addToast({ type: 'error', title: 'Action Failed', message: err.message });
    }
  };

  const handleReport = async (postId) => {
    if (!user) {
      addToast({ type: 'info', title: 'Login Required', message: 'Sign in to report posts.' });
      return;
    }
    try {
      await reportPostApi(postId, 'Flagged by community member');
      addToast({
        type: 'info',
        title: 'Post Reported',
        message: 'Moderators have been notified for review.',
      });
    } catch (err) {
      addToast({ type: 'error', title: 'Report Failed', message: err.message });
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await deletePostApi(postId);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
      addToast({ type: 'info', title: 'Post Deleted', message: 'Your post was removed.' });
    } catch (err) {
      addToast({ type: 'error', title: 'Delete Failed', message: err.message });
    }
  };

  const toggleComments = async (postId) => {
    if (expandedPostId === postId) {
      setExpandedPostId(null);
      return;
    }
    setExpandedPostId(postId);
    try {
      const res = await fetchPostCommentsApi(postId);
      setCommentsByPost((prev) => ({ ...prev, [postId]: res.comments || [] }));
    } catch {
      // Ignore error
    }
  };

  const handleAddComment = async (e, postId) => {
    e.preventDefault();
    if (!user) {
      addToast({ type: 'info', title: 'Login Required', message: 'Sign in to comment.' });
      return;
    }
    if (!commentText.trim()) return;
    try {
      const res = await addPostCommentApi(postId, commentText.trim());
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), res.comment],
      }));
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, commentsCount: (p.commentsCount || 0) + 1 } : p))
      );
      setCommentText('');
    } catch (err) {
      addToast({ type: 'error', title: 'Comment Failed', message: err.message });
    }
  };

  const handleRsvp = (event) => {
    if (rsvpedIds.includes(event.id)) return;
    setRsvpedIds((prev) => [...prev, event.id]);
    addToast({
      type: 'success',
      title: 'Event RSVP Confirmed',
      message: `You are booked for "${event.title}". Reminders active.`,
    });
  };

  const handleJoinNow = (e) => {
    e.preventDefault();
    if (squadTag.trim().length < 2) {
      addToast({
        type: 'error',
        title: 'Gamer Tag Required',
        message: 'Enter your gamer tag or Discord handle to join the hub.',
      });
      return;
    }
    setJoinedHub(true);
    addToast({
      type: 'success',
      title: 'Welcome to ANJAVASH Community!',
      message: `${squadTag.trim()} added to the LFG & Scrims roster.`,
    });
    setSquadTag('');
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Community Banner */}
        <section className="glass-card rounded-3xl p-8 sm:p-12 border-[#9B5CFF]/40 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#9B5CFF]/25 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#38D9FF]/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38D9FF]">
                <Users className="w-4 h-4" />
                Warrior Headquarters
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white leading-tight">
                JOIN THE ANJAVASH <span className="neon-text-gradient">GAMING COMMUNITY</span>
              </h1>
              <p className="text-[#A4ACC4] text-base leading-relaxed">
                Unite with ranked teammates, organize daily scrims, dissect pro-level VOD reviews,
                and unlock community-exclusive drops inside our global gaming network.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a href={discordUrl} target="_blank" rel="noreferrer" className="btn-cyber-primary">
                  <Disc className="w-5 h-5" />
                  Join Discord Server
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a href="#community-feed" className="btn-cyber-outline">
                  Join Now
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#080812]/80 border border-[#38D9FF]/30">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#38D9FF]">
                  <AnimatedCounter target={154000} suffix="+" />
                </div>
                <div className="text-xs font-mono uppercase text-[#A4ACC4] mt-1">
                  Discord Members
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#080812]/80 border border-[#9B5CFF]/30">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#9B5CFF]">
                  <AnimatedCounter target={4290} />
                </div>
                <div className="text-xs font-mono uppercase text-[#A4ACC4] mt-1">
                  In Voice Comms Now
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#080812]/80 border border-white/10">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  <AnimatedCounter target={180} suffix="+" />
                </div>
                <div className="text-xs font-mono uppercase text-[#A4ACC4] mt-1">Daily Scrims</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#080812]/80 border border-white/10">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#38D9FF]">
                  <AnimatedCounter target={64} />
                </div>
                <div className="text-xs font-mono uppercase text-[#A4ACC4] mt-1">
                  Partnered Clans
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Community Feed (Backend Connected) */}
        <section id="community-feed" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                Arena <span className="text-[#38D9FF]">Community Feed</span>
              </h2>
              <p className="text-sm text-[#A4ACC4] mt-1">
                Post LFG requests, strategy breakdowns, and tournament clips.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {POST_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPostCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl font-display text-xs uppercase transition-all ${
                    postCategory === cat
                      ? 'bg-[#38D9FF] text-[#080812] font-bold'
                      : 'bg-[#11111F] border border-white/10 text-[#A4ACC4] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Create Post Box */}
            <div className="lg:col-span-4 glass-card rounded-2xl p-6 h-fit space-y-4">
              <h3 className="font-display text-lg font-bold text-white uppercase">
                Publish a Post
              </h3>
              {!user ? (
                <div className="space-y-3 text-sm text-[#A4ACC4]">
                  <p>Sign in to publish posts, like threads, and comment with teammates.</p>
                  <Link to="/login" className="btn-cyber-primary w-full !py-2.5 !text-xs">
                    Sign In to Post
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleCreatePost} className="space-y-3">
                  <input
                    type="text"
                    value={postForm.title}
                    onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                    placeholder="Post headline..."
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#38D9FF]"
                  />
                  <select
                    value={postForm.category}
                    onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white"
                  >
                    {POST_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <textarea
                    rows={4}
                    value={postForm.content}
                    onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                    placeholder="Share scrim availability, tactics, or match highlights..."
                    className="w-full rounded-xl bg-[#080812] border border-white/15 px-3.5 py-2.5 text-sm text-white resize-none focus:outline-none focus:border-[#38D9FF]"
                  />
                  <button
                    type="submit"
                    disabled={publishing}
                    className="btn-cyber-primary w-full !py-2.5 !text-xs"
                  >
                    <Send className="w-4 h-4" />
                    {publishing ? 'Publishing...' : 'Post to Feed'}
                  </button>
                </form>
              )}
            </div>

            {/* Posts List */}
            <div className="lg:col-span-8 space-y-4">
              {posts.length === 0 ? (
                <div className="glass-card rounded-2xl p-8 text-center text-[#A4ACC4]">
                  No community posts in this category yet.
                </div>
              ) : (
                posts.map((post) => {
                  const isAuthor =
                    user &&
                    (post.author?._id === user.id ||
                      post.author === user.id ||
                      user.role === 'admin');
                  const comments = commentsByPost[post._id] || [];
                  const isExpanded = expandedPostId === post._id;

                  return (
                    <article key={post._id} className="glass-card rounded-2xl p-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-mono">
                            <span className="text-[#38D9FF] font-bold">
                              {post.author?.username || 'Gladiator'}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#9B5CFF]/20 text-[#9B5CFF]">
                              {post.category}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-white mt-1.5">
                            {post.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleReport(post._id)}
                            title="Report post"
                            className="p-2 rounded-lg text-[#A4ACC4] hover:text-amber-300 hover:bg-white/5"
                          >
                            <Flag className="w-4 h-4" />
                          </button>
                          {isAuthor && (
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post._id)}
                              title="Delete post"
                              className="p-2 rounded-lg text-[#A4ACC4] hover:text-rose-400 hover:bg-white/5"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[#D4DCF0] leading-relaxed">{post.content}</p>

                      <div className="flex items-center gap-4 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => handleLike(post._id)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A4ACC4] hover:text-[#9B5CFF] transition-colors"
                        >
                          <Heart className="w-4 h-4 text-[#9B5CFF]" />
                          {post.likesCount || 0} Likes
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleComments(post._id)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A4ACC4] hover:text-[#38D9FF] transition-colors"
                        >
                          <MessageSquare className="w-4 h-4 text-[#38D9FF]" />
                          {post.commentsCount || 0} Comments
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="pt-3 border-t border-white/10 space-y-3">
                          {comments.map((c) => (
                            <div
                              key={c._id}
                              className="p-3 rounded-xl bg-[#080812]/75 text-xs space-y-1"
                            >
                              <span className="font-mono text-[#38D9FF] font-semibold">
                                {c.author?.username || 'Player'}
                              </span>
                              <p className="text-[#D4DCF0]">{c.content}</p>
                            </div>
                          ))}
                          <form
                            onSubmit={(e) => handleAddComment(e, post._id)}
                            className="flex gap-2"
                          >
                            <input
                              type="text"
                              value={commentText}
                              onChange={(e) => setCommentText(e.target.value)}
                              placeholder="Write a comment..."
                              className="flex-1 rounded-xl bg-[#080812] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#38D9FF]"
                            />
                            <button type="submit" className="btn-cyber-outline !px-4 !py-2 !text-xs">
                              Reply
                            </button>
                          </form>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Gaming Events */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-[#38D9FF]" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
              Community <span className="text-[#38D9FF]">Gaming Events</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => {
              const isBooked = rsvpedIds.includes(event.id);
              return (
                <article
                  key={event.id}
                  className="glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#9B5CFF]/20 border border-[#9B5CFF]/40 text-[11px] font-mono text-[#9B5CFF] uppercase">
                        {event.category}
                      </span>
                      <span className="text-xs font-mono text-[#38D9FF]">{event.participants}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{event.title}</h3>
                    <p className="text-xs font-mono text-[#A4ACC4]">{event.date}</p>
                    <p className="text-sm text-[#A4ACC4] leading-relaxed">{event.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRsvp(event)}
                    disabled={isBooked}
                    className={`w-full py-2.5 rounded-xl font-display text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      isBooked
                        ? 'bg-emerald-500/15 border border-emerald-400/40 text-emerald-300'
                        : 'bg-[#16162A] border border-[#38D9FF]/40 text-[#38D9FF] hover:bg-[#38D9FF] hover:text-[#080812]'
                    }`}
                  >
                    {isBooked ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        RSVP Confirmed
                      </>
                    ) : (
                      'Reserve Spot'
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Player Highlights */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#9B5CFF]" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
              Player <span className="text-[#9B5CFF]">Highlights</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <div key={item.id} className="glass-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.avatar}
                    alt={item.player}
                    className="w-12 h-12 rounded-xl bg-[#080812] border border-[#38D9FF]/40 p-0.5"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">{item.player}</h3>
                    <p className="text-xs font-mono text-[#38D9FF]">{item.game}</p>
                  </div>
                </div>
                <p className="font-display text-base text-white leading-snug">{item.title}</p>
                <div className="inline-block px-3 py-1 rounded-lg bg-[#9B5CFF]/15 border border-[#9B5CFF]/35 text-xs font-mono text-[#9B5CFF]">
                  {item.metric}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Join Form & Social Channels */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Quick Squad Onboarding
            </h3>
            <p className="text-sm text-[#A4ACC4]">
              Enter your gamer tag or Discord handle to receive instant scrim invites and community
              role assignment.
            </p>
            <form onSubmit={handleJoinNow} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={squadTag}
                onChange={(e) => setSquadTag(e.target.value)}
                placeholder="Enter Gamer Tag (e.g. CYBER_WOLF#99)"
                className="flex-1 rounded-xl bg-[#080812] border border-[#9B5CFF]/35 px-4 py-3 text-sm text-white placeholder-[#A4ACC4]/60 focus:outline-none focus:border-[#38D9FF]"
              />
              <button type="submit" className="btn-cyber-primary shrink-0">
                <Send className="w-4 h-4" />
                {joinedHub ? 'Joined!' : 'Join Now'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 glass-card rounded-3xl p-8 flex flex-col justify-between gap-5">
            <div>
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Official Social Channels
              </h3>
              <p className="text-sm text-[#A4ACC4] mt-1">
                Follow live tournament streams, patch notes, and highlight reels.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={discordUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#080812] border border-[#9B5CFF]/35 text-sm text-white hover:border-[#38D9FF] transition-colors"
              >
                <Disc className="w-4 h-4 text-[#9B5CFF]" />
                Discord
              </a>
              <a
                href="https://twitch.tv"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#080812] border border-[#9B5CFF]/35 text-sm text-white hover:border-[#38D9FF] transition-colors"
              >
                <Twitch className="w-4 h-4 text-[#9B5CFF]" />
                Twitch Live
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#080812] border border-[#38D9FF]/35 text-sm text-white hover:border-[#9B5CFF] transition-colors"
              >
                <Youtube className="w-4 h-4 text-[#38D9FF]" />
                YouTube
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#080812] border border-white/15 text-sm text-white hover:border-[#38D9FF] transition-colors"
              >
                <Twitter className="w-4 h-4 text-[#38D9FF]" />
                X / Twitter
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
