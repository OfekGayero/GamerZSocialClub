import { useState } from 'react';
import Avatar from '../components/Avatar.tsx';
import Badges from '../components/Badges.tsx';
import InfoList from '../components/InfoList.tsx';
import ProfileForm from '../components/ProfileForm.tsx';
import { useStore } from '../hooks/useStore.ts';
import { LEVELS } from '../data/mock.ts';
import { averageRating } from '../utils/matchScore.ts';

const MyProfile = () => {
  const { me } = useStore();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const rating = averageRating(me);

  return (
    <>
      <h1>Gamer Info</h1>
      {isEditing ? (
        <ProfileForm initialData={me} onDone={() => setIsEditing(false)} />
      ) : (
        <>
          <div className="card row">
            <Avatar icon={me.avatar} size="xl" />
            <div className="grow">
              <h2>{me.username}</h2>
              <p>{me.description}</p>
              <small>🎮 Most recent: {me.recentGame || 'None'} · ⭐ {rating ? rating.toFixed(1) : 'No ratings'}</small>
              <Badges items={[...me.platforms, ...me.languages]} />
            </div>
            <button onClick={() => setIsEditing(true)}>Edit profile</button>
          </div>
          <InfoList title="Games played" items={me.games.map((g) => `${g.name} (${LEVELS[g.level - 1]})`)} />
          <InfoList title="Active hours" items={me.hours} />
          <InfoList title="Achievements" items={me.achievements} />
          <InfoList title="Challenges" items={me.challenges} />
        </>
      )}
    </>
  );
};

export default MyProfile;
