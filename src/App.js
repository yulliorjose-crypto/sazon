import { useState } from "react";
import "./App.css";

const RECIPES = [
  {
    id: 1, category: "pasta", emoji: "🍝", name: "Pasta Carbonara", subtitle: "Clásica italiana sin crema",
    time: 25, servings: 2, calories: 520, difficulty: "Fácil", rating: 4.9, reviews: 124,
    tags: ["italiana", "rápida", "clásica"],
    ingredients: [
      { name: "Spaghetti", amount: "200g" },
      { name: "Guanciale o panceta", amount: "100g" },
      { name: "Yemas de huevo", amount: "3 und" },
      { name: "Queso pecorino", amount: "60g" },
      { name: "Pimienta negra", amount: "al gusto" },
    ],
    steps: [
      { title: "Cocina la pasta", time: "10 min", desc: "Hierve agua con sal abundante. Cocina los spaghetti al dente según instrucciones del paquete." },
      { title: "Dora el guanciale", time: "5 min", desc: "Fríe el guanciale cortado en cubos a fuego medio hasta que esté crujiente. Reserva la grasa." },
      { title: "Prepara la crema", time: "3 min", desc: "Mezcla las yemas con el queso rallado y pimienta negra generosa hasta obtener una crema espesa." },
      { title: "Une y sirve", time: "5 min", desc: "Apaga el fuego. Añade la pasta escurrida, agrega la crema de huevo y revuelve rápido con agua de cocción." },
    ],
    reviewList: [
      { name: "María G.", initials: "MG", avatarBg: "#e8f5e9", avatarColor: "#2e7d32", rating: 5, date: "hace 2 días", text: "¡La mejor carbonara que he preparado! El truco de apagar el fuego antes de los huevos es clave.", hasPhoto: true },
      { name: "Juan R.", initials: "JR", avatarBg: "#ede7f6", avatarColor: "#512da8", rating: 4, date: "hace 1 semana", text: "Con panceta en lugar de guanciale quedó igual de deliciosa.", hasPhoto: false },
    ],
  },
  {
    id: 2, category: "pasta", emoji: "🍜", name: "Fettuccine Alfredo", subtitle: "Cremoso y mantecoso",
    time: 20, servings: 2, calories: 580, difficulty: "Fácil", rating: 4.7, reviews: 89,
    tags: ["italiana", "rápida", "cremosa"],
    ingredients: [
      { name: "Fettuccine", amount: "200g" },
      { name: "Mantequilla", amount: "80g" },
      { name: "Queso parmesano", amount: "100g" },
      { name: "Ajo", amount: "2 dientes" },
      { name: "Sal y pimienta", amount: "al gusto" },
    ],
    steps: [
      { title: "Cocina la pasta", time: "10 min", desc: "Hierve agua con sal. Cocina los fettuccine al dente y reserva 1 taza del agua de cocción." },
      { title: "Prepara la salsa", time: "5 min", desc: "Derrite la mantequilla a fuego bajo, agrega el ajo picado y saltea 1 minuto sin que se queme." },
      { title: "Emulsiona", time: "3 min", desc: "Agrega el parmesano rallado fino y el agua de pasta poco a poco, moviendo constantemente hasta lograr salsa sedosa." },
      { title: "Mezcla y sirve", time: "2 min", desc: "Incorpora la pasta, mezcla bien, ajusta sal y sirve inmediatamente con más parmesano." },
    ],
    reviewList: [
      { name: "Ana P.", initials: "AP", avatarBg: "#fce4ec", avatarColor: "#c62828", rating: 5, date: "hace 3 días", text: "Receta sencilla y el resultado es espectacular. Mi familia la pide cada semana.", hasPhoto: false },
    ],
  },
  {
    id: 3, category: "pasta", emoji: "🍋", name: "Pasta al Limón", subtitle: "Fresca y aromática",
    time: 30, servings: 2, calories: 460, difficulty: "Medio", rating: 4.5, reviews: 67,
    tags: ["italiana", "fresca", "verano"],
    ingredients: [
      { name: "Spaghetti", amount: "200g" },
      { name: "Limón (ralladura y jugo)", amount: "2 und" },
      { name: "Aceite de oliva", amount: "4 cdas" },
      { name: "Ajo", amount: "3 dientes" },
      { name: "Albahaca fresca", amount: "1 manojo" },
      { name: "Parmesano", amount: "50g" },
    ],
    steps: [
      { title: "Cocina la pasta", time: "10 min", desc: "Hierve agua con sal. Cocina los spaghetti al dente." },
      { title: "Prepara el aceite", time: "5 min", desc: "Calienta el aceite con el ajo laminado a fuego bajo. Añade la ralladura de limón." },
      { title: "Mezcla", time: "3 min", desc: "Incorpora la pasta al aceite con un poco del agua de cocción, el jugo de limón y la albahaca." },
      { title: "Sirve", time: "2 min", desc: "Emplata con más ralladura de limón, parmesano y hojas frescas de albahaca." },
    ],
    reviewList: [],
  },
  {
    id: 4, category: "arroz", emoji: "🍚", name: "Arroz con Pollo", subtitle: "Tradicional latinoamericano",
    time: 45, servings: 4, calories: 620, difficulty: "Medio", rating: 4.8, reviews: 201,
    tags: ["latino", "familiar", "completo"],
    ingredients: [
      { name: "Arroz largo", amount: "2 tazas" },
      { name: "Pollo en presas", amount: "1 kg" },
      { name: "Tomate", amount: "2 und" },
      { name: "Cebolla", amount: "1 und" },
      { name: "Ajo", amount: "4 dientes" },
      { name: "Pimentón rojo", amount: "1 und" },
      { name: "Cilantro", amount: "1 manojo" },
      { name: "Caldo de pollo", amount: "4 tazas" },
    ],
    steps: [
      { title: "Sella el pollo", time: "10 min", desc: "Salpimenta el pollo. Dóralo en aceite caliente por todos lados hasta que esté bien sellado." },
      { title: "Sofríe el hogao", time: "8 min", desc: "En la misma olla sofríe cebolla, ajo, tomate y pimentón picados hasta que estén blandos." },
      { title: "Añade el arroz", time: "5 min", desc: "Incorpora el arroz y tuéstalo 2 minutos revolviendo. Agrega el caldo y el pollo." },
      { title: "Cocina a fuego lento", time: "20 min", desc: "Tapa y cocina a fuego medio-bajo hasta que el arroz absorba todo el líquido. Finaliza con cilantro." },
    ],
    reviewList: [
      { name: "Carlos M.", initials: "CM", avatarBg: "#fff8e1", avatarColor: "#f57f17", rating: 5, date: "ayer", text: "Receta de toda la vida. Le añado azafrán y queda con un color precioso.", hasPhoto: true },
    ],
  },
  {
    id: 5, category: "arroz", emoji: "🥘", name: "Paella Valenciana", subtitle: "La reina de los arroces",
    time: 60, servings: 4, calories: 680, difficulty: "Difícil", rating: 4.9, reviews: 156,
    tags: ["española", "especial", "mariscos"],
    ingredients: [
      { name: "Arroz bomba", amount: "400g" },
      { name: "Pollo", amount: "500g" },
      { name: "Camarones", amount: "300g" },
      { name: "Mejillones", amount: "200g" },
      { name: "Azafrán", amount: "1 pizca" },
      { name: "Pimentón ahumado", amount: "1 cda" },
      { name: "Tomate triturado", amount: "200g" },
      { name: "Caldo de pescado", amount: "1.2 L" },
    ],
    steps: [
      { title: "Prepara el sofrito", time: "15 min", desc: "Sofríe el pollo hasta dorarlo. Agrega el tomate y el pimentón ahumado, cocina 10 minutos." },
      { title: "Añade el arroz", time: "5 min", desc: "Incorpora el arroz y revuelve para impregnarlo del sofrito." },
      { title: "Vierte el caldo", time: "20 min", desc: "Agrega el caldo caliente con el azafrán disuelto. No revuelvas más. Cocina a fuego vivo 10 min luego bajo 10 min." },
      { title: "Mariscos y socarrat", time: "10 min", desc: "Coloca los mariscos encima los últimos 8 minutos. Al final sube el fuego 1-2 min para el socarrat." },
    ],
    reviewList: [],
  },
  {
    id: 6, category: "arroz", emoji: "🌶️", name: "Arroz Frito Picante", subtitle: "Estilo asiático express",
    time: 15, servings: 2, calories: 420, difficulty: "Fácil", rating: 4.6, reviews: 93,
    tags: ["asiático", "rápido", "picante"],
    ingredients: [
      { name: "Arroz cocido del día anterior", amount: "2 tazas" },
      { name: "Huevos", amount: "2 und" },
      { name: "Salsa soya", amount: "3 cdas" },
      { name: "Aceite de sésamo", amount: "1 cda" },
      { name: "Ajo", amount: "2 dientes" },
      { name: "Cebolla larga", amount: "3 tallos" },
      { name: "Chile rojo", amount: "1 und" },
    ],
    steps: [
      { title: "Calienta el wok", time: "2 min", desc: "Calienta el wok o sartén grande a fuego máximo hasta que humee." },
      { title: "Scramble los huevos", time: "2 min", desc: "Añade aceite, los huevos batidos y revuelve rápido. Retíralos a un lado." },
      { title: "Sofríe aromáticos", time: "2 min", desc: "Saltea ajo y chile 30 segundos. Agrega el arroz aplastándolo contra la sartén." },
      { title: "Sazona y sirve", time: "3 min", desc: "Agrega la salsa soya, aceite de sésamo, reincorpora los huevos y mezcla. Decora con cebolla larga." },
    ],
    reviewList: [],
  },
  {
    id: 7, category: "ensalada", emoji: "🥗", name: "Ensalada César", subtitle: "El clásico de los clásicos",
    time: 15, servings: 2, calories: 320, difficulty: "Fácil", rating: 4.7, reviews: 178,
    tags: ["clásica", "rápida", "americana"],
    ingredients: [
      { name: "Lechuga romana", amount: "1 cabeza" },
      { name: "Pollo a la plancha", amount: "200g" },
      { name: "Crutones", amount: "1 taza" },
      { name: "Parmesano rallado", amount: "50g" },
      { name: "Anchoas", amount: "4 filetes" },
      { name: "Ajo", amount: "1 diente" },
      { name: "Mayonesa", amount: "3 cdas" },
      { name: "Jugo de limón", amount: "1 cda" },
    ],
    steps: [
      { title: "Prepara el aderezo", time: "5 min", desc: "Mezcla mayonesa, ajo rallado, anchoas picadas, limón, parmesano y pimienta hasta integrar." },
      { title: "Corta la lechuga", time: "3 min", desc: "Lava y seca bien la lechuga romana. Córtala en trozos medianos." },
      { title: "Ensambla", time: "3 min", desc: "Mezcla la lechuga con el aderezo. Añade el pollo en tiras, los crutones y más parmesano." },
      { title: "Sirve de inmediato", time: "1 min", desc: "Sirve enseguida para que los crutones permanezcan crujientes." },
    ],
    reviewList: [
      { name: "Sofía L.", initials: "SL", avatarBg: "#e3f2fd", avatarColor: "#1565c0", rating: 5, date: "hace 4 días", text: "El aderezo casero hace toda la diferencia. Nunca más compraré el de botella.", hasPhoto: false },
    ],
  },
  {
    id: 8, category: "ensalada", emoji: "🍅", name: "Caprese Fresca", subtitle: "Italia en un plato",
    time: 10, servings: 2, calories: 280, difficulty: "Fácil", rating: 4.8, reviews: 134,
    tags: ["italiana", "vegetariana", "fresca"],
    ingredients: [
      { name: "Tomates maduros grandes", amount: "3 und" },
      { name: "Mozzarella fresca", amount: "250g" },
      { name: "Albahaca fresca", amount: "1 manojo" },
      { name: "Aceite de oliva extra virgen", amount: "3 cdas" },
      { name: "Sal en escamas", amount: "al gusto" },
      { name: "Pimienta negra", amount: "al gusto" },
    ],
    steps: [
      { title: "Corta los ingredientes", time: "5 min", desc: "Corta los tomates y la mozzarella en rodajas de 1 cm de grosor." },
      { title: "Ensambla", time: "3 min", desc: "Alterna rodajas de tomate y mozzarella en el plato, superponiéndolas ligeramente." },
      { title: "Finaliza", time: "2 min", desc: "Distribuye las hojas de albahaca, rocía con aceite de oliva generoso, sal en escamas y pimienta." },
    ],
    reviewList: [],
  },
  {
    id: 9, category: "ensalada", emoji: "🥑", name: "Bowl de Quinoa", subtitle: "Nutritivo y colorido",
    time: 25, servings: 2, calories: 380, difficulty: "Fácil", rating: 4.6, reviews: 99,
    tags: ["saludable", "vegana", "proteína"],
    ingredients: [
      { name: "Quinoa", amount: "1 taza" },
      { name: "Aguacate", amount: "1 und" },
      { name: "Tomate cherry", amount: "200g" },
      { name: "Pepino", amount: "1 und" },
      { name: "Edamame cocido", amount: "1 taza" },
      { name: "Limón", amount: "1 und" },
      { name: "Aceite de oliva", amount: "2 cdas" },
    ],
    steps: [
      { title: "Cocina la quinoa", time: "15 min", desc: "Enjuaga la quinoa. Cocina con 2 tazas de agua y una pizca de sal durante 15 minutos." },
      { title: "Prepara los vegetales", time: "5 min", desc: "Corta el aguacate en cubos, parte los tomates cherry y corta el pepino en medias lunas." },
      { title: "Ensambla el bowl", time: "3 min", desc: "Sirve la quinoa tibia como base. Distribuye los vegetales encima en secciones." },
      { title: "Aderezo y sirve", time: "2 min", desc: "Rocía con aceite de oliva, jugo de limón, sal y pimienta al gusto." },
    ],
    reviewList: [],
  },
  {
    id: 10, category: "proteina", emoji: "🥩", name: "Salmón a la Plancha", subtitle: "Perfecto y jugoso",
    time: 20, servings: 2, calories: 440, difficulty: "Fácil", rating: 4.8, reviews: 167,
    tags: ["pescado", "saludable", "rápido"],
    ingredients: [
      { name: "Filetes de salmón", amount: "2 und (200g c/u)" },
      { name: "Ajo", amount: "2 dientes" },
      { name: "Limón", amount: "1 und" },
      { name: "Mantequilla", amount: "2 cdas" },
      { name: "Eneldo fresco", amount: "1 rama" },
      { name: "Sal y pimienta", amount: "al gusto" },
    ],
    steps: [
      { title: "Prepara el salmón", time: "5 min", desc: "Seca bien los filetes con papel. Salpimenta generosamente por ambos lados." },
      { title: "Sella en la plancha", time: "4 min", desc: "Calienta aceite en sartén a fuego alto. Cocina el salmón con la piel hacia abajo 3-4 minutos sin moverlo." },
      { title: "Voltea y termina", time: "3 min", desc: "Voltea con cuidado. Añade mantequilla, ajo aplastado y báñalo con la mantequilla fundida 2-3 minutos." },
      { title: "Reposa y sirve", time: "2 min", desc: "Deja reposar 2 minutos. Sirve con limón y eneldo fresco." },
    ],
    reviewList: [
      { name: "Roberto K.", initials: "RK", avatarBg: "#e8f5e9", avatarColor: "#2e7d32", rating: 5, date: "hace 5 días", text: "El truco de bañarlo con mantequilla hace que quede increíblemente jugoso.", hasPhoto: true },
    ],
  },
  {
    id: 11, category: "proteina", emoji: "🍗", name: "Pollo al Curry", subtitle: "Aromático y especiado",
    time: 40, servings: 4, calories: 520, difficulty: "Medio", rating: 4.7, reviews: 143,
    tags: ["indio", "especiado", "familiar"],
    ingredients: [
      { name: "Pechuga de pollo", amount: "800g" },
      { name: "Leche de coco", amount: "400ml" },
      { name: "Curry en polvo", amount: "2 cdas" },
      { name: "Cebolla", amount: "1 und" },
      { name: "Tomates", amount: "2 und" },
      { name: "Jengibre", amount: "1 trozo" },
      { name: "Ajo", amount: "4 dientes" },
      { name: "Cilantro", amount: "al gusto" },
    ],
    steps: [
      { title: "Prepara la base", time: "10 min", desc: "Sofríe cebolla, ajo y jengibre rallado a fuego medio hasta que estén dorados." },
      { title: "Añade las especias", time: "2 min", desc: "Incorpora el curry y tuéstalo 1-2 minutos removiendo. Agrega los tomates picados." },
      { title: "Cocina el pollo", time: "15 min", desc: "Añade el pollo en cubos y sella bien. Vierte la leche de coco y mezcla." },
      { title: "Reduce y sirve", time: "10 min", desc: "Cocina a fuego medio-bajo hasta que la salsa espese. Finaliza con cilantro fresco." },
    ],
    reviewList: [],
  },
  {
    id: 12, category: "proteina", emoji: "🥚", name: "Huevos Benedictinos", subtitle: "Brunch de lujo",
    time: 25, servings: 2, calories: 480, difficulty: "Difícil", rating: 4.6, reviews: 88,
    tags: ["brunch", "huevos", "especial"],
    ingredients: [
      { name: "Huevos", amount: "4 und" },
      { name: "Muffins ingleses", amount: "2 und" },
      { name: "Jamón serrano o canadiense", amount: "4 lonchas" },
      { name: "Yemas de huevo", amount: "3 und" },
      { name: "Mantequilla clarificada", amount: "150g" },
      { name: "Jugo de limón", amount: "1 cda" },
      { name: "Vinagre blanco", amount: "2 cdas" },
    ],
    steps: [
      { title: "Hollandaise", time: "10 min", desc: "Bate las yemas con limón al baño maría hasta que doble su volumen. Incorpora la mantequilla en hilo fino batiendo constantemente." },
      { title: "Pocha los huevos", time: "5 min", desc: "Hierve agua con el vinagre. Crea un remolino y añade los huevos de uno en uno. Cocina 3 min." },
      { title: "Tuesta los muffins", time: "3 min", desc: "Tuesta los muffins partidos. Calienta el jamón en la misma sartén." },
      { title: "Ensambla", time: "2 min", desc: "Muffin → jamón → huevo pochado → salsa hollandaise generosa. Sirve de inmediato." },
    ],
    reviewList: [],
  },
];

