import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Phone, Star, Zap, ChevronDown, Sparkles, Globe, Moon, Menu, X, Copy, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { useCart } from "../context/CartContext";
import CartSheet from "./CartSheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../components/ui/navigation-menu";

const Header = () => {
  const { totalCount } = useCart();
  const [copied, setCopied] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText("GSOFT20");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Promo bar */}
      {showPromo && (
        <div className="relative w-full text-white text-sm"
          style={{ background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 50%, #6366f1 100%)" }}>
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3 flex-wrap">
            <span className="font-medium">Save up to 20% on Microsoft Office 2024!</span>
            <button onClick={copyCode} className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-md text-xs font-semibold transition">
              GSOFT20 {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <Link to="/shop" className="underline underline-offset-2 hover:opacity-90 font-semibold">Shop Now &rsaquo;</Link>
          </div>
          <button onClick={() => setShowPromo(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Trust bar */}
      <div className="bg-[#0c1424] text-slate-200 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />100% Genuine Microsoft Products</div>
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
              </div>
              <span className="font-semibold">4.6/5</span>
              <a href="#reviews" className="text-slate-300 hover:text-white">(4,722+ Reviews)</a>
            </div>
            <div className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-yellow-400" />Instant Digital Delivery</div>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-semibold">★ #1 Software Store</span>
            <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-[11px] font-semibold">5 YRS</span>
            <a href="tel:1-888-632-9902" className="flex items-center gap-1.5 hover:text-white"><Phone className="w-3.5 h-3.5" />1-888-632-9902</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md"
              style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>
              G
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-slate-900 text-lg">Gosoftware</div>
              <div className="text-[10px] text-slate-500 tracking-wider font-semibold">AUTHORIZED RESELLER</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-slate-700 font-medium">Microsoft Products</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid grid-cols-2 gap-2 p-4 w-[480px]">
                      {["Microsoft Office 2024", "Microsoft Office 2021", "Office For Mac", "Microsoft Project", "Microsoft Visio", "Windows OS"].map((x) => (
                        <Link key={x} to="/shop" className="px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-700 hover:text-blue-700">{x}</Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-slate-700 font-medium">Antivirus</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-2 p-4 w-[280px]">
                      <Link to="/shop" className="px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-700">McAfee Antivirus</Link>
                      <Link to="/shop" className="px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-700">All Antivirus</Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Link to="/shop" className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm">Request a Quote</Link>
            <Link to="/shop" className="px-4 py-2 text-slate-700 font-medium hover:text-blue-700 text-sm">Shop</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-1.5 text-sm text-slate-700 hover:text-blue-700">
              <Sparkles className="w-4 h-4 text-blue-600" />Ask AI
            </button>
            <button className="hidden md:flex items-center gap-1.5 text-sm text-slate-700 hover:text-blue-700">
              <Globe className="w-4 h-4" />USD
            </button>
            <button className="hidden md:flex items-center text-slate-600 hover:text-slate-900 p-1.5 rounded-md hover:bg-slate-100">
              <Moon className="w-4 h-4" />
            </button>
            <Button onClick={() => setCartOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white relative">
              <ShoppingCart className="w-4 h-4 mr-1.5" />Cart
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{totalCount}</span>
              )}
            </Button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-1.5 text-slate-700">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 px-4 py-3 space-y-1 bg-white">
            {["Microsoft Products", "Antivirus", "Request a Quote", "Shop"].map((x) => (
              <Link key={x} to="/shop" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-md hover:bg-blue-50 text-sm text-slate-700">{x}</Link>
            ))}
          </div>
        )}
      </div>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
};

export default Header;
