import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { products, businessProducts, allProducts, appIcons } from "../mock";
import { useCurrency } from "../context/CurrencyContext";
import { Star, ShieldCheck, Zap, Download, RotateCcw, Check, ShoppingCart, Headphones } from "lucide-react";
import { Button } from "../components/ui/button";
import { useCart } from "../context/CartContext";
import { useToast } from "../hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const ProductDetail = () => {
  const { id } = useParams();
  const all = [...products, ...businessProducts, ...allProducts];
  const product = all.find((p) => p.id === id) || products[0];
  const { addToCart } = useCart();
  const { format } = useCurrency();
  const { toast } = useToast();

  React.useEffect(() => { window.scrollTo(0, 0); }, [id]);
  const navigate = useNavigate();

  const addAndToast = () => {
    addToCart(product);
    toast({ title: "Added to cart", description: product.name });
  };
  const buyNow = () => { addToCart(product); navigate("/cart"); };

  return (
    <>
      <Header />
      <main className="bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-sm text-slate-500 mb-6"><Link to="/" className="hover:text-blue-700">Home</Link> / <Link to="/shop" className="hover:text-blue-700">Shop</Link> / <span className="text-slate-900">{product.name}</span></div>

          <div className="grid lg:grid-cols-2 gap-10 bg-white rounded-2xl p-6 lg:p-10 border border-slate-200">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50/40 rounded-2xl p-8 flex items-center justify-center">
              <img src={product.image} alt={product.name} className="max-h-[420px] object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{product.platform || "Windows"}</span>
                {product.badge && <span className="text-xs font-semibold bg-orange-50 text-orange-700 px-2 py-0.5 rounded">{product.badge}</span>}
              </div>
              <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 5) ? "fill-yellow-400 text-yellow-400" : "text-slate-200 fill-slate-200"}`} />)}</div>
                <span className="text-sm font-semibold">{product.rating || "5.0"}</span>
                <span className="text-sm text-slate-500">({product.reviews || 0} reviews)</span>
              </div>

              <div className="flex items-baseline gap-3 mt-5">
                <span className="text-4xl font-bold text-blue-700">{format(product.price)}</span>
                {product.originalPrice && <span className="text-lg text-slate-400 line-through">{format(product.originalPrice)}</span>}
              </div>

              {product.apps && product.apps.length > 0 && (
                <div className="flex items-center gap-2 mt-5 p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600 mr-2">Includes:</span>
                  {product.apps.map((a) => <img key={a} src={appIcons[a]} alt={a} className="w-8 h-8 object-contain" />)}
                </div>
              )}

              <ul className="mt-6 space-y-2">
                {["100% Genuine Microsoft License Key", "Lifetime perpetual license", "Instant digital delivery 15-30 min", "180-day money-back guarantee"].map((x) => (
                  <li key={x} className="flex items-center gap-2 text-sm text-slate-700"><span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><Check className="w-3 h-3" /></span>{x}</li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button onClick={addAndToast} size="lg" className="bg-blue-600 hover:bg-blue-700 rounded-full h-12 px-7"><ShoppingCart className="w-4 h-4 mr-1.5" />Add to Cart</Button>
                <Button onClick={buyNow} size="lg" variant="outline" className="rounded-full h-12 px-7">Buy Now</Button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 pt-6 border-t border-slate-200">
                {[{ i: Zap, t: "Instant Delivery", c: "text-amber-500" }, { i: ShieldCheck, t: "100% Genuine", c: "text-emerald-500" }, { i: RotateCcw, t: "180-Day Refund", c: "text-rose-500" }, { i: Headphones, t: "Expert Support", c: "text-purple-500" }].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-700"><f.i className={`w-4 h-4 ${f.c}`} />{f.t}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 bg-white rounded-2xl border border-slate-200 p-6 lg:p-10">
            <Tabs defaultValue="description">
              <TabsList className="bg-slate-100">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="requirements">System Requirements</TabsTrigger>
                <TabsTrigger value="installation">Installation</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-6 text-slate-700 leading-relaxed">
                <p>{product.name} provides everything you need to be productive at home, school or work. Get the latest versions of Word, Excel, PowerPoint and more, with a one-time purchase that gives you perpetual access — no subscription required. Receive your license key by email within 15-30 minutes and download directly from Microsoft.</p>
              </TabsContent>
              <TabsContent value="requirements" className="mt-6 text-slate-700">
                <ul className="list-disc list-inside space-y-1.5 text-sm">
                  <li>OS: Windows 10/11 or macOS 11 and later</li>
                  <li>Processor: 1.6 GHz, 2-core (recommended)</li>
                  <li>RAM: 4 GB minimum</li>
                  <li>Disk: 4 GB available space</li>
                  <li>Internet connection required for activation</li>
                </ul>
              </TabsContent>
              <TabsContent value="installation" className="mt-6 text-slate-700 text-sm">
                <ol className="list-decimal list-inside space-y-1.5">
                  <li>Receive your license key via email after purchase.</li>
                  <li>Sign in to your Microsoft account and redeem the key.</li>
                  <li>Download Office directly from Microsoft.</li>
                  <li>Install and activate using your provided product key.</li>
                </ol>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProductDetail;
