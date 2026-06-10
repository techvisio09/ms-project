import React from "react";
import { Link } from "react-router-dom";
import { Zap, Check, ArrowRight, Sparkles, ShieldCheck, ChevronDown } from "lucide-react";
import { Button } from "../../components/ui/button";
import { appIcons } from "../../mock";

const Hero = () => {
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

        {/* Right visual */}
        <div className="relative h-[460px] lg:h-[560px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[420px] h-[420px] rounded-full bg-gradient-to-br from-blue-100/60 to-indigo-100/40 border border-blue-200/40" />
          </div>
          <img src="https://gosoftwarebuy.com/assets/home-hero-pic-MElWXPE0.webp" alt="Microsoft Office user" className="absolute inset-0 w-full h-full object-contain" />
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
