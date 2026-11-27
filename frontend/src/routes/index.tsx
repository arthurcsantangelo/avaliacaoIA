import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Check, ChefHat, Leaf, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header, CategoryFilter, ProductCard, CartPanel } from "@/features/menu/components";
import { fetchCategories, fetchProducts } from "@/features/menu/api";
import { ALL_CATEGORY, filterProducts, type Category, type Product } from "@/features/menu/data";
import {
  addToCart,
  setQuantity,
  decreaseQuantity,
  cartCount,
  canConfirm,
  type CartItem,
} from "@/features/menu/cart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Basilico Bistrô | Cardápio digital" },
      {
        name: "description",
        content:
          "Explore os sabores do Bistrô Basilico e monte seu pedido em um cardápio digital demonstrativo de inspiração italiana.",
      },
      { property: "og:title", content: "Basilico Bistrô | Cardápio digital" },
      {
        property: "og:description",
        content:
          "Lanches artesanais, pratos, sobremesas e bebidas. Escolha seus favoritos e experimente um pedido simulado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const [category, setCategory] = useState<Category>(ALL_CATEGORY);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  // Pedido simulado mantido apenas em memória, sem persistência ou envio.
  const [confirmed, setConfirmed] = useState<CartItem[] | null>(null);
  const [added, setAdded] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setLoading(true);
    setLoadError(null);
    Promise.all([fetchProducts(controller.signal), fetchCategories(controller.signal)])
      .then(([loadedProducts, loadedCategories]) => {
        if (!active) return;
        setProducts(loadedProducts);
        setCategories(loadedCategories);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (!active || controller.signal.aborted) return;
        setLoadError(
          error instanceof Error
            ? error.message
            : "Não foi possível carregar o cardápio. Tente novamente.",
        );
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [loadAttempt]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function add(product: Product) {
    setItems((current) => addToCart(current, product));
    setAdded(product.id);
    setFeedback(`${product.name} adicionado ao carrinho`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setAdded(null);
      setFeedback("");
    }, 2300);
  }
  const visible = filterProducts(category, products);
  return (
    <>
      <Header count={cartCount(items)} onOpen={() => setOpen(true)} />
      <main>
        <section className="restaurant-intro page-width" aria-labelledby="restaurant-title">
          <img
            className="hero-image"
            src="/images/basilico-hero.jpg"
            alt="Massa com manjericão, panino artesanal e limonada à mesa do bistrô"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <span /> UM POUQUINHO DE ITÁLIA, PERTO DE VOCÊ
            </span>
            <h1 id="restaurant-title">
              Bistrô Basilico
              <span>
                Sabores simples.
                <br />
                Momentos especiais.
              </span>
            </h1>
            <p>
              Receitas de família, ingredientes frescos
              <br className="desktop-break" /> e carinho em cada detalhe.
            </p>
            <a href="#cardapio" className="hero-link">
              Encontre seu novo favorito <ArrowDown size={15} />
            </a>
          </div>
          <span className="hero-signature">
            <Leaf size={18} /> Fatto con amore.
          </span>
        </section>
        <section className="menu-section page-width" id="cardapio" aria-labelledby="menu-title">
          <div className="menu-heading">
            <div>
              <span className="eyebrow">DA NOSSA COZINHA PARA VOCÊ</span>
              <h2 id="menu-title">Nosso cardápio</h2>
              <p>Escolha seus favoritos. O resto é com o sabor.</p>
            </div>
            <span className="kitchen-note">
              <ChefHat size={18} /> Preparado com carinho
            </span>
          </div>
          <div className="filter-row">
            <CategoryFilter
              categories={[ALL_CATEGORY, ...categories]}
              selected={category}
              onSelect={setCategory}
            />
            <span className="result-count">
              {!loading && !loadError
                ? `${visible.length} ${visible.length === 1 ? "opção" : "opções"}`
                : ""}
            </span>
          </div>
          {loading ? (
            <div className="empty-results" role="status" aria-live="polite">
              <Utensils />
              <h3>Carregando o cardápio...</h3>
              <p>Estamos buscando os produtos disponíveis.</p>
            </div>
          ) : loadError ? (
            <div className="empty-results" role="alert">
              <Utensils />
              <h3>Não foi possível carregar o cardápio.</h3>
              <p>{loadError}</p>
              <Button variant="outline" onClick={() => setLoadAttempt((attempt) => attempt + 1)}>
                Tentar novamente
              </Button>
            </div>
          ) : visible.length ? (
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={add}
                  added={added === product.id}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Utensils />
              <h3>Nenhum prato por aqui, por enquanto.</h3>
              <p>Escolha outra categoria para continuar.</p>
            </div>
          )}
          <div className="menu-footnote">
            <Leaf size={16} />
            <span>Bons ingredientes. Boas conversas. Boa comida.</span>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <span className="footer-brand">
            Basilico <span>· Bistrô & boa comida</span>
          </span>
          <span>Cardápio demonstrativo · Pedidos apenas simulados</span>
        </div>
      </footer>
      <div
        className={`feedback-toast ${feedback ? "visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {feedback && (
          <>
            <Check size={17} />
            {feedback}
          </>
        )}
      </div>
      <CartPanel
        open={open}
        onOpenChange={setOpen}
        items={items}
        confirmed={confirmed}
        onQuantity={(id, quantity) => setItems((current) => setQuantity(current, id, quantity))}
        onDecrease={(id) => setItems((current) => decreaseQuantity(current, id))}
        onRemove={(id) => setItems((current) => current.filter((item) => item.product.id !== id))}
        onConfirm={() => {
          if (canConfirm(items)) {
            setConfirmed(items.map((item) => ({ ...item })));
            setItems([]);
          }
        }}
        onNewOrder={() => {
          setConfirmed(null);
          setItems([]);
          setOpen(false);
        }}
      />
    </>
  );
}
