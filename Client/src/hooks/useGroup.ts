import { useParams } from 'react-router-dom';
import { useStore } from './useStore.ts';

// The group that matches the :id in the URL, or undefined
export const useGroup = () => {
  const { id } = useParams<{ id: string }>();
  const { groups } = useStore();
  return groups.find((g) => g.id === id);
};
