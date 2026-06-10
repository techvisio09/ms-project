import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { blogPosts } from "../mock";
import { FileText } from "lucide-react";

const Blog = () => (
  <>
    <Header />
    <section className="bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="text-xs font-bold tracking-[0.2em] text-blue-700 mb-3">BLOG</div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">Tips & Guides</h1>
        <p className="mt-3 text-slate-600">Get the most out of your Microsoft software with our helpful articles.</p>
      </div>
    </section>
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
        {blogPosts.map((p) => (
          <Link key={p.id} to="/blog" className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="aspect-[16/10] overflow-hidden bg-slate-100">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2"><FileText className="w-3.5 h-3.5 text-blue-600" /><span>{p.date}</span><span>•</span><span>{p.readTime}</span></div>
              <h3 className="font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition line-clamp-2">{p.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
    <Footer />
  </>
);

export default Blog;
