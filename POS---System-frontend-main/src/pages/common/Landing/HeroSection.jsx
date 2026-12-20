import React, { useMemo, useState } from "react";
import { Button } from "../../../components/ui/button";
import {
  ArrowRight,
  Check,
  CreditCard,
  Minus,
  Plus,
  Receipt,
  ShieldCheck,
  Smartphone,
  Store,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router";

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Arabica Roast 250g", sku: "SKU-104", price: 420, category: "Beverages" },
  { id: 2, name: "Wildflower Honey 500g", sku: "SKU-219", price: 360, category: "Pantry" },
  { id: 3, name: "Artisan Sourdough", sku: "SKU-087", price: 180, category: "Bakery" },
  { id: 4, name: "Cold Brew 4-Pack", sku: "SKU-312", price: 540, category: "Beverages" },
];

const PAYMENT_METHODS = [
  { id: "UPI", label: "UPI", icon: <Smartphone className="w-3.5 h-3.5" /> },
  { id: "CARD", label: "Card", icon: <CreditCard className="w-3.5 h-3.5" /> },
  { id: "CASH", label: "Cash", icon: <Wallet className="w-3.5 h-3.5" /> },
];

const HeroSection = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([
    { ...SAMPLE_PRODUCTS[0], qty: 1 },
    { ...SAMPLE_PRODUCTS[2], qty: 2 },
  ]);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [billCompleted, setBillCompleted] = useState(false);

  const addToCart = (product) => {
    setBillCompleted(false);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setBillCompleted(false);
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const { subtotal, gst, total } = useMemo(() => {
    const sub = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = Math.round(sub * 0.18);
    return { subtotal: sub, gst: tax, total: sub + tax };
  }, [cart]);

  const handleCompleteSampleBill = () => {
    if (cart.length === 0) return;
    setBillCompleted(true);
  };

  return (
    <section className="pt-28 pb-20 lg:pt-32 lg:pb-24 bg-background border-b border-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Editorial Value Proposition */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Multi-Store &amp; Branch Point of Sale
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-foreground leading-[1.08]">
              Billing, inventory, and branches—run from one calm counter.
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Inventa POS gives retail stores, supermarkets, and multi-branch teams fast
              GST-ready checkout, live stock synchronization, and role-based control for
              admins, branch managers, and cashiers.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Button
                onClick={() => navigate("/auth/onboarding")}
                size="lg"
                className="px-7 h-12 text-base font-semibold shadow-sm"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => navigate("/auth/login")}
                variant="outline"
                size="lg"
                className="px-7 h-12 text-base font-medium"
              >
                Sign In to Workspace
              </Button>
            </div>

            {/* Real Capability Pillars (No fabricated metrics) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border/80">
              <div className="flex items-start gap-2.5">
                <Store className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Multi-Branch</p>
                  <p className="text-xs text-muted-foreground">Central store &amp; branch sync</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Receipt className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground">GST-Ready Bills</p>
                  <p className="text-xs text-muted-foreground">UPI, Card, Cash &amp; PDF receipts</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Role-Based Access</p>
                  <p className="text-xs text-muted-foreground">Admin, Manager &amp; Cashier</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Interactive Live POS Terminal Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-card shadow-xl overflow-hidden">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-muted/40">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Interactive Counter Preview
                  </span>
                </div>
                <span className="font-mono-num text-xs text-muted-foreground">
                  Tap items to test billing
                </span>
              </div>

              <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-5">
                {/* Product Tap Grid */}
                <div className="sm:col-span-6 space-y-2.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Catalog
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {SAMPLE_PRODUCTS.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-between p-3 rounded-xl border border-border bg-background hover:border-primary/60 hover:bg-muted/40 transition-colors text-left group"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {product.name}
                          </p>
                          <p className="font-mono-num text-[11px] text-muted-foreground">
                            {product.sku} · {product.category}
                          </p>
                        </div>
                        <span className="font-mono-num text-sm font-semibold text-foreground">
                          ₹{product.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Receipt / Cart */}
                <div className="sm:col-span-6 flex flex-col justify-between rounded-xl border border-border bg-muted/25 p-4">
                  <div>
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-border">
                      <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Current Bill
                      </span>
                      <span className="font-mono-num text-xs text-muted-foreground">
                        {cart.reduce((s, i) => s + i.qty, 0)} items
                      </span>
                    </div>

                    {cart.length === 0 ? (
                      <p className="text-xs text-muted-foreground py-8 text-center">
                        Tap any item on the left to start a sample bill.
                      </p>
                    ) : (
                      <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between text-xs gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-foreground truncate">{item.name}</p>
                              <p className="font-mono-num text-[11px] text-muted-foreground">
                                ₹{item.price} × {item.qty}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => updateQty(item.id, -1)}
                                className="h-6 w-6 rounded border border-border bg-background flex items-center justify-center hover:bg-muted"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => updateQty(item.id, 1)}
                                className="h-6 w-6 rounded border border-border bg-background flex items-center justify-center hover:bg-muted"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Totals & Payment */}
                  <div className="pt-3 mt-3 border-t border-border space-y-2.5">
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Subtotal</span>
                        <span className="font-mono-num">₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>GST (18%)</span>
                        <span className="font-mono-num">₹{gst}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-foreground pt-1 border-t border-border/60">
                        <span>Total</span>
                        <span className="font-mono-num">₹{total}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {PAYMENT_METHODS.map(({ id, label, icon }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPaymentMethod(id)}
                          className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            paymentMethod === id
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {icon}
                          {label}
                        </button>
                      ))}
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={handleCompleteSampleBill}
                      disabled={cart.length === 0}
                      className="w-full font-medium"
                    >
                      {billCompleted ? (
                        <>
                          <Check className="w-4 h-4 mr-1.5" />
                          Paid ₹{total} via {paymentMethod}
                        </>
                      ) : (
                        `Charge ₹${total} (${paymentMethod})`
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
