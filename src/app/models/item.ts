export interface Item {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  quantity: number;
  category: string;
  expirationDate?: Date;
}
