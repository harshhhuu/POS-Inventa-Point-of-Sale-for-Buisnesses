import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  BarChart3,
  Users,
  Package,
  ChevronRight,
  Plus,
  Minus,
  Check,
  RotateCcw,
} from "lucide-react";

const DEMO_PRODUCTS = [
  { id: 1, name: "Basmati Rice 5kg", sku: "SKU-101", category: "Groceries", price: 540, stock: 42 },
  { id: 2, name: "Cold-Pressed Oil 1L", sku: "SKU-102", category: "Groceries", price: 290, stock: 28 },
  { id: 3, name: "Organic Green Tea", sku: "SKU-103", category: "Beverages", price: 185, stock: 12 },
  { id: 4, name: "Whole Wheat Flour 5kg", sku: "SKU-104", category: "Groceries", price: 245, stock: 64 },
  { id: 5, name: "Arabica Coffee 250g", sku: "SKU-105", category: "Beverages", price: 420, stock: 0 },
  { id: 6, name: "Wildflower Honey 500g", sku: "SKU-106", category: "Pantry", price: 360, stock: 19 },
  { id: 7, name: "Artisan Sourdough", sku: "SKU-107", category: "Bakery", price: 160, stock: 15 },
  { id: 8, name: "Almond Milk 1L", sku: "SKU-108", category: "Dairy", price: 220, stock: 31 },
];

const DEMO_CUSTOMERS = [
  { id: 1, initials: "RK", name: "Rajesh Kumar", email: "rajesh@example.com", phone: "+91 98765 40210", spent: 14500, last: "Today" },
  { id: 2, initials: "PS", name: "Priya Sharma", email: "priya@example.com", phone: "+91 98765 41210", spent: 9800, last: "2 days ago" },
  { id: 3, initials: "AP", name: "Amit Patel", email: "amit@example.com", phone: "+91 98765 42210", spent: 21400, last: "1 week ago" },
  { id: 4, initials: "SK", name: "Sneha Kapoor", email: "sneha@example.com", phone: "+91 98765 43210", spent: 6250, last: "2 weeks ago" },
];

const ANALYTICS_DATA = {
  weekly: {
    metrics: [
      { label: "Today's Sales", value: "₹12,450", pct: 68 },
      { label: "Weekly Revenue", value: "₹86,320", pct: 82 },
      { label: "Order Growth", value: "+18.5%", pct: 85 },
    ],
    bars: [
      { label: "Mon", height: 38 },
      { label: "Tue", height: 56 },
      { label: "Wed", height: 44 },
      { label: "Thu", height: 72 },
      { label: "Fri", height: 88 },
      { label: "Sat", height: 64 },
      { label: "Sun", height: 34 },
    ],
  },
  monthly: {
    metrics: [
      { label: "Monthly Sales", value: "₹3,42,800", pct: 76 },
      { label: "Avg. Ticket Size", value: "₹890", pct: 72 },
      { label: "Repeat Rate", value: "68.2%", pct: 68 },
    ],
    bars: [
      { label: "W1", height: 52 },
      { label: "W2", height: 66 },
      { label: "W3", height: 81 },
      { label: "W4", height: 92 },
    ],
  },
};

const TABS = [
  { id: "pos", label: "POS Terminal", icon: ShoppingCart },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "customers", label: "Customers", icon: Users },
];

const FEATURES = {
  pos: [
    "Intuitive touchscreen interface",
    "Fast barcode & SKU search",
    "Live GST calculation",
    "Hold & resume bills",
    "Multiple payment methods",
    "Instant receipt generation",
  ],
  analytics: [
    "Real-time sales dashboard",
    "Weekly & monthly comparisons",
    "Category performance breakdown",
    "Branch & cashier tracking",
    "Exportable reports",
  ],
  inventory: [
    "Real-time stock tracking",
    "Low-stock & out-of-stock alerts",
    "SKU & category filtering",
    "Inter-branch stock sync",
    "Supplier & batch tracking",
  ],
  customers: [
    "Customer profiles & history",
    "Loyalty points tracking",
    "Instant phone/email lookup",
    "Repeat-visit insights",
    "Segmented promotions",
  ],
};

