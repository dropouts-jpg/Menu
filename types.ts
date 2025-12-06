export enum Category {
  STARTERS = 'Starters',
  MAINS = 'Mains',
  SUSHI = 'Sushi',
  DESSERTS = 'Desserts',
  COCKTAILS = 'Cocktails',
  WINE = 'Wine'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  calories?: number;
  tags: string[]; // e.g., 'Spicy', 'Vegan', 'GF'
  popular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}