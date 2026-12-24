'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { Eye, EyeOff } from 'lucide-react';
import { AuthShell, GoogleButton } from '@/components/auth/AuthShell';
import { Button } from '@/components/ui/Button';
export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const parseError = (code: string) => {
    const map: Record<string, string> = {
      'auth/email-already-in-use': 'An account with this email already exists.',
      'auth/invalid-email': 'Invalid email address.',
      'auth/weak-password': 'Password should be at least 6 characters.',
    };
    return map[code] ?? 'Something went wrong. Please try again.';
  };
  const passwordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };
  const strengthLabel = ['Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) await updateProfile(cred.user, { displayName: name });
      router.push('/admin');
    } catch (err) {
      const { code } = err as { code: string };
      setError(parseError(code));
    } finally {
      setLoading(false);
    }
  };
  const handleGoogleSignup = async () => {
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
  const strength = passwordStrength();
  return (
    <AuthShell title="Create an account" intro="Get access to the admin dashboard." error={error}>
      <GoogleButton loading={googleLoading} disabled={googleLoading || loading} onClick={handleGoogleSignup} />
      <p className="my-6 text-center text-muted">or with email</p>
      <form onSubmit={handleSignup} className="space-y-6">
        <div>
          <label htmlFor="name" className="field-label">
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field"
          />
        </div>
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
              autoComplete="new-password"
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
          {password && (
            <p className="mt-2 text-[0.9375rem] text-muted" aria-live="polite">
              Strength: <strong className="text-ink">{strengthLabel[strength]}</strong>
            </p>
          )}
        </div>
        <div>
          <label htmlFor="confirm" className="field-label">
            Confirm password
          </label>
          <input
            id="confirm"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="field"
          />
        </div>
        <Button type="submit" fullWidth disabled={loading || googleLoading}>
          {loading ? 'Creating account' : 'Create account'}
        </Button>
      </form>
      <p className="mt-8 text-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-deep underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
