import { getInitials } from '@/utils/formatters';

interface AvatarProps {
  name: string;
  initialsOverride?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ name, initialsOverride, size = 'md' }: AvatarProps) {
  const dimension = size === 'sm' ? 34 : size === 'lg' ? 52 : 40;
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 16 : 14;

  return (
    <div
      className="avatar-circle"
      style={{ width: dimension, height: dimension, fontSize }}
      aria-hidden="true"
    >
      {initialsOverride ?? getInitials(name)}
    </div>
  );
}
