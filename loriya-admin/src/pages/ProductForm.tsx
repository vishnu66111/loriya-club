import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getSupabase } from '../lib/supabase'
import type { Product, ProductFormData } from '../lib/types'

const emptyForm: ProductFormData = {
  name: '',
  collection: 'SS26',
  price: 0,
  category: 'shirts',
  group_name: 'tops',
  emoji: '👕',
  is_new: false,
  description: '',
  materials: '',
  fit: '',
  image_url: '',
  colours: [{ name: 'Black', hex: '#1a1a1a' }],
  sizes: ['S', 'M', 'L', 'XL'],
  unavailable: [],
}

const CATEGORIES = [
  'shirts', 'tshirts', 'hoodies', 'sweatshirts', 'knitwear', 'jackets', 'coats',
  'jeans', 'trousers', 'shorts', 'caps', 'bags',
]

export default function ProductForm() {
  const { id } = useParams()
  const isNew = id === 'new'
  const navigate = useNavigate()
  const [form, setForm] = useState<ProductFormData>(emptyForm)
  const [colourName, setColourName] = useState('')
  const [colourHex, setColourHex] = useState('#1a1a1a')
  const [sizesText, setSizesText] = useState('S, M, L, XL')
  const [unavailText, setUnavailText] = useState('')
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isNew) return
    async function load() {
      const { data, error: err } = await getSupabase()
        .from('products')
        .select('*')
        .eq('id', Number(id))
        .single()
      if (err || !data) {
        setError('Product not found')
        setLoading(false)
        return
      }
      const p = data as Product
      setForm({
        name: p.name,
        collection: p.collection || '',
        price: Number(p.price),
        category: p.category || '',
        group_name: p.group_name || '',
        emoji: p.emoji || '👕',
        is_new: p.is_new,
        description: p.description || '',
        materials: p.materials || '',
        fit: p.fit || '',
        image_url: p.image_url || '',
        colours: p.colours?.length ? p.colours : [{ name: 'Black', hex: '#1a1a1a' }],
        sizes: p.sizes || [],
        unavailable: p.unavailable || [],
      })
      setSizesText((p.sizes || []).join(', '))
      setUnavailText((p.unavailable || []).join(', '))
      setLoading(false)
    }
    load()
  }, [id, isNew])

  function update<K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function addColour() {
    if (!colourName.trim()) return
    update('colours', [...form.colours, { name: colourName.trim(), hex: colourHex }])
    setColourName('')
  }

  function removeColour(index: number) {
    update(
      'colours',
      form.colours.filter((_, i) => i !== index),
    )
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      name: form.name,
      collection: form.collection || null,
      price: form.price,
      category: form.category,
      group_name: form.group_name || null,
      emoji: form.emoji,
      is_new: form.is_new,
      description: form.description || null,
      materials: form.materials || null,
      fit: form.fit || null,
      image_url: form.image_url || null,
      colours: form.colours,
      sizes: sizesText.split(',').map((s) => s.trim()).filter(Boolean),
      unavailable: unavailText.split(',').map((s) => s.trim()).filter(Boolean),
    }

    const result = isNew
      ? await getSupabase().from('products').insert(payload)
      : await getSupabase().from('products').update(payload).eq('id', Number(id))

    if (result.error) {
      setError(result.error.message)
      setSaving(false)
      return
    }
    navigate('/products')
  }

  if (loading) return <p className="page-muted">Loading…</p>

  return (
    <div>
      <header className="page-header">
        <Link to="/products" className="back-link">
          ← Products
        </Link>
        <h1>{isNew ? 'Add product' : 'Edit product'}</h1>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      <form className="panel form-grid" onSubmit={handleSubmit}>
        <label>
          Name *
          <input value={form.name} onChange={(e) => update('name', e.target.value)} required />
        </label>
        <label>
          Collection
          <input value={form.collection} onChange={(e) => update('collection', e.target.value)} />
        </label>
        <label>
          Price (USD) *
          <input
            type="number"
            min={0}
            step={0.01}
            value={form.price}
            onChange={(e) => update('price', Number(e.target.value))}
            required
          />
        </label>
        <label>
          Category
          <select value={form.category} onChange={(e) => update('category', e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Group
          <select value={form.group_name} onChange={(e) => update('group_name', e.target.value)}>
            <option value="tops">tops</option>
            <option value="bottoms">bottoms</option>
            <option value="outerwear">outerwear</option>
            <option value="accessories">accessories</option>
          </select>
        </label>
        <label>
          Emoji / placeholder
          <input value={form.emoji} onChange={(e) => update('emoji', e.target.value)} />
        </label>
        <label>
          Image URL
          <input
            value={form.image_url}
            onChange={(e) => update('image_url', e.target.value)}
            placeholder="https://..."
          />
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={form.is_new}
            onChange={(e) => update('is_new', e.target.checked)}
          />
          Mark as New arrival
        </label>
        <label className="full">
          Description
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </label>
        <label>
          Materials
          <input value={form.materials} onChange={(e) => update('materials', e.target.value)} />
        </label>
        <label>
          Fit
          <input value={form.fit} onChange={(e) => update('fit', e.target.value)} />
        </label>
        <label className="full">
          Sizes (comma-separated)
          <input value={sizesText} onChange={(e) => setSizesText(e.target.value)} />
        </label>
        <label className="full">
          Unavailable sizes
          <input value={unavailText} onChange={(e) => setUnavailText(e.target.value)} />
        </label>

        <div className="full colour-editor">
          <h3>Colours</h3>
          <div className="colour-list">
            {form.colours.map((c, i) => (
              <span key={i} className="colour-chip">
                <span style={{ background: c.hex }} />
                {c.name}
                <button type="button" onClick={() => removeColour(i)}>
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="colour-add">
            <input
              placeholder="Colour name"
              value={colourName}
              onChange={(e) => setColourName(e.target.value)}
            />
            <input type="color" value={colourHex} onChange={(e) => setColourHex(e.target.value)} />
            <button type="button" onClick={addColour}>
              Add colour
            </button>
          </div>
        </div>

        <div className="form-actions full">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save product'}
          </button>
          <Link to="/products" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
