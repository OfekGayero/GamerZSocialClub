import { useState } from 'react';
import Avatar from '../components/Avatar.tsx';
import Badges from '../components/Badges.tsx';
import GameShelf from '../components/GameShelf.tsx';
import PlayerAchievements from '../components/PlayerAchievements.tsx';
import InfoList from '../components/InfoList.tsx';
import ProfileForm from '../components/ProfileForm.tsx';
import { useStore } from '../hooks/useStore.ts';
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
          <div className="card">
            <h2>Games played</h2>
            <GameShelf games={me.games} />
          </div>
          <InfoList title="Active hours" items={me.hours} />
          <PlayerAchievements player={me} />
          <InfoList title="Challenges" items={me.challenges} />
        </>
      )}
    </>
  );
};

export default MyProfile;
