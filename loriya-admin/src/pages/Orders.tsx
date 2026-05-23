import { Fragment, useEffect, useState } from 'react'
import { getSupabase } from '../lib/supabase'
import type { Order } from '../lib/types'

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    const { data, error } = await getSupabase()
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error) setOrders((data as Order[]) || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function updateStatus(id: string, status: string) {
    const { error } = await getSupabase().from('orders').update({ status }).eq('id', id)
    if (error) alert(error.message)
    else load()
  }

  return (
    <div>
      <header className="page-header">
        <h1>Orders</h1>
        <p>All customer orders from the shop</p>
      </header>

      {loading ? (
        <p className="page-muted">Loading orders…</p>
      ) : orders.length === 0 ? (
        <p className="page-muted">No orders yet.</p>
      ) : (
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <Fragment key={o.id}>
                  <tr key={o.id}>
                    <td>{o.order_number}</td>
                    <td>{o.customer_name}</td>
                    <td>{o.customer_email}</td>
                    <td>${Number(o.total).toFixed(2)}</td>
                    <td>
                      <select
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value)}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{new Date(o.created_at).toLocaleString()}</td>
                    <td>
                      <button type="button" onClick={() => setExpanded(expanded === o.id ? null : o.id)}>
                        {expanded === o.id ? 'Hide' : 'Details'}
                      </button>
                    </td>
                  </tr>
                  {expanded === o.id && (
                    <tr key={`${o.id}-detail`} className="detail-row">
                      <td colSpan={7}>
                        <div className="order-detail">
                          <p>
                            <strong>Phone:</strong> {o.phone || '—'}
                          </p>
                          <p>
                            <strong>Address:</strong> {o.address || '—'}
                          </p>
                          <p>
                            <strong>Payment:</strong> {o.payment || '—'}
                          </p>
                          <ul>
                            {(o.items || []).map((item, i) => (
                              <li key={i}>
                                {item.name} — {item.colour}, {item.size} × {item.qty} — $
                                {item.price * item.qty}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
