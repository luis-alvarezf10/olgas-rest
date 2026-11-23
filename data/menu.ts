// Contacto y ubicación de Olga's (Lechería, Venezuela)
export const WHATSAPP_NUMBER = "584248260799";
export const PHONE = "+58 424 826 0799";
export const ADDRESS_SHORT = "Calle Pobre Negro, Lechería";
export const ADDRESS_FULL = "Calle Pobre Negro, Lechería, Anzoátegui, Venezuela";

// Ubicación (Google Maps). Embed y destino para "Cómo llegar" apuntan al mismo punto.
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d490.84449749789144!2d-64.69114161045074!3d10.200461210935398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2d749f38687f9d%3A0x9f40f05239c638bb!2sRest.%20La%20Casona!5e0!3m2!1sen!2sve!4v1795387332412!5m2!1sen!2sve";
export const MAP_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=10.200461210935398,-64.69114161045074";

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export type Category = "Entradas" | "Ensaladas" | "Clásicas" | "Especiales" | "Veganas" | "Bebidas" | "Postres";
export const categories: Category[] = ["Entradas", "Ensaladas", "Clásicas", "Especiales", "Veganas", "Bebidas", "Postres"];

/** Slug e introducción de cada sección de la carta (/menu) */
export const categoryInfo: Record<Category, { slug: string; title: string; intro: string }> = {
  Entradas: { slug: "entradas", title: "Entradas", intro: "Para abrir la mesa mientras se calienta el horno." },
  Ensaladas: { slug: "ensaladas", title: "Ensaladas", intro: "Frescas, sencillas y de temporada." },
  "Clásicas": { slug: "clasicas", title: "Pizzas clásicas", intro: "Las de siempre, como se hacen en Nápoles." },
  Especiales: { slug: "especiales", title: "Especiales de la casa", intro: "Recetas que Olga fue inventando con los años." },
  Veganas: { slug: "veganas", title: "Veganas", intro: "Sin productos de origen animal, con todo el sabor." },
  Bebidas: { slug: "bebidas", title: "Bebidas", intro: "Para acompañar." },
  Postres: { slug: "postres", title: "Postres", intro: "Para cerrar como en casa de la abuela." },
};

export type Badge = { label: string; tone: "cheese" | "basil" | "tomato" };
export type Diet = "vegetariana" | "vegana" | "picante";

export const dietLabels: Record<Diet, string> = {
  vegetariana: "Vegetariana",
  vegana: "Vegana",
  picante: "Picante",
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  badge?: Badge;
  diet?: Diet[];
  /** Salsa e ingredientes para la pizza 3D (vacío si no es pizza) */
  look: { sauce: string; toppings: ToppingId[] };
};

const none = { sauce: "", toppings: [] as ToppingId[] };

