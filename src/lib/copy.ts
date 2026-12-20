export type Lang = "en" | "es";

export const copy = {
  en: {
    store: "Northbound",
    nav: ["Shop", "Bags", "Outerwear", "Journal"],
    breadcrumb: ["Shop", "Bags"],
    product: "Trail Daypack 22L",
    reviews: "128 reviews",
    price: "$89",
    color: "Color",
    colors: ["Moss", "Sand", "Ink"],
    description:
      "A light, water-resistant daypack with a padded laptop sleeve and a side pocket you can reach without taking it off.",
    details: ["22 liters", "Fits a 15\" laptop", "Recycled nylon", "Lifetime warranty"],
    shipping: "Free shipping on orders over $50",
    addToCart: "Add to cart",
    added: "Added to cart",
    cart: "Cart",
    chatTitle: "Hi! How can we help?",
    chatBody: "We usually reply in a few minutes.",
    chatLabel: "Open support chat",
  },
  es: {
    store: "Northbound",
    nav: ["Tienda", "Mochilas", "Abrigos", "Blog"],
    breadcrumb: ["Tienda", "Mochilas"],
    product: "Mochila Trail 22 L",
    reviews: "128 opiniones",
    price: "$ 89.000",
    color: "Color",
    colors: ["Musgo", "Arena", "Tinta"],
    description:
      "Una mochila liviana y resistente al agua, con funda acolchada para la notebook y un bolsillo lateral que se alcanza sin sacártela.",
    details: ["22 litros", "Entra una notebook de 15\"", "Nylon reciclado", "Garantía de por vida"],
    shipping: "Envío gratis en compras desde $ 50.000",
    addToCart: "Agregar al carrito",
    added: "Agregado al carrito",
    cart: "Carrito",
    chatTitle: "¡Hola! ¿En qué te ayudamos?",
    chatBody: "Solemos responder en pocos minutos.",
    chatLabel: "Abrir el chat de ayuda",
  },
} as const;

export type Copy = (typeof copy)[Lang];