const CATEGORIES = [
  { id: "all",      label: "Todas",     emoji: "✨", bg: "#f3e5f5", text: "#7b1fa2", border: "#ce93d8" },
  { id: "pasta",    label: "Pastas",    emoji: "🍝", bg: "#fbe9e7", text: "#bf360c", border: "#ffab91" },
  { id: "arroz",    label: "Arroces",   emoji: "🍚", bg: "#fff8e1", text: "#e65100", border: "#ffd54f" },
  { id: "ensalada", label: "Ensaladas", emoji: "🥗", bg: "#e8f5e9", text: "#1b5e20", border: "#a5d6a7" },
  { id: "proteina", label: "Proteínas", emoji: "🥩", bg: "#fce4ec", text: "#880e4f", border: "#f48fb1" },
];

const DIFF_COLORS = {
  "Fácil":  { bg: "#e8f5e9", color: "#2e7d32" },
  "Medio":  { bg: "#fff8e1", color: "#e65100" },
  "Difícil":{ bg: "#fce4ec", color: "#c62828" },
};

function Stars({ rating, size = 14, interactive = false, onRate }) {
  const [hover, setHover] = useState(0);
  return (
    <span style={{ fontSize: size, letterSpacing: 1, cursor: interactive ? "pointer" : "default" }}>
      {[1,2,3,4,5].map(i => (
        <span
          key={i}
          style={{ color: i <= (hover || rating) ? "#f59e0b" : "#d1d5db" }}
          onMouseEnter={() => interactive && setHover(i)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onRate && onRate(i)}
        >★</span>
      ))}
    </span>
  );
}

