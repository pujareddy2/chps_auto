export type PageId = 'home' | 'about' | 'privacy';

export interface StatItem {
  id: string;
  title: string;
  count: string;
  iconName: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  badge: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
  specialty: string;
}

export interface MissionCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentColor: string;
}
