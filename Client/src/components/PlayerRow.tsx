import React from 'react';
import { Link } from 'react-router-dom';
import Avatar from './Avatar.tsx';
import Badges from './Badges.tsx';
import { useStore } from '../hooks/useStore.ts';

interface PlayerRowProps {
  playerId: string;
  to?: string;
  subtitle?: string;
  children?: React.ReactNode; // action buttons
}

const PlayerRow = ({ playerId, to, subtitle, children }: PlayerRowProps) => {
  const { userById } = useStore();
  const player = userById(playerId);
  if (!player) return null;

  const identity = (
    <>
      <Avatar icon={player.avatar} />
      <span className="grow">
        <strong>{player.username}</strong>
        <small>{player.lastOnline}</small>
        {subtitle && <small className="clip">{subtitle}</small>}
      </span>
      <span className="side">
        <Badges items={player.platforms} />
        <small>🎮 {player.recentGame}</small>
      </span>
    </>
  );

  return (
    <div className="card row">
      {to ? <Link to={to} className="row grow plain">{identity}</Link> : <div className="row grow">{identity}</div>}
      {children && <span className="actions">{children}</span>}
    </div>
  );
};

export default PlayerRow;
