import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Check,
  CheckCheck,
  ChefHat,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_CATEGORY, formatPrice, type Category, type Product } from "./data";
import { cartCount, cartTotal, type CartItem } from "./cart";

export function Header({ count, onOpen }: { count: number; onOpen: () => void }) {
  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <a href="#" className="brand" aria-label="Bistrô Basilico, início">
          <span className="brand-mark">
            <Utensils size={23} />
            <Leaf size={13} />
          </span>
          <span>
            Basilico<small>BISTRÔ & BOA COMIDA</small>
          </span>
        </a>
        <nav aria-label="Navegação principal">
          <span className="nav-current">Cardápio</span>
          <span className="header-note">
            <Leaf size={14} /> Feito com carinho
          </span>
        </nav>
        <Button
          variant="cart"
          className="cart-button"
          aria-label={`Meu carrinho, ${count} itens`}
          onClick={onOpen}
        >
          <ShoppingBag />
          <span>Meu carrinho</span>
          <span className="cart-badge">{count}</span>
        </Button>
      </div>
    </header>
  );
}
export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: {
  categories: Category[];
  selected: Category;
  onSelect: (category: Category) => void;
}) {
  return (
    <div className="category-filter" aria-label="Filtrar por categoria">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selected === category ? "selected" : "category"}
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category === ALL_CATEGORY && <Utensils />}
          {category}
        </Button>
      ))}
    </div>
  );
}
export function ProductCard({
  product,
  onAdd,
  added,
}: {
  product: Product;
  onAdd: (product: Product) => void;
  added: boolean;
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && (
          <span className={`product-tag ${product.tag === "Vegetariano" ? "vegetarian" : ""}`}>
            {product.tag === "Vegetariano" ? <Leaf size={12} /> : <ChefHat size={12} />}{" "}
            {product.tag}
          </span>
        )}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <Button
            variant="add"
            className="add-button"
            onClick={() => onAdd(product)}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            {added ? <Check /> : <Plus />}
            {added ? "Adicionado" : "Adicionar"}
          </Button>
        </div>
      </div>
    </article>
  );
}
function QuantityControl({
  item,
  onQuantity,
  onDecrease,
}: {
  item: CartItem;
  onQuantity: (id: string, quantity: number) => void;
  onDecrease: (id: string) => void;
}) {
  return (
    <div className="quantity-control">
      <Button
        variant="ghost"
        size="icon"
        disabled={item.quantity <= 1}
        aria-label={`Diminuir quantidade de ${item.product.name}`}
        onClick={() => onDecrease(item.product.id)}
      >
        <Minus />
      </Button>
      <span aria-label={`Quantidade de ${item.product.name}`}>{item.quantity}</span>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Aumentar quantidade de ${item.product.name}`}
        onClick={() => onQuantity(item.product.id, item.quantity + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
export function CartPanel({
  open,
  onOpenChange,
  items,
  confirmed,
  onQuantity,
  onDecrease,
  onRemove,
  onConfirm,
  onNewOrder,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  confirmed: CartItem[] | null;
  onQuantity: (id: string, quantity: number) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
  onConfirm: () => void;
  onNewOrder: () => void;
}) {
  const [error, setError] = useState(false);
  const summary = confirmed ?? items;
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        setError(false);
        onOpenChange(value);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="cart-overlay" />
        <Dialog.Content className="cart-panel">
          <div className="cart-heading">
            <div>
              <span className="eyebrow">BISTRÔ BASILICO</span>
              <Dialog.Title>{confirmed ? "Buon appetito!" : "Meu carrinho"}</Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Fechar carrinho">
                <X />
              </Button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="cart-description">
            {confirmed
              ? "Seu pedido foi confirmado — simulação."
              : `${cartCount(items)} ${cartCount(items) === 1 ? "item selecionado" : "itens selecionados"} · um pouquinho de Itália à mesa`}
          </Dialog.Description>
          <div className="cart-scroll">
            {confirmed && (
              <div className="confirmation-intro">
                <span className="success-icon">
                  <CheckCheck size={28} />
                </span>
                <h3>Pedido confirmado com sucesso!</h3>
                <span className="simulation-label">SIMULAÇÃO · PEDIDO #B001</span>
                <p>
                  Este é um pedido demonstrativo. Nenhum pagamento foi realizado e nada foi enviado
                  ao restaurante.
                </p>
              </div>
            )}
            {summary.length === 0 ? (
              <div className="empty-cart">
                <span className="empty-icon">
                  <ShoppingBag size={36} />
                </span>
                <h3>
                  Seu carrinho está esperando
                  <br />
                  um sabor especial.
                </h3>
                <p>Que tal escolher algo do nosso cardápio?</p>
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Voltar ao cardápio <ArrowRight />
                </Button>
              </div>
            ) : (
              <div className="cart-items">
                {summary.map((item) => (
                  <article className="cart-item" key={item.product.id}>
                    <img src={item.product.image} alt={item.product.name} />
                    <div className="cart-item-details">
                      <h3>{item.product.name}</h3>
                      <p>{formatPrice(item.product.price)} / unidade</p>
                      {confirmed ? (
                        <span className="summary-quantity">Quantidade: {item.quantity}</span>
                      ) : (
                        <QuantityControl
                          item={item}
                          onQuantity={onQuantity}
                          onDecrease={onDecrease}
                        />
                      )}
                    </div>
                    <div className="cart-item-end">
                      <strong>{formatPrice(item.product.price * item.quantity)}</strong>
                      {!confirmed && (
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Remover ${item.product.name}`}
                          onClick={() => onRemove(item.product.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total do pedido</span>
              <strong>{formatPrice(cartTotal(summary))}</strong>
            </div>
            {error && !items.length && (
              <p role="alert" className="cart-error">
                Seu carrinho está vazio. Adicione pelo menos um item para continuar.
              </p>
            )}
            <Button
              className="checkout-button"
              onClick={() => {
                if (confirmed) {
                  setError(false);
                  onNewOrder();
                } else if (!items.length) {
                  setError(true);
                } else {
                  setError(false);
                  onConfirm();
                }
              }}
            >
              {confirmed ? "Iniciar novo pedido" : "Confirmar pedido"}
              <ArrowRight />
            </Button>
            <p className="simulation-note">
              {confirmed
                ? "Obrigada por experimentar nosso cardápio."
                : "Pedido de demonstração. Sem pagamento ou envio real."}
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
