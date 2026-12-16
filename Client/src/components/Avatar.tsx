interface AvatarProps {
  icon: string;
  size?: 'md' | 'lg' | 'xl';
}

const Avatar = ({ icon, size = 'md' }: AvatarProps) => <span className={`avatar ${size}`}>{icon}</span>;

export default Avatar;
