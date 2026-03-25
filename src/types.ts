export interface Product {
  id: string;
  name: string;
  price: number;
  category: "Sneakers" | "Formal" | "Sandals";
  gender: "Men" | "Women" | "Kids";
  image: string;
  description: string;
  sizes: number[];
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: number;
  selectedColor: string;
}
