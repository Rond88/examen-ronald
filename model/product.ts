export interface Product {
  id: number;
  Name: string;
  Description: string;
  Price: number;
  Stock: number;
  Slug: string;
}

export interface ProductsTableProps {
  products: Product[];
  isAdmin: boolean;
}

export interface EditProductFormProps {
  productId: number;
  initialData: {
    Name: string;
    Description: string;
    Slug: string;
    Price: number;
    Stock: number;
  };
}

export interface DeleteProductButtonProps {
  productId: number;
}
