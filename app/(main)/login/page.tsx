'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { Eye, EyeOff } from 'lucide-react';
import { AuthShell, GoogleButton } from '@/components/auth/AuthShell';
import { Button } from '@/components/ui/Button';
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const parseError = (code: string) => {
    const map: Record<string, string> = {
      'auth/user-not-found': 'No account found with this email.',
      'auth/wrong-password': 'Incorrect password. Please try again.',
      'auth/invalid-email': 'Invalid email address.',
      'auth/too-many-requests': 'Too many attempts. Please try again later.',
      'auth/invalid-credential': 'Invalid email or password.',
    };
    return map[code] ?? 'Something went wrong. Please try again.';
  };
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/admin');
    } catch (err) {
      const { code } = err as { code: string };
      setError(parseError(code));
    } finally {
      setLoading(false);
    }
  };
  const handleGoogleLogin = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/admin');
    } catch (err) {
      const { code } = err as { code: string };
      if (code !== 'auth/popup-closed-by-user') {
        setError(parseError(code));
      }
    } finally {
      setGoogleLoading(false);
    }
  };
  return (
    <AuthShell title="Welcome back" intro="Sign in to manage the MarkTale site." error={error}>
      <GoogleButton loading={googleLoading} disabled={googleLoading || loading} onClick={handleGoogleLogin} />
      <p className="my-6 text-center text-muted">or with email</p>
      <form onSubmit={handleEmailLogin} className="space-y-6">
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="field"
          />
        </div>
        <div>
          <label htmlFor="password" className="field-label">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field !pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center text-muted hover:text-ink"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <Button type="submit" fullWidth disabled={loading || googleLoading}>
          {loading ? 'Signing in' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-8 text-muted">
        No account yet?{' '}
        <Link href="/signup" className="font-semibold text-deep underline underline-offset-4">
          Sign up
        </Link>
      </p>
    </AuthShell>
  );
}
