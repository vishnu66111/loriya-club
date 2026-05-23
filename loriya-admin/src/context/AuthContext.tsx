import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase'
import type { Profile } from '../lib/types'

type AuthContextValue = {
  session: Session | null
  user: User | null
  profile: Profile | null
  loading: boolean
  isAdmin: boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = useCallback(async (userId: string) => {
    const { data, error } = await getSupabase()
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Profile fetch failed:', error.message)
      setProfile(null)
      return null
    }
    setProfile(data as Profile)
    return data as Profile
  }, [])

  const refreshProfile = useCallback(async () => {
    if (user) await fetchProfile(user.id)
  }, [fetchProfile, user])

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false)
      return
    }

    const sb = getSupabase()

    sb.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setUser(data.session?.user ?? null)
      if (data.session?.user) {
        fetchProfile(data.session.user.id).finally(() => setLoading(false))
      } else {
        setLoading(false)
      }
    })

    const { data: listener } = sb.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setUser(nextSession?.user ?? null)
      if (nextSession?.user) fetchProfile(nextSession.user.id)
      else setProfile(null)
    })

    return () => listener.subscription.unsubscribe()
  }, [fetchProfile])

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (!isSupabaseConfigured()) {
        return {
          error:
            'Supabase is not connected. On Vercel, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then redeploy.',
        }
      }
      const { data, error } = await getSupabase().auth.signInWithPassword({ email, password })
      if (error) return { error: error.message }

      if (!data.user) return { error: 'Sign-in failed. Please try again.' }

      const prof = await fetchProfile(data.user.id)
      if (!prof) {
        await getSupabase().auth.signOut()
        return {
          error:
            'No profile found for this account. In Supabase SQL Editor, run supabase/make-admin.sql with your email.',
        }
      }
      if (prof.role !== 'admin') {
        await getSupabase().auth.signOut()
        return {
          error:
            'This account is not an admin. In Supabase → Table Editor → profiles, set role to admin for your email (or run make-admin.sql).',
        }
      }
      return { error: null }
    },
    [fetchProfile],
  )

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured()) return
    await getSupabase().auth.signOut()
    setProfile(null)
  }, [])

  const value = useMemo(
    () => ({
      session,
      user,
      profile,
      loading,
      isAdmin: profile?.role === 'admin',
      signIn,
      signOut,
      refreshProfile,
    }),
    [session, user, profile, loading, signIn, signOut, refreshProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
