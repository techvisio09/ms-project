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

const VolumePricingCard = () => (
  <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-5 text-white" data-testid="volume-pricing-card">
    <h4 className="font-bold text-base">Volume Pricing</h4>
    <p className="text-xs text-blue-100 mt-1.5 leading-relaxed">Exclusive discounts on bulk licenses for teams and businesses.</p>
    <Link to="/page/contact-us" className="inline-flex items-center gap-1 bg-white text-blue-700 text-xs font-bold px-3.5 py-2 rounded-full mt-3 hover:bg-blue-50 transition" data-testid="volume-quote-btn">Request a Quote</Link>
    <div className="border-t border-white/20 mt-4 pt-3">
      <p className="text-xs font-semibold">Have a Question?</p>
      <p className="text-[11px] text-blue-100 mt-0.5">Call Mon–Fri 9 AM–6 PM EST</p>
      <a href={`tel:${COMPANY.phone}`} className="block text-sm font-bold mt-1 hover:underline" data-testid="volume-phone-link">{COMPANY.phone}</a>
      <p className="text-[11px] text-blue-100 mt-0.5">or chat with a sales expert</p>
    </div>
  </div>
);

const Header = () => {
  const { totalCount } = useCart();
  const { code, setCurrency } = useCurrency();
  const { dark, toggle } = useTheme();
  const [copied, setCopied] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [megaMS, setMegaMS] = useState(false);
  const [megaAV, setMegaAV] = useState(false);
  const closeTimer = React.useRef(null);
  const cancelClose = () => { if (closeTimer.current) clearTimeout(closeTimer.current); };
  const openMS = () => { cancelClose(); setMegaMS(true); setMegaAV(false); };
  const openAV = () => { cancelClose(); setMegaAV(true); setMegaMS(false); };
  const scheduleClose = () => { cancelClose(); closeTimer.current = setTimeout(() => { setMegaMS(false); setMegaAV(false); }, 250); };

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
            <div className="relative w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md" style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>U<span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" /></div>
            <div className="leading-tight"><div className="font-bold text-slate-900 text-lg">{COMPANY.brand}</div><div className="text-[10px] text-slate-500 tracking-wider font-semibold">AUTHORIZED RESELLER</div></div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={scheduleClose}>
            <button onMouseEnter={openMS} className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm flex items-center gap-1">Microsoft Products <ChevronDown className="w-3.5 h-3.5" /></button>
            <button onMouseEnter={openAV} className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm flex items-center gap-1">Antivirus <ChevronDown className="w-3.5 h-3.5" /></button>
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

        {/* Mega Menus - simplified: only category/year names */}
        {megaMS && (
          <div onMouseEnter={cancelClose} onMouseLeave={scheduleClose} className="absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-7 grid grid-cols-5 gap-6">
              {/* Office for PC */}
              <div>
                <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">OFFICE FOR PC</h4>
                <ul className="space-y-2">
                  <li><Link to="/category/office-2024-pc" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Office 2024</Link></li>
                  <li><Link to="/category/office-2021-pc" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Office 2021</Link></li>
                  <li><Link to="/category/office-2019-pc" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Office 2019</Link></li>
                  <li className="pt-1"><Link to="/category/office-for-pc" className="text-xs text-blue-700 font-semibold hover:underline">All Office for PC →</Link></li>
                </ul>
              </div>
              {/* Office for Mac */}
              <div>
                <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">OFFICE FOR MAC</h4>
                <ul className="space-y-2">
                  <li><Link to="/category/office-2024-mac" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Office 2024 for Mac</Link></li>
                  <li><Link to="/category/office-2021-mac" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Office 2021 for Mac</Link></li>
                  <li><Link to="/category/office-2019-mac" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Office 2019 for Mac</Link></li>
                  <li className="pt-1"><Link to="/category/office-for-mac" className="text-xs text-blue-700 font-semibold hover:underline">All Office for Mac →</Link></li>
                </ul>
              </div>
              {/* Windows */}
              <div>
                <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">WINDOWS</h4>
                <ul className="space-y-2">
                  <li><Link to="/category/windows-11" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Windows 11</Link></li>
                  <li><Link to="/category/windows-10" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Windows 10</Link></li>
                  <li className="pt-1"><Link to="/category/windows-os" className="text-xs text-blue-700 font-semibold hover:underline">All Windows →</Link></li>
                </ul>
              </div>
              {/* Apps */}
              <div>
                <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">APPS</h4>
                <ul className="space-y-2">
                  <li><Link to="/category/microsoft-project" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Microsoft Project</Link></li>
                  <li><Link to="/category/microsoft-visio" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block">Microsoft Visio</Link></li>
                  <li className="pt-1"><Link to="/category/microsoft-apps" className="text-xs text-blue-700 font-semibold hover:underline">All Microsoft Apps →</Link></li>
                </ul>
              </div>
              {/* Volume Pricing */}
              <VolumePricingCard />
            </div>
          </div>
        )}
        {megaAV && (
          <div onMouseEnter={cancelClose} onMouseLeave={scheduleClose} className="absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-7 grid grid-cols-3 gap-8">
              <div>
                <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">BITDEFENDER</h4>
                <Link to="/category/bitdefender" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block mb-1">All Bitdefender</Link>
                <p className="text-xs text-slate-500">VPN, Antivirus for Mac & Small Office Security</p>
              </div>
              <div>
                <h4 className="text-[11px] font-bold tracking-wider text-blue-700 mb-3">MCAFEE</h4>
                <Link to="/category/mcafee" className="text-sm font-semibold text-slate-900 hover:text-blue-700 block mb-1">All McAfee</Link>
                <p className="text-xs text-slate-500">McAfee+ Premium Individual & Family Plans</p>
              </div>
              <VolumePricingCard />
            </div>
          </div>
        )}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white max-h-[75vh] overflow-y-auto" data-testid="mobile-menu">
            <div className="px-4 py-3 space-y-1">
              {/* Microsoft Products */}
              <button
                onClick={() => setMobileGroup(mobileGroup === "ms" ? null : "ms")}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-blue-50 text-sm font-medium text-slate-800"
                data-testid="mobile-ms-toggle"
              >
                Microsoft Products <ChevronDown className={`w-4 h-4 transition-transform ${mobileGroup === "ms" ? "rotate-180" : ""}`} />
              </button>
              {mobileGroup === "ms" && (
                <div className="pl-4 pb-1 space-y-0.5">
                  {[
                    ["Office 2024 (PC)", "/category/office-2024-pc"],
                    ["Office 2021 (PC)", "/category/office-2021-pc"],
                    ["Office 2019 (PC)", "/category/office-2019-pc"],
                    ["Office for Mac", "/category/office-for-mac"],
                    ["Windows 11", "/category/windows-11"],
                    ["Windows 10", "/category/windows-10"],
                    ["Microsoft Project", "/category/microsoft-project"],
                    ["Microsoft Visio", "/category/microsoft-visio"],
                  ].map(([label, to]) => (
                    <Link key={to} to={to} onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-600">{label}</Link>
                  ))}
                </div>
              )}

              {/* Antivirus */}
              <button
                onClick={() => setMobileGroup(mobileGroup === "av" ? null : "av")}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-blue-50 text-sm font-medium text-slate-800"
                data-testid="mobile-av-toggle"
              >
                Antivirus <ChevronDown className={`w-4 h-4 transition-transform ${mobileGroup === "av" ? "rotate-180" : ""}`} />
              </button>
              {mobileGroup === "av" && (
                <div className="pl-4 pb-1 space-y-0.5">
                  <Link to="/category/bitdefender" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-600">Bitdefender</Link>
                  <Link to="/category/mcafee" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-600">McAfee</Link>
                </div>
              )}

              <Link to="/page/contact-us" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-md hover:bg-blue-50 text-sm font-medium text-slate-800">Request a Quote</Link>
              <Link to="/shop" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-md hover:bg-blue-50 text-sm font-medium text-slate-800">Shop</Link>
              <Link to="/disclaimer" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-md hover:bg-blue-50 text-sm font-medium text-slate-800" data-testid="mobile-disclaimer-link">Disclaimer</Link>

              {/* Have a Question? */}
              <div className="mx-3 mt-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-4 text-white" data-testid="mobile-question-card">
                <p className="text-sm font-semibold">Have a Question?</p>
                <p className="text-[11px] text-blue-100 mt-0.5">Call Mon–Fri 9 AM–6 PM EST</p>
                <a href={`tel:${COMPANY.phone}`} className="block text-base font-bold mt-1">{COMPANY.phone}</a>
                <p className="text-[11px] text-blue-100 mt-0.5">or chat with a sales expert</p>
              </div>

              {/* Utilities */}
              <div className="border-t border-slate-100 mt-2 pt-3 pb-2 px-3 flex items-center justify-between gap-3">
                <button className="flex items-center gap-1.5 text-sm text-slate-700" data-testid="mobile-ask-ai"><Sparkles className="w-4 h-4 text-blue-600" />Ask AI</button>
                <div className="flex items-center gap-1" data-testid="mobile-currency-row">
                  {Object.values(CURRENCIES).map((c) => (
                    <button
                      key={c.code}
                      onClick={() => setCurrency(c.code)}
                      className={`text-[11px] font-semibold px-2 py-1 rounded-md border ${code === c.code ? "bg-blue-600 border-blue-600 text-white" : "border-slate-200 text-slate-600"}`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
                <button onClick={toggle} className="text-slate-600 p-1.5 rounded-md hover:bg-slate-100" data-testid="mobile-theme-toggle">{dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button>
              </div>
            </div>
          </div>
        )}
      </div>
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
};

export default Header;
