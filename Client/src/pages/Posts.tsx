import { useState } from 'react';
import Empty from '../components/Empty.tsx';
import IconPicker from '../components/IconPicker.tsx';
import PostCard from '../components/PostCard.tsx';
import SendBox from '../components/SendBox.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';

const PICTURES = ['🎮', '🏆', '🔥', '🎯', '💥', '⛏️'];

const Posts = () => {
  const { me, posts, addPost } = useStore();
  const [picture, setPicture] = useState<string>(PICTURES[0]);
  const feed = posts.filter((p) => p.author === ME || me.friends.includes(p.author));

  return (
    <>
      <h1>Posts</h1>
      <div className="card stack">
        <h2>New post</h2>
        <IconPicker icons={PICTURES} selected={picture} onPick={setPicture} />
        <SendBox placeholder="What happened in your game?" label="Post" onSend={(text) => addPost(text, picture)} />
      </div>
      {feed.length === 0 && <Empty>No posts yet.</Empty>}
      {feed.map((p) => <PostCard key={p.id} post={p} />)}
    </>
  );
};

export default Posts;
