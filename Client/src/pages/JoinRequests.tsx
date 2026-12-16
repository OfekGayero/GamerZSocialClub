import { Link, Navigate } from 'react-router-dom';
import NotFound from './NotFound.tsx';
import Empty from '../components/Empty.tsx';
import JoinRequestCard from '../components/JoinRequestCard.tsx';
import { useGroup } from '../hooks/useGroup.ts';
import { ME } from '../data/mock.ts';

const JoinRequests = () => {
  const group = useGroup();
  if (!group) return <NotFound />;
  if (group.leader !== ME) return <Navigate to="/groups" replace />;

  return (
    <>
      <Link to={`/groups/${group.id}`}>← {group.name}</Link>
      <h1>Join requests</h1>
      {group.requests.length === 0 && <Empty>No pending requests.</Empty>}
      {group.requests.map((id) => <JoinRequestCard key={id} group={group} userId={id} />)}
    </>
  );
};

export default JoinRequests;
