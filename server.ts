import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Database
const db = new Database("vlog.db");

// Create Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    image TEXT NOT NULL,
    description TEXT,
    specs TEXT
  );

  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER DEFAULT 1,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    total_amount INTEGER NOT NULL,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price INTEGER NOT NULL,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    UNIQUE(user_id, product_id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  );
`);

// Seed Products if empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (productCount.count === 0) {
  const insertProduct = db.prepare("INSERT INTO products (name, category, price, image, description, specs) VALUES (?, ?, ?, ?, ?, ?)");
  const products = [
    ["High-Flow Air Filter", "Performance", 3500, "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=600", "Washable and reusable air filter designed to increase horsepower.", JSON.stringify(["Material: Cotton Gauze", "Fitment: Universal 3-inch"])],
    ["Ceramic Brake Pads", "4-Wheeler", 4800, "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=600", "Low-dust ceramic formula for superior stopping power.", JSON.stringify(["Material: Ceramic", "Heat Range: 0-500°C"])],
    ["Full System Exhaust", "2-Wheeler", 12500, "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600", "Lightweight stainless steel exhaust system.", JSON.stringify(["Material: T304 Stainless Steel", "Weight Reduction: 3.5kg"])],
    ["Forged Alloy Wheels", "4-Wheeler", 85000, "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600", "Ultra-lightweight forged aluminum wheels.", JSON.stringify(["Size: 18x8.5", "PCD: 5x114.3"])],
    ["Adjustable Coilovers", "Performance", 65000, "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=600", "Fully adjustable suspension system.", JSON.stringify(["Damping: 32-way Adjustable", "Spring Rate: 8kg/6kg"])],
    ["Iridium Spark Plugs", "Universal", 1200, "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&q=80&w=600", "High-performance iridium spark plugs.", JSON.stringify(["Tip: 0.6mm Iridium", "Heat Range: 7"])],
   ["Carbon Fiber Helmet", "2-Wheeler", 22000, "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=600", "ECE 22.06 certified carbon fiber helmet.", JSON.stringify(["Shell: 3K Carbon Fiber", "Weight: 1250g"])],
    ["Leather Riding Jacket", "2-Wheeler", 15000, "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600", "Premium cowhide leather jacket.", JSON.stringify(["Material: 1.3mm Cowhide", "Armor: CE Level 2"])],
    ["Turbocharger Upgrade", "Performance", 120000, "https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?auto=format&fit=crop&q=80&w=600", "Ball-bearing turbocharger for faster spool-up.", JSON.stringify(["Bearing: Dual Ball Bearing", "Compressor: Billet Wheel"])],
    ["Sport Steering Wheel", "4-Wheeler", 12000, "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600", "Alcantara wrapped steering wheel.", JSON.stringify(["Diameter: 350mm", "Material: Alcantara/Carbon"])],
    ["Performance Clutch Kit", "4-Wheeler", 28000, "https://images.unsplash.com/photo-1612810806563-4cb8265db55f?auto=format&fit=crop&q=80&w=600", "Stage 2 clutch kit designed for modified engines.", JSON.stringify(["Type: Organic/Ceramic", "Torque Cap: 450Nm"])],
   ["LED Headlight Conversion", "Universal", 3500, "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=600", "Ultra-bright LED bulbs with 6000K cool white light.", JSON.stringify(["Brightness: 12000 Lumens", "Color: 6000K White"])],
    ["Synthetic Racing Oil", "Universal", 1800, "https://images.unsplash.com/photo-1604147706283-4d0f1e1c6f69?auto=format&fit=crop&q=80&w=600", "Fully synthetic oil formulated for high-revving engines.", JSON.stringify(["Viscosity: 5W-40", "Base: Group IV PAO"])],
   ["Aluminum Radiator", "Performance", 18000, "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600", "3-core all-aluminum radiator for better cooling.", JSON.stringify(["Cores: 3-Row", "Material: Aircraft Aluminum"])],
    ["Short Shifter Kit", "4-Wheeler", 8500, "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600", "Reduces shift throw by 40%.", JSON.stringify(["Reduction: 40%", "Material: 6061-T6 Aluminum"])],
    ["Riding Gloves", "2-Wheeler", 3200, "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600", "Full-grain leather gloves with knuckle protection.", JSON.stringify(["Material: Goat Leather", "Protection: Carbon Knuckles"])],
    ["Performance Brake Lines", "Universal", 5500, "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=600", "Stainless steel braided brake lines.", JSON.stringify(["Material: Braided Stainless", "Coating: PVC Protected"])],
    ["Cold Air Intake System", "Performance", 22000, "https://images.unsplash.com/photo-1632823471565-1ec2c63db7f5?auto=format&fit=crop&q=80&w=600", "Complete intake system with heat shield.", JSON.stringify(["Tube: Mandrel-Bent Alum", "Gain: +12HP Estimated"])],
    ["Lithium Ion Battery", "Universal", 14000, "https://images.unsplash.com/photo-1581093458791-9f3c3f5d0f9f?auto=format&fit=crop&q=80&w=600", "Ultra-lightweight lithium battery.", JSON.stringify(["Weight: 1.2kg", "CCA: 450A"])],
    ["Magnetic Oil Drain Plug", "Universal", 800, "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=600", "Neodymium magnet traps metallic particles.", JSON.stringify(["Magnet: Neodymium", "Thread: M14x1.5"])],
  ];
  products.forEach(p => insertProduct.run(...p));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Routes
  app.post("/api/signup", (req, res) => {
    const { name, email, password } = req.body;
    try {
      const result = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)").run(name, email, password);
      const user = db.prepare("SELECT id, name, email FROM users WHERE id = ?").get(result.lastInsertRowid);
      res.json({ success: true, user });
    } catch (e) {
      res.status(400).json({ success: false, message: "Email already exists" });
    }
  });

  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT id, name, email FROM users WHERE email = ? AND password = ?").get(email, password);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  // Product Routes
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products.map((p: any) => ({ ...p, specs: JSON.parse(p.specs) })));
  });

  // Cart Routes
  app.get("/api/cart", (req, res) => {
    const userId = req.query.userId;
    const items = db.prepare(`
      SELECT cart.*, products.name, products.price, products.image 
      FROM cart 
      JOIN products ON cart.product_id = products.id 
      WHERE cart.user_id = ?
    `).all(userId);
    res.json(items);
  });

  app.post("/api/cart", (req, res) => {
    const { userId, productId } = req.body;
    const existing = db.prepare("SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?").get(userId, productId) as any;
    if (existing) {
      db.prepare("UPDATE cart SET quantity = quantity + 1 WHERE id = ?").run(existing.id);
    } else {
      db.prepare("INSERT INTO cart (user_id, product_id) VALUES (?, ?)").run(userId, productId);
    }
    res.json({ success: true });
  });

  app.delete("/api/cart/:id", (req, res) => {
    db.prepare("DELETE FROM cart WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.post("/api/checkout", (req, res) => {
    const { userId } = req.body;
    const cartItems = db.prepare(`
      SELECT c.*, p.price 
      FROM cart c 
      JOIN products p ON c.product_id = p.id 
      WHERE c.user_id = ?
    `).all(userId) as any[];

    if (cartItems.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const transaction = db.transaction(() => {
      const orderResult = db.prepare("INSERT INTO orders (user_id, total_amount) VALUES (?, ?)").run(userId, totalAmount);
      const orderId = orderResult.lastInsertRowid;

      const insertOrderItem = db.prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
      for (const item of cartItems) {
        insertOrderItem.run(orderId, item.product_id, item.quantity, item.price);
      }

      db.prepare("DELETE FROM cart WHERE user_id = ?").run(userId);
      return orderId;
    });

    try {
      const orderId = transaction();
      res.json({ success: true, orderId, message: "Order placed successfully!" });
    } catch (err) {
      res.status(500).json({ error: "Checkout failed" });
    }
  });

  // Get Orders
  app.get("/api/orders", (req, res) => {
    const userId = req.query.userId;
    const orders = db.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC").all(userId) as any[];
    
    const ordersWithItems = orders.map(order => {
      const items = db.prepare(`
        SELECT oi.*, p.name, p.image 
        FROM order_items oi 
        JOIN products p ON oi.product_id = p.id 
        WHERE oi.order_id = ?
      `).all(order.id);
      return { ...order, items };
    });

    res.json(ordersWithItems);
  });

  // Wishlist
  app.get("/api/wishlist", (req, res) => {
    const userId = req.query.userId;
    const items = db.prepare(`
      SELECT w.id as wishlist_id, p.* 
      FROM wishlist w 
      JOIN products p ON w.product_id = p.id 
      WHERE w.user_id = ?
    `).all(userId);
    res.json(items);
  });

  app.post("/api/wishlist", (req, res) => {
    const { userId, productId } = req.body;
    try {
      db.prepare("INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)").run(userId, productId);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: "Already in wishlist" });
    }
  });

  app.delete("/api/wishlist/:id", (req, res) => {
    const { id } = req.params;
    db.prepare("DELETE FROM wishlist WHERE id = ?").run(id);
    res.json({ success: true });
  });

  // Update Profile
  app.post("/api/profile/update", (req, res) => {
    const { userId, name, email } = req.body;
    try {
      db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ?").run(name, email, userId);
      const user = db.prepare("SELECT id, name, email FROM users WHERE id = ?").get(userId);
      res.json({ success: true, user });
    } catch (err) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  // Update Password
  app.post("/api/profile/password", (req, res) => {
    const { userId, currentPassword, newPassword } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as any;
    
    if (user.password !== currentPassword) {
      return res.status(400).json({ error: "Incorrect current password" });
    }

    db.prepare("UPDATE users SET password = ? WHERE id = ?").run(newPassword, userId);
    res.json({ success: true });
  });

  // Google OAuth Placeholder
  app.get("/api/auth/google/url", (req, res) => {
    res.json({ url: "/auth/google/callback?code=mock_code" });
  });

  app.get("/auth/google/callback", (req, res) => {
    const mockUser = { id: 999, name: "Google User", email: "google@example.com" };
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: "OAUTH_AUTH_SUCCESS", user: ${JSON.stringify(mockUser)} }, "*");
              window.close();
            } else {
              window.location.href = "/";
            }
          </script>
          <p>Authentication successful. This window should close automatically.</p>
        </body>
      </html>
    `);
  });

  // Expert Advice Form Submission
  app.post("/api/expert-advice", (req, res) => {
    const { name, email, phone, message } = req.body;
    console.log("Expert Advice Request Received:", { name, email, phone, message });
    res.json({ success: true, message: "Your request has been sent to Abhishek's team!" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