const LiveDemoSection = () => {
  const [activeTab, setActiveTab] = useState("pos");
  const [posSearch, setPosSearch] = useState("");
  const [inventorySearch, setInventorySearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [analyticsPeriod, setAnalyticsPeriod] = useState("weekly");
  const [statusMessage, setStatusMessage] = useState("");
  const [cart, setCart] = useState([
    { ...DEMO_PRODUCTS[0], qty: 1 },
    { ...DEMO_PRODUCTS[1], qty: 2 },
  ]);

  const filteredPosProducts = useMemo(() => {
    const q = posSearch.trim().toLowerCase();
    if (!q) return DEMO_PRODUCTS;
    return DEMO_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [posSearch]);

  const filteredInventory = useMemo(() => {
    const q = inventorySearch.trim().toLowerCase();
    if (!q) return DEMO_PRODUCTS;
    return DEMO_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [inventorySearch]);

  const filteredCustomers = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    if (!q) return DEMO_CUSTOMERS;
    return DEMO_CUSTOMERS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
    );
  }, [customerSearch]);

  const { subtotal, tax, total, itemCount } = useMemo(() => {
    const sub = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const gst = Math.round(sub * 0.18 * 100) / 100;
    return {
      subtotal: sub,
      tax: gst,
      total: sub + gst,
      itemCount: cart.reduce((sum, item) => sum + item.qty, 0),
    };
  }, [cart]);

  const addToCart = (product) => {
    setStatusMessage("");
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
    setStatusMessage("");
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handlePayNow = () => {
    if (cart.length === 0) return;
    setStatusMessage(`Paid ₹${total.toFixed(2)} — Receipt #INV-1042`);
  };

  const handleHoldBill = () => {
    if (cart.length === 0) return;
    setStatusMessage(`Order held (${itemCount} items)`);
    setCart([]);
  };

  const handleResetDemo = () => {
    setStatusMessage("");
    setPosSearch("");
    setInventorySearch("");
    setCustomerSearch("");
    setCart([
      { ...DEMO_PRODUCTS[0], qty: 1 },
      { ...DEMO_PRODUCTS[1], qty: 2 },
    ]);
  };

  const currentAnalytics = ANALYTICS_DATA[analyticsPeriod];

  return (
    <section className="py-16 bg-muted/30 overflow-hidden relative border-y border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            See It <span className="text-primary">In Action</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Click through the live counter, analytics, inventory, and customer tabs below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side - Demo Tabs */}
          <div className="lg:col-span-4 bg-card text-card-foreground rounded-xl border border-border shadow-md p-6 lg:sticky lg:top-24">
            <h3 className="font-display text-xl font-bold text-foreground mb-5">
              Explore Features
            </h3>

            <div className="space-y-2.5 mb-7">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-muted/40 text-foreground border-border/60 hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-5 h-5 ${isActive ? "text-primary-foreground" : "text-primary"}`} />
                      <span className="font-medium text-sm">{tab.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">Key Features</h4>
              <ul className="space-y-2">
                {FEATURES[activeTab].map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2.5 text-sm">
                    <span className="w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Button asChild className="w-full group">
                <a href="#contact">
                  Request Full Demo
                  <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right Side - Interactive Preview Window */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-border bg-card text-card-foreground shadow-xl overflow-hidden">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/60">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {activeTab === "pos" && "POS Terminal — Checkout"}
                    {activeTab === "analytics" && "Analytics Dashboard"}
                    {activeTab === "inventory" && "Inventory Management"}
                    {activeTab === "customers" && "Customer Directory"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo
                </button>
              </div>

              {/* Demo Body */}
              <div className="p-5 min-h-[460px]">
                {activeTab === "pos" && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    {/* Catalog */}
                    <div className="md:col-span-7 flex flex-col gap-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={posSearch}
                          onChange={(e) => setPosSearch(e.target.value)}
                          placeholder="Search products or SKU..."
                          aria-label="Search demo products"
                          className="flex-1 px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                        />
                        {posSearch && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setPosSearch("")}
                          >
                            Clear
                          </Button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {filteredPosProducts.map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => addToCart(product)}
                            className="bg-background border border-border rounded-lg p-3 flex flex-col items-start text-left hover:border-primary/70 hover:bg-muted/40 transition-colors"
                          >
                            <span className="font-mono-num text-[11px] text-muted-foreground mb-1">
                              {product.sku}
                            </span>
                            <span className="text-xs font-semibold text-foreground line-clamp-1 mb-1">
                              {product.name}
                            </span>
                            <span className="font-mono-num text-xs font-medium text-primary">
                              ₹{product.price.toFixed(2)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Cart */}
                    <div className="md:col-span-5 bg-muted/35 border border-border rounded-lg p-4 flex flex-col justify-between">
                      <div>
                        <div className="mb-3 pb-3 border-b border-border flex items-center justify-between">
                          <h3 className="font-semibold text-foreground">Current Sale</h3>
                          <span className="font-mono-num text-xs text-muted-foreground">
                            {itemCount} items
                          </span>
                        </div>

                        {cart.length === 0 ? (
                          <p className="text-xs text-muted-foreground py-8 text-center">
                            Cart is empty. Tap any product to add.
                          </p>
                        ) : (
                          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 mb-4">
                            {cart.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between py-1.5 border-b border-border/60 gap-2"
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-medium text-foreground truncate">
                                    {item.name}
                                  </p>
                                  <p className="font-mono-num text-[11px] text-muted-foreground">
                                    ₹{item.price.toFixed(2)} × {item.qty}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    aria-label={`Remove one ${item.name}`}
                                    onClick={() => updateQty(item.id, -1)}
                                    className="w-6 h-6 rounded border border-border bg-background text-foreground flex items-center justify-center hover:bg-muted"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Add one ${item.name}`}
                                    onClick={() => updateQty(item.id, 1)}
                                    className="w-6 h-6 rounded border border-border bg-background text-foreground flex items-center justify-center hover:bg-muted"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-3 pt-2 border-t border-border">
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between text-muted-foreground">
                            <span>Subtotal</span>
                            <span className="font-mono-num">₹{subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-muted-foreground">
                            <span>GST (18%)</span>
                            <span className="font-mono-num">₹{tax.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-base font-bold text-foreground pt-1 border-t border-border/60">
                            <span>Total</span>
                            <span className="font-mono-num">₹{total.toFixed(2)}</span>
                          </div>
                        </div>

                        {statusMessage && (
                          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md px-2.5 py-1.5">
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>{statusMessage}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleHoldBill}
                            disabled={cart.length === 0}
                          >
                            Hold
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            onClick={handlePayNow}
                            disabled={cart.length === 0}
                          >
                            Pay Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "analytics" && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {currentAnalytics.metrics.map((metric, i) => (
                        <div
                          key={i}
                          className="bg-muted/40 border border-border rounded-lg p-4"
                        >
                          <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
                          <p className="font-mono-num text-2xl font-bold text-foreground">
                            {metric.value}
                          </p>
                          <div className="w-full bg-muted rounded-full h-2 mt-3">
                            <div
                              className="h-2 rounded-full bg-primary transition-all duration-300"
                              style={{ width: `${metric.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-muted/40 border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-foreground">Sales Overview</h3>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setAnalyticsPeriod("weekly")}
                            className={`text-xs px-2.5 py-1 rounded font-medium transition-colors ${
                              analyticsPeriod === "weekly"
                                ? "bg-primary text-primary-foreground"
                                : "bg-background text-muted-foreground border border-border hover:text-foreground"
                            }`}
                          >
                            Weekly
                          </button>
                          <button
                            type="button"
                            onClick={() => setAnalyticsPeriod("monthly")}
                            className={`text-xs px-2.5 py-1 rounded font-medium transition-colors ${
                              analyticsPeriod === "monthly"
                                ? "bg-primary text-primary-foreground"
                                : "bg-background text-muted-foreground border border-border hover:text-foreground"
                            }`}
                          >
                            Monthly
                          </button>
                        </div>
                      </div>
                      <div className="h-44 flex items-end gap-3">
                        {currentAnalytics.bars.map((bar) => (
                          <div key={bar.label} className="flex-1 flex flex-col items-center h-full justify-end">
                            <div
                              className="w-full bg-primary/85 rounded-t transition-all duration-300"
                              style={{ height: `${bar.height}%` }}
                            />
                            <span className="text-xs text-muted-foreground mt-1.5">{bar.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "inventory" && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={inventorySearch}
                      onChange={(e) => setInventorySearch(e.target.value)}
                      placeholder="Filter inventory by product, SKU, or category..."
                      aria-label="Filter demo inventory"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />

                    <div className="border border-border rounded-lg overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-muted/60 text-xs uppercase text-muted-foreground">
                          <tr>
                            <th className="px-4 py-2.5">Product</th>
                            <th className="px-4 py-2.5">SKU</th>
                            <th className="px-4 py-2.5">Category</th>
                            <th className="px-4 py-2.5">Price</th>
                            <th className="px-4 py-2.5">Stock</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {filteredInventory.map((item) => (
                            <tr key={item.id} className="hover:bg-muted/30">
                              <td className="px-4 py-2.5 font-medium text-foreground">{item.name}</td>
                              <td className="px-4 py-2.5 font-mono-num text-muted-foreground">{item.sku}</td>
                              <td className="px-4 py-2.5 text-muted-foreground">{item.category}</td>
                              <td className="px-4 py-2.5 font-mono-num text-foreground">₹{item.price.toFixed(2)}</td>
                              <td className="px-4 py-2.5">
                                <span
                                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                    item.stock === 0
                                      ? "bg-red-500/15 text-red-600 dark:text-red-400"
                                      : item.stock < 15
                                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                                      : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                  }`}
                                >
                                  {item.stock === 0
                                    ? "Out of stock"
                                    : item.stock < 15
                                    ? `Low (${item.stock})`
                                    : `${item.stock} in stock`}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === "customers" && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      placeholder="Search customers by name, email, or phone..."
                      aria-label="Search demo customers"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />

                    <div className="border border-border rounded-lg overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-muted/60 text-xs uppercase text-muted-foreground">
                          <tr>
                            <th className="px-4 py-2.5">Customer</th>
                            <th className="px-4 py-2.5">Email</th>
                            <th className="px-4 py-2.5">Phone</th>
                            <th className="px-4 py-2.5">Total Spent</th>
                            <th className="px-4 py-2.5">Last Visit</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {filteredCustomers.map((c) => (
                            <tr key={c.id} className="hover:bg-muted/30">
                              <td className="px-4 py-2.5 font-medium text-foreground">{c.name}</td>
                              <td className="px-4 py-2.5 text-muted-foreground">{c.email}</td>
                              <td className="px-4 py-2.5 font-mono-num text-muted-foreground">{c.phone}</td>
                              <td className="px-4 py-2.5 font-mono-num text-foreground">
                                ₹{c.spent.toLocaleString()}
                              </td>
                              <td className="px-4 py-2.5 text-muted-foreground">{c.last}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-3">
                Want to see more? Schedule a personalized walkthrough with our team.
              </p>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Book a Live Demo</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemoSection;
