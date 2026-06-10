import React from "react";
import { Link } from "react-router-dom";
import { Zap, Check, ArrowRight, Sparkles, ShieldCheck, Star } from "lucide-react";
import { Button } from "../../components/ui/button";
import { appIcons } from "../../mock";
import { findProduct } from "../../data/variants";
import { useCurrency } from "../../context/CurrencyContext";

const Hero = () => {
  const { format } = useCurrency();
  const main = findProduct("microsoft-office-2024-professional-plus-windows");
  const win = findProduct("windows-11-pro");
  const mac = findProduct("microsoft-office-home-business-2024-mac");
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40">
      <div className="absolute inset-0 dot-pattern opacity-70" />
      <div className="relative max-w-7xl mx-auto px-4 pt-12 lg:pt-16 pb-16 lg:pb-20 grid lg:grid-cols-2 gap-10 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 bg-blue-100/70 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5">
            <Zap className="w-3.5 h-3.5" />Instant Digital Delivery
          </div>
          <h1 className="text-[34px] lg:text-5xl xl:text-[56px] font-extrabold text-slate-900 leading-[1.08] tracking-tight">
            <span className="block">Boost Productivity with</span>
            <span className="block">Microsoft Office 2024</span>
            <span className="block mt-1 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">for Business and Personal Use</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-lg">Trusted by over fifty thousand users across the globe.</p>

          <ul className="mt-6 space-y-2.5">
            {["100% Genuine Microsoft License Keys", "Perpetual Access - No Subscriptions", "Instant Digital Delivery"].map((x) => (
              <li key={x} className="flex items-center gap-2.5 text-slate-700">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><Check className="w-3 h-3" /></span>
                {x}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 h-12 font-semibold">Shop Now <ArrowRight className="w-4 h-4 ml-1" /></Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-full px-6 h-12 font-semibold border-slate-300">Compare Editions</Button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[{ k: "50K+", v: "Happy Customers" }, { k: "24/7", v: "Instant Delivery" }, { k: "4.9/5", v: "Customer Rating" }].map((s) => (
              <div key={s.k}>
                <div className="text-2xl font-bold text-slate-900">{s.k}</div>
                <div className="text-xs text-slate-500">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual — product showcase */}
        <div className="relative h-[460px] lg:h-[560px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[420px] h-[420px] rounded-full bg-gradient-to-br from-blue-100/60 to-indigo-100/40 border border-blue-200/40" />
          </div>

          {/* Side card: Windows 11 */}
          {win && (
            <Link to={`/product/${win.id}`} className="absolute left-[2%] top-1/2 -translate-y-[80%] w-32 lg:w-40 bg-white rounded-2xl shadow-xl p-3 rotate-[-8deg] hover:rotate-[-4deg] transition-transform hidden sm:block" data-testid="hero-card-windows">
              <img src={win.image} alt={win.name} className="w-full h-24 lg:h-28 object-contain" />
              <p className="text-[11px] font-semibold text-slate-900 mt-2 line-clamp-1">{win.name}</p>
              <p className="text-xs font-bold text-blue-700">{format(win.price)}</p>
            </Link>
          )}

          {/* Side card: Office for Mac */}
          {mac && (
            <Link to={`/product/${mac.id}`} className="absolute right-[2%] top-1/2 translate-y-[5%] w-32 lg:w-40 bg-white rounded-2xl shadow-xl p-3 rotate-[8deg] hover:rotate-[4deg] transition-transform hidden sm:block" data-testid="hero-card-mac">
              <img src={mac.image} alt={mac.name} className="w-full h-24 lg:h-28 object-contain" />
              <p className="text-[11px] font-semibold text-slate-900 mt-2 line-clamp-1">Office 2024 for Mac</p>
              <p className="text-xs font-bold text-blue-700">{format(mac.price)}</p>
            </Link>
          )}

          {/* Main card: Office 2024 Professional Plus */}
          {main && (
            <Link to={`/product/${main.id}`} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 lg:w-64 bg-white rounded-3xl shadow-2xl p-4 lg:p-5 rotate-[-2deg] hover:rotate-0 hover:scale-[1.02] transition-transform" data-testid="hero-card-main">
              <span className="absolute -top-2.5 left-4 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">BEST SELLER</span>
              <img src={main.image} alt={main.name} className="w-full h-44 lg:h-52 object-contain" />
              <p className="text-sm font-bold text-slate-900 mt-3 leading-snug">Office 2024 Professional Plus</p>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                <span className="text-[11px] text-slate-500 ml-1">({(main.reviews || 0).toLocaleString()})</span>
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-lg font-bold text-blue-700">{format(main.price)}</span>
                {main.originalPrice && <span className="text-xs text-slate-400 line-through">{format(main.originalPrice)}</span>}
              </div>
            </Link>
          )}

          {/* Floating delivery chip */}
          <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white shadow-lg rounded-full px-4 py-2 text-xs font-semibold text-slate-800" data-testid="hero-delivery-chip">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><Zap className="w-3.5 h-3.5" /></span>
            Key delivered in minutes
          </div>

          {[
            { icon: appIcons.word, top: "22%", left: "6%", delay: "0s" },
            { icon: appIcons.excel, bottom: "30%", left: "4%", delay: "0.3s" },
            { icon: appIcons.powerpoint, top: "10%", left: "24%", delay: "0.6s" },
            { icon: appIcons.outlook, top: "22%", right: "6%", delay: "0.9s" },
          ].map((p, i) => (
            <div key={i} className="absolute w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center animate-bounce"
              style={{ top: p.top, bottom: p.bottom, left: p.left, right: p.right, animationDuration: "3s", animationDelay: p.delay }}>
              <img src={p.icon} alt="app" className="w-8 h-8 object-contain" />
            </div>
          ))}
          {/* Microsoft logo top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center">
            <div className="grid grid-cols-2 gap-0.5 w-9 h-9">
              <div className="bg-red-500" /><div className="bg-green-500" /><div className="bg-blue-500" /><div className="bg-yellow-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip below hero */}
      <div className="relative max-w-7xl mx-auto px-4 pb-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-600">
          <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-600" />SSL Secured</div>
          <div className="w-1 h-1 bg-slate-300 rounded-full hidden md:block" />
          <div className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-600" />30-Day Guarantee</div>
          <div className="w-1 h-1 bg-slate-300 rounded-full hidden md:block" />
          <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-indigo-600" />Microsoft Verified</div>
          <div className="w-1 h-1 bg-slate-300 rounded-full hidden md:block" />
          <a href="#reviews" className="flex items-center gap-2 hover:text-slate-900">
            <span className="font-semibold text-slate-900">Shopper Approved</span>
            <span className="text-xs text-slate-500">5,519+ verified reviews</span>
            <span className="text-yellow-500 font-bold">★ 4.6</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
