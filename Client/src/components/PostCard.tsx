import React, { useState } from 'react';
import Avatar from './Avatar.tsx';
import SendBox from './SendBox.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';
import type { Post } from '../types.ts';

const REPORT_REASONS = ['Offensive content', 'Spam', 'Harassment'];

const PostCard = ({ post }: { post: Post }) => {
  const { userById, votePost, addComment, reports, reportPost } = useStore();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const isReported = reports.some((r) => r.postId === post.id && r.reporter === ME);
  const author = userById(post.author);

  return (
    <article className="card stack">
      <div className="row">
        <Avatar icon={author?.avatar ?? ''} />
        <strong>{author?.username}</strong>
      </div>
      <div className="picture" style={{ '--hue': post.hue } as React.CSSProperties} role="img" aria-label="Post picture">
        {post.art}
      </div>
      <p>{post.text}</p>
      <div className="row">
        <button className={post.vote === 1 ? '' : 'ghost'} aria-pressed={post.vote === 1} onClick={() => votePost(post.id, 1)}>
          👍 {post.likes + (post.vote === 1 ? 1 : 0)}
        </button>
        <button className={post.vote === -1 ? '' : 'ghost'} aria-pressed={post.vote === -1} onClick={() => votePost(post.id, -1)}>
          👎 {post.dislikes + (post.vote === -1 ? 1 : 0)}
        </button>
        <button className="link" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          💬 {isOpen ? 'Hide' : 'Show'} comments ({post.comments.length})
        </button>
        {post.author !== ME && (
          <select aria-label="Report post" value="" disabled={isReported} onChange={(e) => reportPost(post.id, e.target.value)}>
            <option value="">{isReported ? 'Reported' : '🚩 Report…'}</option>
            {REPORT_REASONS.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
          </select>
        )}
      </div>
      {isOpen && (
        <>
          {post.comments.map((c) => (
            <p key={c.id}><strong>{userById(c.author)?.username}:</strong> {c.text}</p>
          ))}
          <SendBox placeholder="Add a comment" label="Comment" onSend={(text) => addComment(post.id, text)} />
        </>
      )}
    </article>
  );
};

export default PostCard;
