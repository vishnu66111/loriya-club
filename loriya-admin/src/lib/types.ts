export type Product = {
  id: number
  name: string
  collection: string | null
  price: number
  category: string | null
  group_name: string | null
  emoji: string | null
  is_new: boolean
  colours: { name: string; hex: string }[]
  sizes: string[]
  unavailable: string[]
  description: string | null
  materials: string | null
  fit: string | null
  image_url: string | null
  created_at?: string
  updated_at?: string
}

export type OrderItem = {
  productId: number
  name: string
  price: number
  size: string
  colour: string
  emoji?: string
  qty: number
}

export type Order = {
  id: string
  order_number: number
  customer_name: string
  customer_email: string
  phone: string | null
  address: string | null
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  payment: string | null
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  user_id: string | null
  created_at: string
}

export type Profile = {
  id: string
  name: string | null
  email: string | null
  role: 'customer' | 'admin'
  created_at: string
}

export type ProductFormData = {
  name: string
  collection: string
  price: number
  category: string
  group_name: string
  emoji: string
  is_new: boolean
  description: string
  materials: string
  fit: string
  image_url: string
  colours: { name: string; hex: string }[]
  sizes: string[]
  unavailable: string[]
}
