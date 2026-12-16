import { useState } from 'react';
import { Link } from 'react-router-dom';
import Empty from '../components/Empty.tsx';
import GroupForm from '../components/GroupForm.tsx';
import GroupRow from '../components/GroupRow.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';

const MyGroups = () => {
  const { groups } = useStore();
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const managed = groups.filter((g) => g.leader === ME);
  const joined = groups.filter((g) => g.leader !== ME && g.members.includes(ME));

  return (
    <>
      <h1>Groups</h1>
      <div className="row">
        <Link className="button" to="/browse">Browse groups</Link>
        <button className="ghost" onClick={() => setIsCreating(!isCreating)}>{isCreating ? 'Cancel' : 'Create group'}</button>
      </div>
      {isCreating && <GroupForm onDone={() => setIsCreating(false)} />}
      {managed.length > 0 && <h2>Managed groups</h2>}
      {managed.map((g) => <GroupRow key={g.id} group={g} />)}
      <h2>Member of</h2>
      {joined.length === 0 && <Empty>You have not joined other groups yet.</Empty>}
      {joined.map((g) => <GroupRow key={g.id} group={g} />)}
    </>
  );
};

export default MyGroups;
