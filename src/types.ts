export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  tags: string[];
  lat: number;
  lng: number;
}

export interface RoomSettings {
  name: string;
  radius: number;
  category: string;
}

export interface UserStats {
  totalSwipes: number;
  likes: number;
  categoryDistribution: Record<string, number>;
}

export interface UserProfile {
  nickname: string;
  restrictions: string[];
  stats: UserStats;
}

export interface TourStop {
  restaurant: Restaurant;
  time?: string; // '12:00 PM'
}

export interface RestaurantGroupStats {
  restaurantId: string;
  likeCount: number;
  restrictedCount: number;
  restrictedReasons: string[];
}

export interface FoodTour {
  title: string;
  stops: TourStop[];
  date: string;
}

export type ViewState = 'HOME' | 'ROOM' | 'SWIPING' | 'RESULTS' | 'PROFILE' | 'LIKED' | 'TOUR_PLANNER' | 'TOUR_SHARE';
