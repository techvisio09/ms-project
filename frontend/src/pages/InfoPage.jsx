import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { supportContent, COMPANY } from "../data/company";
import { supportPages } from "../data/supportPages";
import SupportPage from "./SupportPage";
import { products, businessProducts, allProducts } from "../mock";
import ProductCard from "../components/ProductCard";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";

const categoryFilters = {
  "microsoft-office-2024": (p) => /2024/i.test(p.name) && !/visio|project/i.test(p.name),
  "microsoft-office-2021": (p) => /2021/i.test(p.name) && !/visio|project/i.test(p.name),
  "microsoft-office-2019": (p) => /2019/i.test(p.name),
  "microsoft-project": (p) => /project/i.test(p.name),
  "microsoft-visio": (p) => /visio/i.test(p.name),
  "office-for-mac": (p) => /\(mac\)/i.test(p.name),
  "windows-os": (p) => /windows 1[01]/i.test(p.name),
  // Granular Office for PC
  "office-2024-pc": (p) => /office.*2024/i.test(p.name) && !/\(mac\)/i.test(p.name) && !/visio|project/i.test(p.name),
  "office-2021-pc": (p) => /office.*2021|word 2021|excel 2021/i.test(p.name) && !/\(mac\)/i.test(p.name),
  "office-2019-pc": (p) => /office.*2019/i.test(p.name) && !/\(mac\)/i.test(p.name),
  "office-for-pc": (p) => /office|word|excel/i.test(p.name) && !/\(mac\)/i.test(p.name) && !/visio|project/i.test(p.name),
  // Granular Office for Mac
  "office-2024-mac": (p) => /2024/i.test(p.name) && /\(mac\)/i.test(p.name),
  "office-2021-mac": (p) => /2021/i.test(p.name) && /\(mac\)/i.test(p.name),
  "office-2019-mac": (p) => /2019/i.test(p.name) && /\(mac\)/i.test(p.name),
  // Granular Windows
  "windows-11": (p) => /windows 11/i.test(p.name),
  "windows-10": (p) => /windows 10/i.test(p.name),
  // Apps
  "microsoft-apps": (p) => /project|visio/i.test(p.name),
  // Antivirus
  bitdefender: (p) => /bitdefender/i.test(p.name),
  mcafee: (p) => /mcafee/i.test(p.name),
};

const categoryTitles = {
  "microsoft-office-2024": "Microsoft Office 2024",
  "microsoft-office-2021": "Microsoft Office 2021",
  "microsoft-office-2019": "Microsoft Office 2019",
  "microsoft-project": "Microsoft Project",
  "microsoft-visio": "Microsoft Visio",
  "office-for-mac": "Office for Mac",
  "windows-os": "Windows OS",
  "office-2024-pc": "Office 2024 (PC)",
  "office-2021-pc": "Office 2021 (PC)",
  "office-2019-pc": "Office 2019 (PC)",
  "office-for-pc": "Office for PC",
  "office-2024-mac": "Office 2024 for Mac",
  "office-2021-mac": "Office 2021 for Mac",
  "office-2019-mac": "Office 2019 for Mac",
  "windows-11": "Windows 11",
  "windows-10": "Windows 10",
  "microsoft-apps": "Microsoft Apps",
  bitdefender: "Bitdefender Antivirus",
  mcafee: "McAfee Antivirus",
};

const InfoPage = () => {
  const { slug } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  // Category page
  if (categoryFilters[slug]) {
    const merged = allProducts;
    const seen = new Set();
    const all = merged.filter((p) => { if (seen.has(p.name)) return false; seen.add(p.name); return true; });
    const list = all.filter(categoryFilters[slug]);
    return (
      <>
        <Header />
        <section className="bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="text-sm text-slate-500 mb-3"><Link to="/" className="hover:text-blue-700">Home</Link> / <span className="text-slate-900">{categoryTitles[slug]}</span></div>
            <h1 className="text-4xl font-bold text-slate-900">{categoryTitles[slug]}</h1>
            <p className="mt-2 text-slate-600">{list.length} products available • Genuine, lifetime licenses with instant delivery.</p>
          </div>
        </section>
        <section className="py-10">
          <div className="max-w-7xl mx-auto px-4">
            {list.length === 0 ? (
              <div className="text-center py-20 text-slate-500">No products in this category yet.<div className="mt-3"><Link to="/shop"><Button variant="outline">Browse all products</Button></Link></div></div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            )}
          </div>
        </section>
        <Footer />
      </>
    );
  }

  // Rich support pages (My Account, Help Center, Installation Guide, etc.)
  if (supportPages[slug]) return <SupportPage slug={slug} />;

  // Support / Company info pages
  const content = supportContent[slug];
  if (!content) {
    return (<><Header /><div className="max-w-3xl mx-auto px-4 py-20 text-center"><h1 className="text-3xl font-bold text-slate-900">Page Not Found</h1><Link to="/"><Button className="mt-5 bg-blue-600 hover:bg-blue-700">Back to Home</Button></Link></div><Footer /></>);
  }

  return (
    <>
      <Header />
      <section className="bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-14">
          <div className="text-sm text-slate-500 mb-3"><Link to="/" className="hover:text-blue-700">Home</Link> / <span className="text-slate-900">{content.title}</span></div>
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">{content.title}</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4">
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-700 text-lg leading-relaxed">{content.body}</p>
          </div>
          {(slug === "contact-us" || slug === "help-center") && (
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              <a href={`tel:${COMPANY.phone}`} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition"><Phone className="w-5 h-5 text-blue-600 mb-2" /><div className="font-semibold text-slate-900">Call Us</div><div className="text-sm text-slate-600">{COMPANY.phone}</div></a>
              <a href={`mailto:${COMPANY.email}`} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition"><Mail className="w-5 h-5 text-blue-600 mb-2" /><div className="font-semibold text-slate-900">Email Us</div><div className="text-sm text-slate-600 break-all">{COMPANY.email}</div></a>
              <div className="bg-white border border-slate-200 rounded-xl p-5"><MapPin className="w-5 h-5 text-blue-600 mb-2" /><div className="font-semibold text-slate-900">Visit Us</div><div className="text-sm text-slate-600">{COMPANY.address}<br />{COMPANY.city}, {COMPANY.state} {COMPANY.zip}</div></div>
            </div>
          )}
          <div className="mt-10 p-6 bg-blue-50 rounded-xl flex items-center justify-between flex-wrap gap-3">
            <div><div className="font-semibold text-slate-900">Need more help?</div><div className="text-sm text-slate-600">Our support team is available {COMPANY.hours}</div></div>
            <Link to="/page/contact-us"><Button className="bg-blue-600 hover:bg-blue-700">Contact Support <ArrowRight className="w-4 h-4 ml-1.5" /></Button></Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default InfoPage;
