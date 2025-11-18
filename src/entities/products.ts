export interface IProduct {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
}

export const hoodies: IProduct[] = [
  { id: 1, name: 'Худи с принтом', price: 999, oldPrice: 1199, image: 'https://via.placeholder.com/300x300.png?text=Hoodie+1' },
  { id: 2, name: 'Базовое худи', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Hoodie+2' },
  { id: 3, name: 'Худи оверсайз', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Hoodie+3' },
  { id: 4, name: 'Черное худи', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Hoodie+4' },
  { id: 5, name: 'Серое худи', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Hoodie+5' },
  { id: 6, name: 'Худи с капюшоном', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Hoodie+6' },
];

export const shorts: IProduct[] = [
  { id: 7, name: 'Широкие шорты', price: 999, oldPrice: 1100, image: 'https://via.placeholder.com/300x300.png?text=Shorts+1' },
  { id: 8, name: 'Спортивные шорты', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Shorts+2' },
  { id: 9, name: 'Джинсовые шорты', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Shorts+3' },
  { id: 10, name: 'Базовые шорты', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Shorts+4' },
  { id: 11, name: 'Черные шорты', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Shorts+5' },
  { id: 12, name: 'Бежевые шорты', price: 1199, image: 'https://via.placeholder.com/300x300.png?text=Shorts+6' },
];