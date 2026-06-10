import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Shield, Award, Lock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0c1424] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md"
                style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>G</div>
              <div className="leading-tight">
                <div className="font-bold text-white text-lg">Gosoftware</div>
                <div className="text-[10px] text-slate-400 tracking-wider font-semibold">AUTHORIZED RESELLER</div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 mb-4 max-w-md">Your trusted source for genuine Microsoft Office licenses. Instant digital delivery, lifetime licenses, and professional support since 2020.</p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Products</h4>
            <ul className="space-y-2 text-sm">
              {["Office 2024", "Office 2021", "Office for Mac", "Windows OS", "Microsoft Visio", "Antivirus"].map((x) => (
                <li key={x}><Link to="/shop" className="hover:text-white">{x}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><a href="#" className="hover:text-white">Reviews</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-blue-400" /><a href="tel:1-888-632-9902" className="hover:text-white">1-888-632-9902</a></li>
              <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-blue-400" /><a href="mailto:support@gosoftwarebuy.com" className="hover:text-white">support@gosoftwarebuy.com</a></li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-blue-400" /><span>Mon-Sat, 9-6 EST</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-400" />SSL Secured Checkout</div>
          <div className="flex items-center gap-2"><Award className="w-4 h-4 text-blue-400" />Microsoft Verified</div>
          <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-purple-400" />PCI Compliant</div>
          <div className="flex items-center gap-2">★ Shopper Approved 4.6/5</div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} Gosoftware. All rights reserved. Microsoft and Microsoft Office are trademarks of Microsoft Corporation.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
