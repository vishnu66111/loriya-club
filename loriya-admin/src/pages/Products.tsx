import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getSupabase } from '../lib/supabase'
import type { Product } from '../lib/types'

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    const { data, error: err } = await getSupabase()
      .from('products')
      .select('*')
      .order('id', { ascending: true })
    if (err) setError(err.message)
    else setProducts((data as Product[]) || [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleDelete(id: number) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    const { error: err } = await getSupabase().from('products').delete().eq('id', id)
    if (err) alert(err.message)
    else load()
  }

  return (
    <div>
      <header className="page-header row">
        <div>
          <h1>Products</h1>
          <p>Add, edit, or remove catalog items</p>
        </div>
        <Link to="/products/new" className="btn btn-primary">
          Add product
        </Link>
      </header>

      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <p className="page-muted">Loading products…</p>
      ) : (
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>New</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>
                    <span className="product-emoji">{p.emoji}</span> {p.name}
                  </td>
                  <td>{p.category}</td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>{p.is_new ? 'Yes' : '—'}</td>
                  <td className="table-actions">
                    <button type="button" onClick={() => navigate(`/products/${p.id}`)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => handleDelete(p.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
