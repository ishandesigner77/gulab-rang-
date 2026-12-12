import { useCallback, useState } from "react";
import type { BulkType, Filter, Occasion } from "./data/products";
import { Bulk } from "./components/Bulk";
import { CartDrawer } from "./components/CartDrawer";
import { Care } from "./components/Care";
import { Categories } from "./components/Categories";
import { Toast, HelpButton, TabBar } from "./components/Chrome";
import { ColourStage } from "./components/ColourStage";
import { Footer } from "./components/Footer";
import { GiftMaker } from "./components/GiftMaker";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Nursery } from "./components/Nursery";
import { Occasions } from "./components/Occasions";
import { Opening } from "./components/Opening";
import { ProductDialog } from "./components/ProductDialog";
import { Shop } from "./components/Shop";
import { Steps } from "./components/Steps";
import { useScrollEffects } from "./hooks/useScrollEffects";
import { CartProvider } from "./lib/cart";
import { flyToCart } from "./lib/fly";
import { LangProvider } from "./lib/i18n";

function Page() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [viewId, setViewId] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<Occasion>("Birthday");
  const [bulkType, setBulkType] = useState<BulkType>("Wedding return gifts");

  useScrollEffects();

  const toShop = () => document.getElementById("shop")?.scrollIntoView();

  const search = (q: string) => {
    setQuery(q);
    if (q.length === 1) toShop();
  };

  /** Pick a filter from a tile or footer link: clear the search and scroll to the shop. */
  const pickFromOutside = useCallback((f: Filter) => {
    setFilter(f);
    setQuery("");
    toShop();
  }, []);

  return (
    <>
      <Opening />
      <Header query={query} onQuery={search} />
      <main id="top">
        <Hero onView={setViewId} />
        <Steps />
        <ColourStage />
        <Marquee />
        <Categories onPick={pickFromOutside} />
        <Shop
          query={query}
          filter={filter}
          onFilter={(f) => {
            setFilter(f);
            setQuery("");
          }}
          onView={setViewId}
        />
        <GiftMaker occasion={occasion} onOccasion={setOccasion} />
        <Occasions onOccasion={setOccasion} onBulk={setBulkType} />
        <Nursery />
        <Care />
        <Bulk type={bulkType} onType={setBulkType} />
      </main>
      <Footer onPick={pickFromOutside} />
      <CartDrawer />
      <ProductDialog productId={viewId} onClose={() => setViewId(null)} />
      <Toast />
      <HelpButton />
      <TabBar />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <CartProvider onAdded={flyToCart}>
        <Page />
      </CartProvider>
    </LangProvider>
  );
}
