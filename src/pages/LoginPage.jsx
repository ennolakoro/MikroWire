import React from 'react';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <>
      <main className="flex min-h-screen">
        {/* Left Side: Branding/Illustration */}
        <section className="hidden lg:flex lg:w-3/5 relative overflow-hidden bg-surface-container-lowest">
          {/* Background Texture & Orbs */}
          <div className="absolute inset-0 nervous-system-gradient"></div>
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary rounded-full glow-orb"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary rounded-full glow-orb"></div>
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #85948c 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          <div className="relative z-10 flex flex-col justify-between p-16 w-full">
            <div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>vpn_lock</span>
                <Link to="/" className="text-2xl font-headline font-bold tracking-tighter text-on-surface">MikroWire</Link>
              </div>
            </div>
            <div className="max-w-xl">
              <p className="font-label text-primary text-sm uppercase tracking-widest mb-4">Infrastructure Intelligence</p>
              <h2 className="text-6xl font-headline font-bold leading-tight mb-8">
                The Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Nervous System.</span>
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-12">
                Experience a VPN that breathes with your data. Our MikroWire neural network adapts in real-time to provide unmatched throughput and surgical precision in privacy.
              </p>
              {/* Feature Nodes */}
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/20 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-sm">hub</span>
                  <span className="font-label text-xs">99.9% Uptime</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/20 flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-sm">shield_lock</span>
                  <span className="font-label text-xs">AES-256 Quantum</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/20 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-sm">speed</span>
                  <span className="font-label text-xs">Global Edges</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-surface" data-alt="professional portrait of a young woman with a focused expression, soft natural studio lighting, neutral background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRQNKQb5Edm1W550MVLmItnHVRwjlNaaHt78xIs0RUIcENfXIN0sM4ugOjdnHUx2ToCWtj60In6HBCuVB_3BaLkde4TnUvZLzXl82i7xoGjcQqr3B9tlUtAqRjAq2cE3wIMWWfkl-lI_Jf2SlmsJmQrJqEADqvF0hFslA4Me8dOqKMH4U-pmzzcEwA66bMNA3FCGc7PaH7-SEe0ZfiVXbk3TgsEWA559payZwMK-tv3LDbbE87zUhiPemNyhQl8BPNbFp7oOBWC0k" alt="" />
                <img className="w-10 h-10 rounded-full border-2 border-surface" data-alt="portrait of a confident man in business attire, warm lighting, professional corporate style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7FfpI93bWQvr5_Jlf-b_UMl6h-xGzC8yDly06TtJhGiDHiFyDp3avrq3VWqfEBVIjmzYjDteMkFhpUiHbr--7-xmfdYkK3cXyjBw4E_-e-w1LQFD7hzrFWbHm6fwYy9YDDQdIJGYJf20rSllTx5L7JXPb_CN4suU0gqHdACqL4qMpOoxo_HeqhoYGiA3zt5zhHD3ZwhiSHxITL_RRXVGQjTF0UrvnrItp6UTKyzX2qkqYKO5YsCkg1Ux2FjfvhpwZKl4XTA4dWDY" alt="" />
                <img className="w-10 h-10 rounded-full border-2 border-surface" data-alt="headshot of a creative professional woman with spectacles, soft daylight from a window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcnUOoDrsFvfNytivGDOfj3cs1rB-E765SvWfbHJ2wEBXp2aAylFdi_uc4qH3n9nJ5NKMbxZGMOFwQg_NpaPtystwcxyu6AUZKYOyKHt4Yz4XU6BFr2ADN-4pui-JTDPC6p6zpqE3pe3-ryVllJC77IJ01wkqWBy8x7luwCNckiYwzHTms0GNgqUF36aST2gE_YMUkqK8Njes-Wo1oUfiVWhLBvk7rOrMwG-vxEx6m3Mhwy4hha6FaxmpZ0PTDslmeQ6azplcxnSA" alt="" />
                <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary-container flex items-center justify-center text-on-primary-container text-xs font-bold">+</div>
              </div>
              <div>
                <p className="font-headline font-bold text-on-surface">2,000+ Active Users</p>
                <p className="text-on-surface-variant text-sm">Connected across 42 countries</p>
              </div>
            </div>
          </div>
          {/* Illustration Element */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-4/5 opacity-50">
            <img className="w-full h-full object-contain" data-alt="abstract digital visualization of a neural network with glowing connections and data particles on a deep space background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfzOUEvxW15reaKUDhXssRXbAp_iYc0AVnEh_19ir8Mo__u9qgOTeFQEd8sRjcR4YTlviToZRQ9iUchK1nExU2GblsNkuul_qxIUhdD5XLnXNIGHflx7fN2iFoYgu8-KSu8EuuHLbh30buRd-3jIUR4WNq8ufE3YkHpd4mUxFH9WlKIc3xYS-gwqrwlzk0QYdRyX_cjRCn-TCsyurficuJc7pCHc4Q4AEiibuv-Pupcvv4eaI9OKX2M3fLRtnrpyLe8GRYBJb9Nhc" alt="" />
          </div>
        </section>
        
        {/* Right Side: Login Form */}
        <section className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 lg:p-24 bg-surface">
          <div className="w-full max-w-md">
            {/* Mobile Branding */}
            <div className="lg:hidden flex items-center gap-2 mb-12">
              <span className="material-symbols-outlined text-primary text-3xl">vpn_lock</span>
              <span className="text-xl font-headline font-bold">MikroWire</span>
            </div>
            <div className="mb-10">
              <h3 className="text-3xl font-headline font-bold mb-2">Welcome Back</h3>
              <p className="text-on-surface-variant">Access your secure network dashboard.</p>
            </div>
            <div className="glass-panel p-8 rounded-xl shadow-2xl">
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); }}>
                <div>
                  <label className="block text-xs font-label text-on-surface-variant mb-2 uppercase tracking-tighter" htmlFor="email">Identity / Email</label>
                  <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface py-3 font-label placeholder:text-surface-container-highest transition-all duration-300" id="email" placeholder="operator@mikrowire.vpn" type="email" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-label text-on-surface-variant uppercase tracking-tighter" htmlFor="password">Access Key / Password</label>
                    <a className="text-xs text-primary hover:text-secondary transition-colors" href="#">Recover?</a>
                  </div>
                  <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface py-3 font-label placeholder:text-surface-container-highest transition-all duration-300" id="password" placeholder="••••••••••••" type="password" />
                </div>
                <div className="flex items-center gap-3 py-2">
                  <input className="rounded border-outline-variant bg-surface-container-lowest text-primary focus:ring-primary" id="remember" type="checkbox" />
                  <label className="text-sm text-on-surface-variant" htmlFor="remember">Keep session active</label>
                </div>
                <button className="w-full py-4 px-6 rounded-lg bg-gradient-to-r from-primary-container to-secondary-container text-on-primary font-headline font-bold text-lg hover:opacity-90 transform active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2" type="submit">
                  <Link to="/dashboard" className="flex items-center justify-center gap-2">
                    Initialize Connection
                    <span className="material-symbols-outlined text-xl">login</span>
                  </Link>
                </button>
              </form>
              <div className="mt-8 pt-8 border-t border-outline-variant/10">
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 py-3 rounded-lg bg-surface-container border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                    <img alt="Google Logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxoanYctunM0go2rP8p38n3x5D9n4F8oqfdPJClQE0DWUMxY_tChOKxBL-0DNcux544IlaVXr5OxuqENU3HoE8kjJAUC7oSIdyL12_ZoR4CBfs3UMrIXOkkTTthCJjJ5ADm9Pz39N2arkSkmWREc_dA1nH3KzGxkRmGkqVE2cNmb0YupCtM4rvhL_atrrEG6nLnFdqv7fGw9IHn1vJ8VQ6aRQX-2Fp1V4qTjyknzJ1a3JJ_wwp3iT-23wNb4zTNBPHep-kUMV2tW4" />
                    <span className="text-sm font-medium">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 rounded-lg bg-surface-container border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined text-lg">terminal</span>
                    <span className="text-sm font-medium">SSH Key</span>
                  </button>
                </div>
              </div>
            </div>
            <p className="mt-10 text-center text-on-surface-variant text-sm">
              Don't have access yet? 
              <a className="text-primary font-bold ml-1 hover:underline underline-offset-4 decoration-2 decoration-primary/30" href="#">Daftar Now</a>
            </p>
            {/* Status Ticker */}
            <div className="mt-12 flex items-center justify-center gap-4 py-2 px-4 rounded-full bg-surface-container-low border border-outline-variant/10 w-fit mx-auto">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-label text-primary uppercase tracking-widest">Global Network Online</span>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer for split screen focus */}
      <footer className="fixed bottom-8 left-0 lg:left-[60%] right-0 text-center pointer-events-none">
        <p className="text-[10px] font-label text-outline uppercase tracking-widest opacity-40">MikroWire VPN © 2024 • End-to-End Encryption Mandated</p>
      </footer>
    </>
  );
};

export default LoginPage;
