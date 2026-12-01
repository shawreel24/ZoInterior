import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { EnquiryRecord, supabase } from '../lib/supabase';

interface AdminPageProps {
  onBack: () => void;
}

export function AdminPage({ onBack }: AdminPageProps) {
  const [sessionChecked, setSessionChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const loadEnquiries = useCallback(async () => {
    setLoadingEnquiries(true);
    setFetchError(null);
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setFetchError(error.message);
    } else {
      setEnquiries((data as EnquiryRecord[]) ?? []);
    }
    setLoadingEnquiries(false);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      setIsAuthenticated(Boolean(session));
      setUserEmail(session?.user?.email ?? null);
      setSessionChecked(true);
      if (session) {
        loadEnquiries();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsAuthenticated(Boolean(session));
        setUserEmail(session?.user?.email ?? null);
        if (session) {
          loadEnquiries();
        } else {
          setEnquiries([]);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadEnquiries]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!email.trim() || !password) {
      setAuthError('Please enter both your admin email and password.');
      return;
    }

    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setAuthError(error.message);
    }
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleStatusChange = async (id: string, nextStatus: string) => {
    const { error } = await supabase
      .from('enquiries')
      .update({ status: nextStatus })
      .eq('id', id);

    if (!error) {
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: nextStatus } : item
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#22201E]">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-[#F6F4EF]/95 backdrop-blur-sm border-b border-[#E2DDD4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#22201E] hover:text-[#7A6F61] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </button>

          <span className="font-serif text-base sm:text-lg tracking-[0.08em] text-[#22201E]">
            ZO INTERIOR &amp; CO. &middot; Admin
          </span>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#5C5750] hover:text-[#22201E] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          ) : (
            <span className="w-16" />
          )}
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
        {!sessionChecked ? (
          <div className="flex items-center justify-center py-20 text-sm text-[#5C5750]">
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Checking session...
          </div>
        ) : !isAuthenticated ? (
          <div className="max-w-md mx-auto bg-[#FAF9F6] border border-[#E2DDD4] p-8 sm:p-10">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-3">
              Studio Portal
            </p>
            <h1 className="font-serif text-3xl text-[#22201E] mb-2">
              Admin Login
            </h1>
            <p className="text-sm text-[#5C5750] mb-7">
              Sign in with your Supabase admin credentials (created in Supabase
              Dashboard &rarr; Authentication &rarr; Users) to view and manage
              client enquiries.
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zointerior.com"
                  className="w-full bg-[#F6F4EF] border border-[#D8D0C5] px-4 py-3 text-sm text-[#22201E] focus:outline-none focus:border-[#22201E]"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-[11px] tracking-[0.16em] uppercase text-[#5C5750] mb-2"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#F6F4EF] border border-[#D8D0C5] px-4 py-3 text-sm text-[#22201E] focus:outline-none focus:border-[#22201E]"
                />
              </div>

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-[#F7ECEC] border border-[#D9B5B5] p-3.5 text-xs text-[#6E2B2B]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#7A6F61] hover:bg-[#645A4E] disabled:opacity-60 text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase px-6 py-3.5 transition-colors cursor-pointer"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DDD4] mb-8">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-2">
                  Signed in as {userEmail}
                </p>
                <h1 className="font-serif text-4xl text-[#22201E]">
                  Client Enquiries
                </h1>
              </div>

              <button
                type="button"
                onClick={loadEnquiries}
                disabled={loadingEnquiries}
                className="inline-flex items-center gap-2 border border-[#D8D0C5] hover:border-[#7A6F61] bg-[#FAF9F6] px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase text-[#22201E] transition-colors cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    loadingEnquiries ? 'animate-spin' : ''
                  }`}
                />
                <span>Refresh</span>
              </button>
            </div>

            {fetchError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 bg-[#F7ECEC] border border-[#D9B5B5] p-4 text-sm text-[#6E2B2B] mb-6"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Could not load enquiries: {fetchError}</span>
              </div>
            )}

            {loadingEnquiries && enquiries.length === 0 ? (
              <div className="py-16 text-center text-sm text-[#5C5750]">
                Loading enquiries...
              </div>
            ) : enquiries.length === 0 ? (
              <div className="bg-[#FAF9F6] border border-[#E2DDD4] p-12 text-center">
                <p className="font-serif text-2xl text-[#22201E] mb-2">
                  No enquiries yet
                </p>
                <p className="text-sm text-[#5C5750]">
                  New enquiries submitted through the website contact form will
                  appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {enquiries.map((item) => (
                  <article
                    key={item.id}
                    className="bg-[#FAF9F6] border border-[#E2DDD4] p-6 sm:p-7"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div>
                        <h2 className="font-serif text-2xl text-[#22201E]">
                          {item.full_name}
                        </h2>
                        <p className="text-xs tracking-[0.14em] uppercase text-[#7A6F61] mt-1">
                          {item.project_type} &middot; {item.location}
                          {item.area_sqft ? ` · ${item.area_sqft} sq.ft` : ''}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#7A6F61]">
                          {new Date(item.created_at).toLocaleDateString(
                            'en-IN',
                            {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            }
                          )}
                        </span>
                        <select
                          aria-label={`Status for ${item.full_name}`}
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(item.id, e.target.value)
                          }
                          className="bg-[#F2EFE9] border border-[#D8D0C5] px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-[#22201E] focus:outline-none focus:border-[#22201E]"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="contacted">Contacted</option>
                        </select>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4A453F] mb-4 whitespace-pre-line">
                      {item.message}
                    </p>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#5C5750] border-t border-[#E2DDD4] pt-3.5">
                      <span>
                        <strong className="font-medium text-[#22201E]">
                          Email:
                        </strong>{' '}
                        <a
                          href={`mailto:${item.email}`}
                          className="underline underline-offset-2 hover:text-[#22201E]"
                        >
                          {item.email}
                        </a>
                      </span>
                      {item.phone && (
                        <span>
                          <strong className="font-medium text-[#22201E]">
                            Phone:
                          </strong>{' '}
                          {item.phone}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
