import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSupabase } from '../lib/supabase'
import type { Order, Product } from '../lib/types'

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [pRes, oRes] = await Promise.all([
        getSupabase().from('products').select('id, price'),
        getSupabase().from('orders').select('*').order('created_at', { ascending: false }).limit(8),
      ])
      setProducts((pRes.data as Product[]) || [])
      setOrders((oRes.data as Order[]) || [])
      setLoading(false)
    }
    load()
  }, [])

  const revenue = orders.reduce((sum, o) => sum + Number(o.total), 0)
  const pending = orders.filter((o) => o.status === 'pending').length

  if (loading) return <p className="page-muted">Loading dashboard…</p>

  return (
    <div>
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your Loriya Club store</p>
      </header>

      <div className="stat-grid">
        <div className="stat-card">
          <span>Products</span>
          <strong>{products.length}</strong>
        </div>
        <div className="stat-card">
          <span>Recent orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="stat-card">
          <span>Pending</span>
          <strong>{pending}</strong>
        </div>
        <div className="stat-card">
          <span>Recent revenue</span>
          <strong>${revenue.toFixed(0)}</strong>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Recent orders</h2>
          <Link to="/orders">View all</Link>
        </div>
        {orders.length === 0 ? (
          <p className="page-muted">No orders yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.order_number}</td>
                  <td>{o.customer_name}</td>
                  <td>${Number(o.total).toFixed(2)}</td>
                  <td>
                    <span className={`badge badge-${o.status}`}>{o.status}</span>
                  </td>
                  <td>{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}
