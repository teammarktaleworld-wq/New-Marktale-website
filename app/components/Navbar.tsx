'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ChevronDown, LayoutDashboard, Loader2, LockKeyhole, LogOut, Menu, X } from 'lucide-react';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import AnnouncementBar from './AnnouncementBar';
import Logo from './Logo';
import { ButtonLink } from './ui/Button';
import ScrollProgress from './ui/ScrollProgress';

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const navLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Awards', href: '/awards' },
  { name: 'Startups', href: '/startup-growth' },
  { name: 'Grow', href: '/grow' },
  { name: 'Careers', href: '/careers' },
  { name: 'Blog', href: '/blog' },
];

const getInitials = (name: string | null) =>
  name
    ? name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function Navbar() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const { user, userDoc, loading, isAdmin } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 60));

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) setAccountOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAccountOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleGoogleSignIn = async () => {
    setGoogleError(null);
    setGoogleLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setAccountOpen(false);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setGoogleError('Sign-in failed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setAccountOpen(false);
    setMobileOpen(false);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const avatar = user?.photoURL ? (
    <Image src={user.photoURL} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
  ) : (
    <span className="grid size-9 place-items-center rounded-full bg-sky text-xs font-bold text-white">
      {getInitials(user?.displayName ?? null)}
    </span>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'overflow-hidden transition-[height] duration-300',
          scrolled && !mobileOpen ? 'h-0' : 'h-[var(--bar-h)]'
        )}
      >
        <AnnouncementBar />
      </div>

      <nav aria-label="Main" className="bg-ink text-white">
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Logo priority className="h-[50px] md:h-[58px]" />

          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'relative py-2 text-[0.9688rem] font-medium transition-colors',
                    'after:absolute after:-bottom-0.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-sun after:transition-transform after:duration-300',
                    isActive(link.href)
                      ? 'text-white after:scale-100'
                      : 'text-white/75 after:scale-0 hover:text-white hover:after:scale-100'
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <ButtonLink href="/contact" variant="sun" size="sm" className="max-[380px]:hidden">
              Let&apos;s talk
            </ButtonLink>

            {!loading && (
              <div className="relative hidden lg:block" ref={accountRef}>
                <button
                  onClick={() => setAccountOpen(!accountOpen)}
                  aria-label={user ? 'Account menu' : 'Admin access'}
                  aria-expanded={accountOpen}
                  className={cn(
                    'flex cursor-pointer items-center gap-1 rounded-full text-white/45 transition-colors hover:text-white',
                    !user && 'size-9 justify-center'
                  )}
                >
                  {user ? (
                    <>
                      {avatar}
                      <ChevronDown size={14} className={cn('transition-transform', accountOpen && 'rotate-180')} />
                    </>
                  ) : (
                    <LockKeyhole size={16} />
                  )}
                </button>

                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-4 w-72 rounded-md bg-white p-5 text-ink ring-1 ring-line"
                    >
                      {user ? (
                        <>
                          <p className="truncate font-semibold">{user.displayName ?? 'User'}</p>
                          <p className="truncate text-sm text-muted">{user.email}</p>
                          <p className="mt-1 text-sm capitalize text-muted">Role: {userDoc?.role ?? 'user'}</p>
                          <div className="mt-4 border-t border-line pt-2">
                            {isAdmin && (
                              <Link
                                href="/admin/dashboard"
                                onClick={() => setAccountOpen(false)}
                                className="flex items-center gap-3 py-2.5 font-medium hover:text-deep"
                              >
                                <LayoutDashboard size={17} /> Admin dashboard
                              </Link>
                            )}
                            <button
                              onClick={handleSignOut}
                              className="flex w-full cursor-pointer items-center gap-3 py-2.5 font-medium text-red-700 hover:text-red-900"
                            >
                              <LogOut size={17} /> Sign out
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="font-semibold">Team sign-in</p>
                          <p className="mt-1 text-sm text-muted">For MarkTale admins only.</p>
                          <button
                            onClick={handleGoogleSignIn}
                            disabled={googleLoading}
                            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-ink px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-white disabled:cursor-wait disabled:opacity-60"
                          >
                            {googleLoading ? <Loader2 size={16} className="animate-spin" /> : <GoogleIcon />}
                            {googleLoading ? 'Signing in…' : 'Sign in with Google'}
                          </button>
                          {googleError && <p className="mt-2 text-sm text-red-700">{googleError}</p>}
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <button
              className="grid size-11 cursor-pointer place-items-center rounded-full lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h)-var(--bar-h))] overflow-y-auto bg-ink lg:hidden"
            >
              <ul className="wrap pb-6 pt-4">
                {[...navLinks, { name: 'Contact', href: '/contact' }].map((link) => (
                  <li key={link.href} className="border-b border-white/15">
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'block py-3 font-heading text-[2rem] font-semibold leading-tight tracking-tight',
                        isActive(link.href) && 'text-sun'
                      )}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              {!loading && user && (
                <div className="wrap flex items-center gap-4 pb-10">
                  {avatar}
                  <p className="min-w-0 flex-1 truncate font-semibold">{user.displayName ?? user.email}</p>
                  {isAdmin && (
                    <Link href="/admin/dashboard" onClick={() => setMobileOpen(false)} className="tlink">
                      Admin
                    </Link>
                  )}
                  <button onClick={handleSignOut} className="tlink cursor-pointer">
                    Sign out
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {!mobileOpen && <ScrollProgress />}
    </header>
  );
}
