import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  name: string;
  description: string;
  material: string;
  price: number;
  category: string;
  sub_category: string;
  image_url: string;
  in_stock: boolean;
  created_at?: string;
}

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    throw error;
  }

  return data || [];
}

export async function getCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from('products')
    .select('category')
    .order('category');

  if (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }

  const uniqueCategories = [...new Set(data?.map(p => p.category) || [])];
  return uniqueCategories;
}

export async function getSubCategories(category?: string): Promise<string[]> {
  let query = supabase.from('products').select('sub_category');

  if (category && category !== 'All') {
    query = query.eq('category', category);
  }

  const { data, error } = await query.order('sub_category');

  if (error) {
    console.error('Error fetching sub-categories:', error);
    throw error;
  }

  const uniqueSubCategories = [...new Set(data?.map(p => p.sub_category).filter(Boolean) || [])];
  return uniqueSubCategories;
}

export async function searchProducts(searchTerm: string, category?: string, subCategory?: string): Promise<Product[]> {
  let query = supabase.from('products').select('*');

  if (searchTerm) {
    query = query.or(`name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,material.ilike.%${searchTerm}%`);
  }

  if (category && category !== 'All') {
    query = query.eq('category', category);
  }

  if (subCategory && subCategory !== 'All') {
    query = query.eq('sub_category', subCategory);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) {
    console.error('Error searching products:', error);
    throw error;
  }

  return data || [];
}
