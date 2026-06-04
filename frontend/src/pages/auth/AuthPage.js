import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { toast } from 'sonner';
import {
  Mail,
  Lock,
  User,
  Phone,
  Loader2,
  ArrowLeft,
  ShoppingBag
} from 'lucide-react';

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { login, signup, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [referralCode, setReferralCode] = useState('');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });

  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref) {
      setReferralCode(ref.toUpperCase());
      setActiveTab('signup');
      toast.success(`Referral code ${ref.toUpperCase()} applied! Sign up to get ₹50 credit.`);
    }
  }, [searchParams]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(loginData.email, loginData.password);
      toast.success('Welcome back!');
      navigate(user.role === 'admin' ? '/dashboard' : '/store', { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (signupData.phone && signupData.phone.startsWith('0')) {
      toast.error('Phone number cannot start with 0');
      return;
    }
    setLoading(true);
    try {
      await signup(signupData.email, signupData.password, signupData.name, signupData.phone);
      toast.success('Account created successfully!');
      navigate('/store', { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/30"
      >
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-teal-400">RetailIQ Local</p>
              <h1 className="mt-4 text-4xl font-bold text-white">Manage your store locally.</h1>
              <p className="mt-3 text-zinc-400">Sign in or sign up with email and password for local development.</p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 rounded-full bg-zinc-950 p-1">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="mt-6">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password">Password</Label>
                      <Input
                        id="login-password"
                        type="password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full btn-primary" disabled={loading}>
                      {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                    <div className="relative my-4">
                      <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-800" />
                      <div className="relative mx-auto w-fit bg-zinc-950 px-3 text-xs text-zinc-500">or</div>
                    </div>
                    <Button
                      type="button"
                      className="w-full border border-zinc-700 bg-zinc-900/95 text-white hover:bg-zinc-800"
                      onClick={async () => {
                        setLoading(true);
                        try {
                          await loginWithGoogle();
                        } catch (error) {
                          toast.error(error.message || 'Google login failed');
                        } finally {
                          setLoading(false);
                        }
                      }}
                      disabled={loading}
                    >
                      {loading ? 'Redirecting...' : 'Continue with Google'}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup" className="mt-6">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Full Name</Label>
                      <Input
                        id="signup-name"
                        type="text"
                        value={signupData.name}
                        onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input
                        id="signup-email"
                        type="email"
                        value={signupData.email}
                        onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-phone">Phone</Label>
                      <Input
                        id="signup-phone"
                        type="tel"
                        value={signupData.phone}
                        onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
                        placeholder="1234567890"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <Input
                        id="signup-password"
                        type="password"
                        value={signupData.password}
                        onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                        placeholder="••••••••"
                        minLength={6}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="referral-code">Referral Code</Label>
                      <Input
                        id="referral-code"
                        type="text"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                        placeholder="Optional"
                      />
                    </div>

                    <Button type="submit" className="w-full btn-primary" disabled={loading}>
                      {loading ? 'Creating account...' : 'Create Account'}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-6">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.3em] text-teal-400">Local development</p>
              <h2 className="text-2xl font-semibold text-white">No external auth needed</h2>
            </div>
            <div className="space-y-4 text-zinc-400 text-sm">
              <p>Use this page to sign in and sign up with email/password locally.</p>
              <p>Google auth is supported in local demo mode via the button above.</p>
              <p>Your account will work with the RetailIQ dashboard, store, and checkout pages.</p>
            </div>
            <div className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-teal-400">Demo Accounts for Testing</p>
                  <p className="mt-2 text-sm text-zinc-300">Use these sample accounts to sign in immediately.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Admin</p>
                      <p className="mt-2 text-sm text-zinc-200">Email: <span className="text-teal-300">admin@retailiq.com</span></p>
                      <p className="text-sm text-zinc-200">Password: <span className="text-teal-300">admin123</span></p>
                    </div>
                    <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[11px] uppercase text-zinc-300">Basic</span>
                  </div>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Merchant Admin</p>
                      <p className="mt-2 text-sm text-zinc-200">Email: <span className="text-teal-300">demo.merchant@retailiq.com</span></p>
                      <p className="text-sm text-zinc-200">Password: <span className="text-teal-300">demo123</span></p>
                    </div>
                    <span className="rounded-full border border-emerald-600 bg-emerald-950 px-3 py-1 text-[11px] uppercase text-emerald-300">Full KYC</span>
                  </div>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Fresh Merchant</p>
                      <p className="mt-2 text-sm text-zinc-200">Email: <span className="text-teal-300">fresh.merchant@retailiq.com</span></p>
                      <p className="text-sm text-zinc-200">Password: <span className="text-teal-300">fresh123</span></p>
                      <p className="mt-2 text-xs text-zinc-500">Starts with zero data - see onboarding & empty states.</p>
                    </div>
                    <span className="rounded-full border border-amber-500 bg-amber-950 px-3 py-1 text-[11px] uppercase text-amber-300">New User</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-4">
                <p className="text-sm text-zinc-400">New Merchant? Use OTP <span className="text-teal-300">123456</span> during signup.</p>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/80 p-4">
              <div className="flex items-center gap-2 text-zinc-300 mb-2">
                <ShoppingBag className="w-4 h-4" />
                <span>Local single sign-on is not required.</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
