/**
 * Writes public/runtime-config.js from .env (local) or process.env (Vercel build).
 * Run automatically before dev and build.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

function loadDotEnv() {
  const envPath = path.join(root, '.env')
  if (!fs.existsSync(envPath)) return {}
  const out = {}
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let val = trimmed.slice(eq + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    out[key] = val
  }
  return out
}

const fileEnv = loadDotEnv()
const url = process.env.VITE_SUPABASE_URL || fileEnv.VITE_SUPABASE_URL || ''
const anonKey = process.env.VITE_SUPABASE_ANON_KEY || fileEnv.VITE_SUPABASE_ANON_KEY || ''

const content = `// Auto-generated — do not edit. Set keys in .env or Vercel env vars.
window.LORIYA_SUPABASE = {
  url: ${JSON.stringify(url)},
  anonKey: ${JSON.stringify(anonKey)}
};
`

const outPath = path.join(root, 'public', 'runtime-config.js')
fs.writeFileSync(outPath, content, 'utf8')

if (!url || !anonKey) {
  console.warn(
    '\n⚠️  Supabase keys missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to loriya-admin/.env',
  )
  console.warn('   On Vercel: Project Settings → Environment Variables → Redeploy\n')
} else {
  console.log('✓ runtime-config.js written (Supabase URL set)\n')
}
