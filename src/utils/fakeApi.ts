// Fake API for keyboard e-commerce
import bannersData from "../mocks/banners.json";
import categoriesData from "../mocks/categories.json";
import productsData from "../mocks/products.json";

// Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  images: string[];
  thumbnail: string;
  variants: ProductVariant[];
  specifications: Record<string, string>;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  productCount: number;
  isActive: boolean;
  sortOrder: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  backgroundColor: string;
  textColor: string;
  buttonText: string;
  buttonColor: string;
  buttonTextColor: string;
  link: string;
  isActive: boolean;
  sortOrder: number;
}

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Products API
export const getMockProducts = async (options?: {
  categoryId?: string;
  search?: string;
  featured?: boolean;
  new?: boolean;
  limit?: number;
  offset?: number;
}): Promise<{ data: Product[]; total: number }> => {
  await delay(500); // Simulate network delay

  try {
    let filteredProducts = [...productsData] as unknown as Product[];

    // Filter by category
    if (options?.categoryId) {
      filteredProducts = filteredProducts.filter((p) => p.categoryId === options.categoryId);
    }

    // Filter by search
    if (options?.search) {
      const searchLower = options.search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.tags.some((tag) => tag.toLowerCase().includes(searchLower)),
      );
    }

    // Filter by featured
    if (options?.featured) {
      filteredProducts = filteredProducts.filter((p) => p.isFeatured);
    }

    // Filter by new
    if (options?.new) {
      filteredProducts = filteredProducts.filter((p) => p.isNew);
    }

    const total = filteredProducts.length;

    // Apply pagination
    if (options?.limit || options?.offset) {
      const offset = options.offset || 0;
      const limit = options.limit || filteredProducts.length;
      filteredProducts = filteredProducts.slice(offset, offset + limit);
    }

    return { data: filteredProducts, total };
  } catch (error) {
    console.error("Error in getMockProducts:", error);
    return { data: [], total: 0 };
  }
};

export const getMockProductById = async (id: string): Promise<Product | null> => {
  await delay(300);
  const product = (productsData as unknown as Product[]).find((p) => p.id === id);
  return product || null;
};

export const getMockProductBySlug = async (slug: string): Promise<Product | null> => {
  await delay(300);
  const product = (productsData as unknown as Product[]).find((p) => p.slug === slug);
  return product || null;
};

// Categories API
export const getMockCategories = async (): Promise<Category[]> => {
  await delay(300);
  return categoriesData as Category[];
};

export const getMockCategoryById = async (id: string): Promise<Category | null> => {
  await delay(300);
  const category = (categoriesData as Category[]).find((c) => c.id === id);
  return category || null;
};

// Banners API
export const getMockBanners = async (): Promise<Banner[]> => {
  await delay(300);
  return bannersData as Banner[];
};

// Search API
export const searchMockProducts = async (query: string): Promise<Product[]> => {
  await delay(500);
  const searchLower = query.toLowerCase();
  return (productsData as unknown as Product[]).filter(
    (product) =>
      product.name.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower) ||
      product.tags.some((tag) => tag.toLowerCase().includes(searchLower)),
  );
};

// Featured products
export const getMockFeaturedProducts = async (limit: number = 6): Promise<Product[]> => {
  await delay(300);
  return (productsData as unknown as Product[]).filter((p) => p.isFeatured).slice(0, limit);
};

// New products
export const getMockNewProducts = async (limit: number = 6): Promise<Product[]> => {
  await delay(300);
  return (productsData as unknown as Product[]).filter((p) => p.isNew).slice(0, limit);
};

// Related products
export const getMockRelatedProducts = async (productId: string, limit: number = 4): Promise<Product[]> => {
  await delay(300);
  const currentProduct = (productsData as unknown as Product[]).find((p) => p.id === productId);
  if (!currentProduct) return [];

  return (productsData as unknown as Product[])
    .filter((p) => p.id !== productId && p.categoryId === currentProduct.categoryId)
    .slice(0, limit);
};
