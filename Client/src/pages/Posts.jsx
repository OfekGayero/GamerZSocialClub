import { useState } from 'react';
import { useStore } from '../state/store.jsx';
import { ME } from '../data/mock.js';
import { Avatar, Empty, SendBox } from '../components/ui.jsx';

const PICTURES = ['🎮', '🏆', '🔥', '🎯', '💥', '⛏️'];

function Post({ post }) {
  const { userById, votePost, addComment } = useStore();
  const [open, setOpen] = useState(false);
  const author = userById(post.author);

  return (
    <article className="card stack">
      <div className="row">
        <Avatar icon={author.avatar} />
        <strong>{author.username}</strong>
      </div>
      <div className="picture" style={{ '--hue': post.hue }} role="img" aria-label="Post picture">{post.art}</div>
      <p>{post.text}</p>
      <div className="row">
        <button className={post.vote === 1 ? '' : 'ghost'} aria-pressed={post.vote === 1} onClick={() => votePost(post.id, 1)}>👍 {post.likes + (post.vote === 1 ? 1 : 0)}</button>
        <button className={post.vote === -1 ? '' : 'ghost'} aria-pressed={post.vote === -1} onClick={() => votePost(post.id, -1)}>👎 {post.dislikes + (post.vote === -1 ? 1 : 0)}</button>
        <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>💬 {open ? 'Hide' : 'Show'} comments ({post.comments.length})</button>
      </div>
      {open && (
        <>
          {post.comments.map((c) => (
            <p key={c.id}><strong>{userById(c.author).username}:</strong> {c.text}</p>
          ))}
          <SendBox placeholder="Add a comment" label="Comment" onSend={(text) => addComment(post.id, text)} />
        </>
      )}
    </article>
  );
}

export default function Posts() {
  const { me, posts, addPost } = useStore();
  const [picture, setPicture] = useState(PICTURES[0]);
  const feed = posts.filter((p) => p.author === ME || me.friends.includes(p.author));

  return (
    <>
      <h1>Posts</h1>
      <div className="card stack">
        <h2>New post</h2>
        <div>
          {PICTURES.map((p) => (
            <button key={p} className={`pick ${p === picture ? 'on' : ''}`} aria-pressed={p === picture} onClick={() => setPicture(p)}>{p}</button>
          ))}
        </div>
        <SendBox placeholder="What happened in your game?" label="Post" onSend={(text) => addPost(text, picture)} />
      </div>
      {!feed.length && <Empty>No posts yet.</Empty>}
      {feed.map((p) => <Post key={p.id} post={p} />)}
    </>
  );
}