// Carta de muestra: confirmar platillos y precios con el restaurante
export const menu: MenuItem[] = [
  { id: "pan-ajo", name: "Pan de ajo al horno", description: "Masa de la casa con mantequilla de ajo, perejil y parmesano.", price: 79, category: "Entradas", diet: ["vegetariana"], look: none },
  { id: "burrata", name: "Burrata", description: "Burrata cremosa con tomates asados en el horno de leña, albahaca y pan.", price: 169, category: "Entradas", badge: { label: "Para compartir", tone: "cheese" }, diet: ["vegetariana"], look: none },
  { id: "bruschetta", name: "Bruschettas", description: "Pan tostado con tomate picado, ajo, albahaca y aceite de oliva.", price: 95, category: "Entradas", diet: ["vegana"], look: none },
  { id: "albondigas", name: "Albóndigas de la nonna", description: "En salsa de tomate, gratinadas con mozzarella y servidas con pan.", price: 139, category: "Entradas", look: none },

  { id: "rucula", name: "Rúcula y parmesano", description: "Rúcula, lascas de parmesano, piñones y vinagreta de limón.", price: 129, category: "Ensaladas", diet: ["vegetariana"], look: none },
  { id: "caprese-ensalada", name: "Caprese de temporada", description: "Jitomate de temporada, mozzarella fresca, albahaca y aceite de oliva.", price: 139, category: "Ensaladas", diet: ["vegetariana"], look: none },

  {
    id: "margherita",
    name: "Margherita",
    description: "Salsa de tomate San Marzano, mozzarella fresca, albahaca y aceite de oliva.",
    price: 189,
    category: "Clásicas",
    badge: { label: "Favorita", tone: "cheese" },
    diet: ["vegetariana"],
    look: { sauce: "#C2341F", toppings: ["albahaca", "extra-queso"] },
  },
  {
    id: "caprese",
    name: "Caprese",
    description: "Tomate cherry, mozzarella, albahaca fresca, rúcula y reducción balsámica.",
    price: 209,
    category: "Clásicas",
    diet: ["vegetariana"],
    look: { sauce: "#C2341F", toppings: ["albahaca", "pimiento", "aceitunas"] },
  },
  {
    id: "diavola",
    name: "Diavola",
    description: "Pepperoni artesanal, salsa de tomate, mozzarella y chile calabrés.",
    price: 229,
    category: "Clásicas",
    diet: ["picante"],
    look: { sauce: "#A82614", toppings: ["pepperoni"] },
  },
  {
    id: "prosciutto-funghi",
    name: "Prosciutto e funghi",
    description: "Jamón, champiñones, mozzarella y salsa de tomate.",
    price: 239,
    category: "Clásicas",
    look: { sauce: "#C2341F", toppings: ["jamon", "champinones"] },
  },
  {
    id: "cuatro-quesos",
    name: "Cuatro Quesos",
    description: "Mozzarella, provolone, gorgonzola, parmesano y toque de orégano.",
    price: 239,
    category: "Clásicas",
    diet: ["vegetariana"],
    look: { sauce: "#EFD9A8", toppings: ["extra-queso"] },
  },
  {
    id: "olga",
    name: "La de Olga",
    description: "Jamón, champiñones, aceitunas negras, pimiento y la salsa secreta de la casa.",
    price: 259,
    category: "Especiales",
    badge: { label: "De la casa", tone: "cheese" },
    look: { sauce: "#C2341F", toppings: ["jamon", "champinones", "aceitunas", "pimiento"] },
  },
  {
    id: "pesto",
    name: "Pesto Bosque",
    description: "Pesto de albahaca, champiñones salteados, cebolla morada y parmesano.",
    price: 245,
    category: "Especiales",
    diet: ["vegetariana"],
    look: { sauce: "#4E7A35", toppings: ["champinones", "cebolla"] },
  },
  {
    id: "infierno",
    name: "Infierno",
    description: "Salsa picante de la casa, pepperoni, cebolla morada y aceite de chile.",
    price: 249,
    category: "Especiales",
    diet: ["picante"],
    look: { sauce: "#931B0C", toppings: ["pepperoni", "cebolla"] },
  },
  {
    id: "huerta",
    name: "Huerta",
    description: "Tomate, queso vegano de nuez, pimientos, cebolla, aceitunas y albahaca.",
    price: 219,
    category: "Veganas",
    diet: ["vegana"],
    look: { sauce: "#C2341F", toppings: ["pimiento", "cebolla", "aceitunas", "albahaca"] },
  },
  {
    id: "marinara",
    name: "Marinara",
    description: "La más antigua: tomate, ajo, orégano y aceite de oliva. Sin queso.",
    price: 169,
    category: "Veganas",
    diet: ["vegana"],
    look: { sauce: "#C2341F", toppings: ["albahaca"] },
  },

  { id: "limonada", name: "Limonada de albahaca", description: "Limón amarillo, albahaca fresca y un toque de miel. 500 ml.", price: 59, category: "Bebidas", look: none },
  { id: "agua-fresca", name: "Agua fresca del día", description: "Pregunta por el sabor de hoy. 500 ml.", price: 49, category: "Bebidas", look: none },
  { id: "refresco", name: "Refrescos", description: "Botella de vidrio. 355 ml.", price: 45, category: "Bebidas", look: none },
  { id: "cerveza", name: "Cerveza artesanal", description: "Selección de cervecerías locales. 355 ml.", price: 85, category: "Bebidas", look: none },
  { id: "vino", name: "Vino de la casa", description: "Tinto o blanco, por copa.", price: 110, category: "Bebidas", look: none },

  { id: "tiramisu", name: "Tiramisú de Olga", description: "Receta de familia con mascarpone, café de olla y cacao.", price: 95, category: "Postres", badge: { label: "Receta de familia", tone: "cheese" }, look: none },
  { id: "panna-cotta", name: "Panna cotta", description: "Vainilla con salsa de frutos rojos.", price: 89, category: "Postres", look: none },
  { id: "pizza-dulce", name: "Pizza dulce", description: "Masa al horno con crema de avellana, fresas y azúcar glas. Para compartir.", price: 149, category: "Postres", look: none },
];

/* ---------- Arma tu pizza ---------- */
// Precios de muestra: confirmar con el restaurante

export const tamanos = [
  { id: "personal", label: "Personal", detail: "25 cm · para 1", base: 109, scale: 0.8 },
  { id: "mediana", label: "Mediana", detail: "30 cm · para 2", base: 129, scale: 0.9 },
  { id: "familiar", label: "Familiar", detail: "40 cm · para 3 o 4", base: 189, scale: 1 },
] as const;

export const masas = [
  { id: "clasica", label: "Clásica", detail: "Napolitana, borde inflado y tostado", price: 0, color: "#E2A960" },
  { id: "integral", label: "Integral", detail: "Harina integral, más rústica", price: 0, color: "#A8713B" },
  { id: "sin-gluten", label: "Sin gluten", detail: "Masa ligera, apta para celíacos", price: 30, color: "#EBCB8E" },
] as const;

export const salsas = [
  { id: "tradicional", label: "Tradicional", detail: "Tomate San Marzano", color: "#C2341F" },
  { id: "pesto", label: "Pesto", detail: "Albahaca, piñón y parmesano", color: "#4E7A35" },
  { id: "blanca", label: "Blanca", detail: "Crema de ajo, sin tomate", color: "#EFE2C2" },
] as const;

export type ToppingId =
  | "pepperoni"
  | "jamon"
  | "champinones"
  | "pimiento"
  | "aceitunas"
  | "cebolla"
  | "extra-queso"
  | "albahaca";

export const toppings: { id: ToppingId; label: string; price: number; img: string }[] = [
  { id: "pepperoni", label: "Pepperoni", price: 35, img: "/arma/pepperoni.webp" },
  { id: "jamon", label: "Jamón", price: 30, img: "/arma/jamon.webp" },
  { id: "champinones", label: "Champiñones", price: 25, img: "/arma/champinon.webp" },
  { id: "pimiento", label: "Pimiento", price: 20, img: "/arma/pimiento.webp" },
  { id: "aceitunas", label: "Aceitunas", price: 15, img: "/arma/aceituna.webp" },
  { id: "cebolla", label: "Cebolla", price: 15, img: "/arma/cebolla.webp" },
  { id: "extra-queso", label: "Extra queso", price: 30, img: "/arma/queso.webp" },
  { id: "albahaca", label: "Albahaca", price: 0, img: "/arma/albahaca.webp" },
];

export const MAX_TOPPINGS = 5;
