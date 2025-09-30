export interface UserData {
  name: string;
  dateOfBirth: string;
}

export interface FlashCardProps {
  icon: string;
  title: string;
  onClick: () => void;
}

export interface LyricCard {
  id: number;
  front: string;
  back: string;
}