function AdBanner({ label }) {
  return (
    <div className="ad-banner">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="ad-icon">📢</div>
        <span className="ad-label">{label || "Espacio publicitario"}</span>
      </div>
      <span className="ad-tag">AD</span>
    </div>
  );
}

function RecipeCard({ recipe, onClick }) {
  const cat = CATEGORIES.find(c => c.id === recipe.category);
  const diff = DIFF_COLORS[recipe.difficulty];
  return (
    <div className="recipe-card" onClick={onClick}>
      <div className="recipe-card-emoji" style={{ background: cat?.bg }}>
        {recipe.emoji}
      </div>
      <div className="recipe-card-body">
        <div className="recipe-card-name">{recipe.name}</div>
        <div className="recipe-card-sub">{recipe.subtitle}</div>
        <div className="recipe-card-meta">
          <span className="meta-item">⏱ {recipe.time} min</span>
          <span className="diff-badge" style={{ background: diff.bg, color: diff.color }}>{recipe.difficulty}</span>
          <Stars rating={recipe.rating} size={12} />
          <span className="meta-rating">{recipe.rating}</span>
        </div>
      </div>
      <span className="recipe-card-arrow">›</span>
    </div>
  );
}

function RecipeDetail({ recipe, onBack }) {
  const [mode, setMode] = useState("steps");
  const [userRating, setUserRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const cat = CATEGORIES.find(c => c.id === recipe.category);

  return (
    <div className="detail">
      <button className="back-btn" onClick={onBack}>‹ Volver</button>

      <div className="detail-hero" style={{ background: cat?.bg }}>{recipe.emoji}</div>

      <h1 className="detail-title">{recipe.name}</h1>
      <p className="detail-sub">{recipe.subtitle}</p>

      <div className="tag-row">
        {recipe.tags.map(t => <span key={t} className="tag">#{t}</span>)}
      </div>

      <div className="stats-grid">
        {[
          { icon: "⏱", label: "Tiempo",    value: `${recipe.time} min` },
          { icon: "👥", label: "Porciones", value: recipe.servings },
          { icon: "🔥", label: "Calorías",  value: recipe.calories },
          { icon: "⭐", label: "Rating",    value: recipe.rating },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      <h3 className="section-title">Ingredientes</h3>
      <div className="ingredient-list">
        {recipe.ingredients.map((ing, i) => (
          <div key={i} className="ingredient-row" style={{ borderBottom: i < recipe.ingredients.length - 1 ? "1px solid #f0f0f0" : "none" }}>
            <span>{ing.name}</span>
            <span className="ing-amount">{ing.amount}</span>
          </div>
        ))}
      </div>

      <div className="toggle-bar">
        <button className={`toggle-btn ${mode === "steps" ? "active" : ""}`} onClick={() => setMode("steps")}>📋 Paso a paso</button>
        <button className={`toggle-btn ${mode === "full"  ? "active" : ""}`} onClick={() => setMode("full")}>📄 Todo junto</button>
      </div>

      {mode === "steps" ? (
        <div className="steps-list">
          {recipe.steps.map((step, i) => (
            <div key={i} className="step-card">
              <div className="step-num">{i + 1}</div>
              <div>
                <div className="step-title">{step.title}</div>
                <div className="step-desc">{step.desc}</div>
                <span className="step-time">⏱ {step.time}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="full-prep">
          {recipe.steps.map(s => s.desc).join(" ")}
        </div>
      )}

      <AdBanner label="Anuncio — entre receta y reseñas" />

      <h3 className="section-title">Reseñas</h3>
      <div className="rating-summary">
        <div className="rating-big">
          <div className="rating-number">{recipe.rating}</div>
          <Stars rating={recipe.rating} size={16} />
          <div className="rating-count">{recipe.reviews} reseñas</div>
        </div>
        <div className="rating-bars">
          {[[5,85],[4,10],[3,5]].map(([star, pct]) => (
            <div key={star} className="bar-row">
              <span className="bar-label">{star}★</span>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${pct}%` }} /></div>
              <span className="bar-pct">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {recipe.reviewList.map((r, i) => (
        <div key={i} className="review-card">
          <div className="review-header">
            <div className="avatar" style={{ background: r.avatarBg, color: r.avatarColor }}>{r.initials}</div>
            <div>
              <div className="reviewer-name">{r.name}</div>
              <Stars rating={r.rating} size={12} />
            </div>
            <span className="review-date">{r.date}</span>
          </div>
          <p className="review-text">{r.text}</p>
          {r.hasPhoto && (
            <div className="review-photo">📷 Foto del plato subida</div>
          )}
        </div>
      ))}

      <div className="write-review">
        <h4 className="write-title">¿La cocinaste? Deja tu reseña</h4>
        {submitted ? (
          <div className="submitted-msg">✅ ¡Gracias por tu reseña!</div>
        ) : (
          <>
            <Stars rating={userRating} size={32} interactive onRate={setUserRating} />
            <textarea
              className="review-textarea"
              placeholder="Cuéntanos cómo te quedó..."
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
            />
            <div className="review-actions">
              <button className="btn-secondary">📷 Subir foto</button>
              <button className="btn-primary" onClick={() => { if (userRating > 0) setSubmitted(true); }}>
                Publicar reseña
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeCat, setActiveCat] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = RECIPES.filter(r =>
    (activeCat === "all" || r.category === activeCat) &&
    (search === "" || r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="app">
      {selected ? (
        <RecipeDetail recipe={selected} onBack={() => setSelected(null)} />
      ) : (
        <>
          <header className="app-header">
            <div>
              <p className="greeting">¡Buen provecho! 👨‍🍳</p>
              <h1 className="app-title">Sazón</h1>
            </div>
          </header>

          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Buscar recetas..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <AdBanner label="Banner superior — 320×50" />

          <div className="cat-grid">
            {CATEGORIES.map(cat => (
              <div
                key={cat.id}
                className={`cat-card ${activeCat === cat.id ? "active" : ""}`}
                style={activeCat === cat.id ? { background: cat.bg, borderColor: cat.border } : {}}
                onClick={() => setActiveCat(cat.id)}
              >
                <div className="cat-emoji">{cat.emoji}</div>
                <div className="cat-label" style={activeCat === cat.id ? { color: cat.text } : {}}>{cat.label}</div>
              </div>
            ))}
          </div>

          <div className="list-header">
            <h2 className="list-title">
              {activeCat === "all" ? "Todas las recetas" : CATEGORIES.find(c => c.id === activeCat)?.label}
            </h2>
            <span className="list-count">{filtered.length} recetas</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 40, marginBottom: 10 }}>🔍</div>
              <p>No se encontraron recetas</p>
            </div>
          ) : (
            <div className="recipe-list">
              {filtered.map((recipe, idx) => (
                <>
                  <RecipeCard key={recipe.id} recipe={recipe} onClick={() => setSelected(recipe)} />
                  {idx === 3 && <AdBanner key="mid-ad" label="Anuncio en listado" />}
                </>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
