import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Phone, Star, Zap, Sparkles, Globe, Moon, Sun, Menu, X, Copy, Check, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { useCart } from "../context/CartContext";
import { useCurrency, CURRENCIES } from "../context/CurrencyContext";
import { useTheme } from "../context/ThemeContext";
import { navMicrosoft, navAntivirus, COMPANY } from "../data/company";
import CartSheet from "./CartSheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Header = () => {
  const { totalCount } = useCart();
  const { code, setCurrency } = useCurrency();
  const { dark, toggle } = useTheme();
  const [copied, setCopied] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMS, setMegaMS] = useState(false);
  const [megaAV, setMegaAV] = useState(false);

  const copyCode = () => { navigator.clipboard.writeText("GSOFT20"); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <header className="sticky top-0 z-50">
      {showPromo && (
        <div className="relative w-full text-white text-sm" style={{ background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 50%, #6366f1 100%)" }}>
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3 flex-wrap">
            <span className="font-medium">Save up to 20% on Microsoft Office 2024!</span>
            <button onClick={copyCode} className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-md text-xs font-semibold transition">GSOFT20 {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}</button>
            <Link to="/shop" className="underline underline-offset-2 hover:opacity-90 font-semibold">Shop Now &rsaquo;</Link>
          </div>
          <button onClick={() => setShowPromo(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="bg-[#0c1424] text-slate-200 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />100% Genuine Microsoft Products</div>
            <div className="flex items-center gap-1.5"><div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}</div><span className="font-semibold">4.6/5</span><a href="#reviews" className="text-slate-300 hover:text-white">(4,722+ Reviews)</a></div>
            <div className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-yellow-400" />Instant Digital Delivery</div>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-semibold">★ #1 Software Store</span>
            <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-[11px] font-semibold">5 YRS</span>
            <span className="text-slate-500">|</span>
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-white"><Phone className="w-3.5 h-3.5" />{COMPANY.phone}</a>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md" style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>G<span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" /></div>
            <div className="leading-tight"><div className="font-bold text-slate-900 text-lg">{COMPANY.brand}</div><div className="text-[10px] text-slate-500 tracking-wider font-semibold">AUTHORIZED RESELLER</div></div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => { setMegaMS(false); setMegaAV(false); }}>
            <button onMouseEnter={() => { setMegaMS(true); setMegaAV(false); }} className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm flex items-center gap-1">Microsoft Products <ChevronDown className="w-3.5 h-3.5" /></button>
            <button onMouseEnter={() => { setMegaAV(true); setMegaMS(false); }} className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm flex items-center gap-1">Antivirus <ChevronDown className="w-3.5 h-3.5" /></button>
            <Link to="/page/contact-us" className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm">Request a Quote</Link>
            <Link to="/shop" className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm">Shop</Link>
          </nav>

          <div className="flex items-center gap-2">
            <button className="hidden md:flex items-center gap-1.5 text-sm text-slate-700 hover:text-blue-700 px-2 py-1.5 rounded-md hover:bg-slate-50"><Sparkles className="w-4 h-4 text-blue-600" />Ask AI</button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hidden md:flex items-center gap-1.5 text-sm text-slate-700 hover:text-blue-700 px-2 py-1.5 rounded-md hover:bg-slate-50"><Globe className="w-4 h-4" />{code}</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36">
                {Object.values(CURRENCIES).map((c) => (
                  <DropdownMenuItem key={c.code} onClick={() => setCurrency(c.code)} className="cursor-pointer"><span className="mr-2">{c.flag}</span>{c.code} • {c.symbol}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <button onClick={toggle} className="hidden md:flex items-center text-slate-600 hover:text-slate-900 p-1.5 rounded-md hover:bg-slate-100">{dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button>
            <Button onClick={() => setCartOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white relative"><ShoppingCart className="w-4 h-4 mr-1.5" />Cart{totalCount > 0 && (<span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{totalCount}</span>)}</Button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-1.5 text-slate-700">{mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </div>

        {/* Mega Menus */}
        {megaMS && (
          <div onMouseEnter={() => setMegaMS(true)} onMouseLeave={() => setMegaMS(false)} className="absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-7 grid grid-cols-4 gap-6">
              {Object.entries(navMicrosoft).map(([cat, groups]) => (
                <div key={cat}>
                  <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">{cat}</h4>
                  <div className="space-y-3">
                    {groups.map((g) => (
                      <div key={g.group}>
                        <div className="text-sm font-semibold text-slate-900 mb-1">{g.group}</div>
                        <ul className="space-y-1">
                          {g.items.map((it) => (<li key={it}><Link to={`/product/${slugify(it)}`} className="text-xs text-slate-600 hover:text-blue-700 block py-0.5">{it}</Link></li>))}
                        </ul>
                      </div>
                    ))}
                    <Link to="/shop" className="text-xs text-blue-700 font-semibold hover:underline inline-block mt-1">All {cat.replace("OFFICE FOR ", "Office for ").replace("WINDOWS", "Windows").replace("APPS", "Microsoft Apps")} →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {megaAV && (
          <div onMouseEnter={() => setMegaAV(true)} onMouseLeave={() => setMegaAV(false)} className="absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-7 grid grid-cols-2 gap-8">
              {Object.entries(navAntivirus).map(([brand, items]) => (
                <div key={brand}>
                  <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">{brand}</h4>
                  <Link to="/shop" className="text-sm font-semibold text-slate-900 hover:text-blue-700 mb-2 block">All {brand.charAt(0) + brand.slice(1).toLowerCase()}</Link>
                  <ul className="space-y-1.5">
                    {items.map((it) => (<li key={it}><Link to={`/product/${slugify(it)}`} className="text-xs text-slate-600 hover:text-blue-700 block py-0.5">{it}</Link></li>))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 px-4 py-3 space-y-1 bg-white">
            {["Microsoft Products", "Antivirus", "Request a Quote", "Shop"].map((x) => (<Link key={x} to="/shop" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-700">{x}</Link>))}
          </div>
        )}
      </div>
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
};

export default Header;
