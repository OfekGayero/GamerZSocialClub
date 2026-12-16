import { useState } from 'react';
import Empty from '../components/Empty.tsx';
import { useStore } from '../hooks/useStore.ts';

const ReportedPosts = () => {
  const { reports, posts, userById, deletePost, dismissReport } = useStore();
  const [confirming, setConfirming] = useState<string | null>(null);

  const handleDismiss = (reportId: string) => {
    setConfirming(null);
    dismissReport(reportId);
  };

  return (
    <>
      <h1>Reported Posts</h1>
      {reports.length === 0 && <Empty>No open reports.</Empty>}
      {reports.map((r) => {
        const post = posts.find((p) => p.id === r.postId);
        if (!post) return null;
        return (
          <div key={r.id} className="card stack">
            <strong>{userById(post.author)?.username}: {post.text}</strong>
            <small>Reported by {userById(r.reporter)?.username} · Reason: {r.reason}</small>
            <div className="row">
              {confirming === r.id ? (
                <button className="danger" onClick={() => deletePost(post.id)}>Confirm delete</button>
              ) : (
                <button className="danger" onClick={() => setConfirming(r.id)}>Delete post</button>
              )}
              <button className="ghost" onClick={() => handleDismiss(r.id)}>Dismiss report</button>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ReportedPosts;
