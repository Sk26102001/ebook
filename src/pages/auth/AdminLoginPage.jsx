import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import SEO from '../../components/common/SEO';
import BrandLogo from '../../components/common/BrandLogo';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginAdmin } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState('admin@educationalebook.in');
  const [password, setPassword] = useState('Admin@123');
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('admin@educationalebook.in');

  const targetFrom = location.state?.from;
  const from =
    typeof targetFrom === 'string'
      ? targetFrom
      : targetFrom?.pathname
      ? `${targetFrom.pathname}${targetFrom.search || ''}`
      : '/admin/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin({ email, password, rememberMe });
    if (res.success) {
      toast.success('Authenticated into Educational Downloadable Ebook Admin Console.', 'Admin Login');
      navigate(from, { replace: true });
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between p-4 sm:p-8">
      <SEO
        title="Admin Sign In"
        description="Administrator console sign-in for Educational Downloadable Ebook."
        canonicalPath="/admin/login"
        noIndex
      />
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-white">
          <BrandLogo className="w-10 h-10 rounded-full shadow-md ring-1 ring-white/20" />
          <span className="font-extrabold text-sm sm:text-lg">Educational Downloadable Ebook Admin</span>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Storefront
        </Link>
      </div>

      <div className="my-auto py-8 flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-7 sm:p-8 border border-slate-800">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigoPro-700 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> Administrator Console
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-3">Admin Sign In</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage e-books, categories, orders, transactions, and storefront content.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigoPro-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigoPro-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-indigoPro-600 rounded"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-semibold text-indigoPro-600 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              Login to Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <p className="font-bold text-slate-800">Demo Admin Credentials Pre-filled:</p>
            <p className="mt-0.5">
              Email: <code>admin@educationalebook.in</code> • Password: <code>Admin@123</code>
            </p>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-slate-500">
        Mock Admin Authentication — Frontend Demonstration Only
      </p>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Admin Password"
        subtitle="Simulated password reset link dispatch"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setForgotOpen(false);
            toast.success(`Demo reset instructions sent to ${resetEmail}.`);
          }}
          className="space-y-4"
        >
          <input
            type="email"
            required
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigoPro-600 text-white text-sm font-bold"
          >
            Send Demo Reset Link
          </button>
        </form>
      </Modal>
    </div>
  );
}
