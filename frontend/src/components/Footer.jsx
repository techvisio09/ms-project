import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Shield, Lock, Star, ShieldCheck, Zap, Users, Headphones, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { COMPANY } from "../data/company";
import { useToast } from "../hooks/use-toast";
import PaymentRow from "./PaymentIcons";

const Footer = () => {
  const [emailTop, setEmailTop] = useState("");
  const [emailBot, setEmailBot] = useState("");
  const { toast } = useToast();
  const submit = (val, setter) => (e) => { e.preventDefault(); if (!val) return; toast({ title: "Subscribed!", description: "You'll receive exclusive deals soon." }); setter(""); };

  const products = [{ n: "Microsoft Office 2024", s: "microsoft-office-2024" }, { n: "Microsoft Office 2021", s: "microsoft-office-2021" }, { n: "Microsoft Office 2019", s: "microsoft-office-2019" }, { n: "Microsoft Project", s: "microsoft-project" }, { n: "Microsoft Visio", s: "microsoft-visio" }, { n: "Office for Mac", s: "office-for-mac" }, { n: "Windows OS", s: "windows-os" }];
  const support = ["my-account", "help-center", "installation-guide", "activation-help", "faqs", "contact-us", "returns-refunds"];
  const supportLabels = { "my-account": "My Account", "help-center": "Help Center", "installation-guide": "Installation Guide", "activation-help": "Activation Help", faqs: "FAQs", "contact-us": "Contact Us", "returns-refunds": "Returns & Refunds" };
  const company = [{ n: "About Us", to: "/about-us" }, { n: "Why Choose Us", to: "/page/why-choose-us" }, { n: "Customer Reviews", to: "/page/customer-reviews" }, { n: "Blog", to: "/blog" }, { n: "Affiliate Program", to: "/page/affiliate-program" }, { n: "Disclaimer", to: "/disclaimer" }];

  return (
    <footer className="bg-[#0c1424] text-slate-300">
      {/* Top newsletter */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h3 className="text-3xl lg:text-4xl font-bold text-white">Join our list and save up to <span className="text-blue-400">81%</span></h3>
          <p className="mt-2 text-slate-400">Subscribe and receive exclusive weekly deals straight to your inbox!</p>
          <form onSubmit={submit(emailTop, setEmailTop)} className="mt-5 max-w-md mx-auto flex gap-2">
            <Input value={emailTop} onChange={(e) => setEmailTop(e.target.value)} type="email" required placeholder="Enter your email" className="h-12 rounded-full px-5 bg-white text-slate-900" />
            <Button type="submit" className="h-12 px-6 rounded-full bg-blue-600 hover:bg-blue-700 font-semibold">Join</Button>
          </form>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />Genuine Products</span>
            <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-amber-400" />Instant Delivery</span>
            <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-blue-400" />50,000+ Customers</span>
            <span className="flex items-center gap-1.5"><Headphones className="w-3.5 h-3.5 text-purple-400" />Expert Support</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md" style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>U</div>
              <div className="leading-tight"><div className="font-bold text-white text-lg">{COMPANY.brand}</div><div className="text-[10px] text-slate-400 tracking-wider font-semibold">AUTHORIZED RESELLER</div></div>
            </Link>
            <p className="text-sm text-slate-400 mb-4 max-w-md">Your trusted source for genuine Microsoft Office licenses at unbeatable prices. Instant delivery, lifetime licenses, and professional support.</p>

            <div className="mb-5">
              <div className="text-white text-sm font-semibold mb-2">Subscribe for Deals</div>
              <form onSubmit={submit(emailBot, setEmailBot)} className="flex gap-2 max-w-sm">
                <Input value={emailBot} onChange={(e) => setEmailBot(e.target.value)} type="email" required placeholder="Enter your email" className="h-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700 h-10"><ArrowRight className="w-4 h-4" /></Button>
              </form>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-blue-400" /><a href={`tel:${COMPANY.phone}`} className="hover:text-white">{COMPANY.phone}</a></div>
              <div className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-blue-400" /><a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a></div>
              <div className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-blue-400" /><span>{COMPANY.address}, {COMPANY.city}, {COMPANY.state} {COMPANY.zip}</span></div>
              <div className="flex items-start gap-2 text-slate-400"><span className="w-4" />{COMPANY.hours}</div>
            </div>

            <div className="flex items-center gap-3 mt-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (<a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"><Icon className="w-4 h-4" /></a>))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Products</h4>
            <ul className="space-y-2 text-sm">{products.map((p) => (<li key={p.s}><Link to={`/page/${p.s}`} className="hover:text-white">{p.n}</Link></li>))}</ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Support</h4>
            <ul className="space-y-2 text-sm">{support.map((s) => (<li key={s}><Link to={`/page/${s}`} className="hover:text-white">{supportLabels[s]}</Link></li>))}</ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm">{company.map((c) => (<li key={c.n}><Link to={c.to} className="hover:text-white">{c.n}</Link></li>))}</ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 grid md:grid-cols-3 gap-6 items-center">
          <div>
            <div className="text-white text-sm font-semibold mb-2">Secure Payments</div>
            <div className="flex items-center gap-3 text-xs text-slate-400"><span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-emerald-400" />SSL Encrypted Checkout</span><span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-blue-400" />100% Secure</span></div>
            <div className="mt-3"><PaymentRow /></div>
          </div>
          <div className="md:text-center">
            <div className="inline-flex items-center gap-2"><div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div><span className="text-white font-bold">4.6/5</span></div>
            <div className="text-xs text-slate-400">5,519+ verified reviews</div>
            <a href="#" className="text-xs text-blue-400 hover:underline">See all reviews →</a>
          </div>
          <div className="md:text-right text-xs text-slate-400">
            <div className="flex md:justify-end gap-2 mb-2">
              <span className="px-2 py-1 bg-slate-800 rounded text-[10px]">Microsoft Verified</span>
              <span className="px-2 py-1 bg-slate-800 rounded text-[10px]">PCI Compliant</span>
            </div>
            <div>Authorized Reseller • 5+ Years</div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400 space-y-3 text-center">
          <p className="max-w-3xl mx-auto">Microsoft®, Office®, and Windows® are trademarks of Microsoft Corporation. {COMPANY.legal} is independent of and not affiliated with Microsoft Corporation.</p>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-2">
            {[
              ["Disclaimer", "/disclaimer"],
              ["Privacy Policy", "/page/privacy-policy"],
              ["Terms of Service", "/page/terms-of-service"],
              ["Refund Policy", "/page/refund-policy"],
              ["Shipping & Delivery", "/page/shipping-delivery"],
              ["Payment Policy", "/page/payment-policy"],
              ["Cookie Policy", "/page/cookie-policy"],
              ["Do Not Sell My Info", "/page/do-not-sell"],
              ["Sitemap", "/sitemap"],
            ].map(([label, to], i, arr) => (
              <React.Fragment key={label}>
                <Link to={to} className="hover:text-white" data-testid={`footer-legal-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{label}</Link>
                {i < arr.length - 1 && <span className="text-slate-600">|</span>}
              </React.Fragment>
            ))}
          </div>
          <div>© {new Date().getFullYear()} {COMPANY.legal}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
