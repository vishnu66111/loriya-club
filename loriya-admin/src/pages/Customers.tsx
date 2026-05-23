import { useEffect, useState } from 'react'
import { getSupabase } from '../lib/supabase'
import type { Order, Profile } from '../lib/types'

type CustomerRow = Profile & { orderCount: number; totalSpent: number }

export default function Customers() {
  const [customers, setCustomers] = useState<CustomerRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [profilesRes, ordersRes] = await Promise.all([
        getSupabase().from('profiles').select('*').order('created_at', { ascending: false }),
        getSupabase().from('orders').select('customer_email, total'),
      ])

      const profiles = (profilesRes.data as Profile[]) || []
      const orders = (ordersRes.data as Pick<Order, 'customer_email' | 'total'>[]) || []

      const byEmail = new Map<string, { orderCount: number; totalSpent: number }>()
      for (const o of orders) {
        const email = o.customer_email?.toLowerCase()
        if (!email) continue
        const cur = byEmail.get(email) || { orderCount: 0, totalSpent: 0 }
        cur.orderCount += 1
        cur.totalSpent += Number(o.total)
        byEmail.set(email, cur)
      }

      const rows: CustomerRow[] = profiles.map((p) => {
        const stats = byEmail.get((p.email || '').toLowerCase()) || { orderCount: 0, totalSpent: 0 }
        return { ...p, ...stats }
      })

      // Guest checkout emails not in profiles
      for (const [email, stats] of byEmail) {
        if (!profiles.some((p) => p.email?.toLowerCase() === email)) {
          rows.push({
            id: email,
            name: email.split('@')[0],
            email,
            role: 'customer',
            created_at: '',
            orderCount: stats.orderCount,
            totalSpent: stats.totalSpent,
          })
        }
      }

      setCustomers(rows)
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div>
      <header className="page-header">
        <h1>Customers</h1>
        <p>Registered accounts and guest checkout emails</p>
      </header>

      {loading ? (
        <p className="page-muted">Loading customers…</p>
      ) : (
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Orders</th>
                <th>Total spent</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.name || '—'}</td>
                  <td>{c.email}</td>
                  <td>{c.role}</td>
                  <td>{c.orderCount}</td>
                  <td>${c.totalSpent.toFixed(2)}</td>
                  <td>{c.created_at ? new Date(c.created_at).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
