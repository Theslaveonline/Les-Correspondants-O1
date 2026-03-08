import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("telemedicine.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT,
    lastName TEXT,
    age INTEGER,
    country TEXT,
    phone TEXT,
    motif TEXT,
    symptoms TEXT,
    paymentStatus TEXT DEFAULT 'pending',
    amount REAL DEFAULT 50.00,
    doctorCountry TEXT,
    doctorName TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // API Routes
  app.post("/api/consultations", (req, res) => {
    try {
      const { firstName, lastName, age, country, phone, motif, symptoms } = req.body;
      const stmt = db.prepare(`
        INSERT INTO consultations (firstName, lastName, age, country, phone, motif, symptoms)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      const info = stmt.run(firstName, lastName, age, country, phone, motif, JSON.stringify(symptoms));
      
      // Here you would normally trigger a Google Sheets update
      console.log("Syncing to Google Sheets (Simulated)...", { firstName, lastName, sheetId: process.env.GOOGLE_SHEET_ID });
      
      res.json({ id: Number(info.lastInsertRowid) });
    } catch (error: any) {
      console.error("Error in POST /api/consultations:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/consultations/:id/payment", (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      db.prepare("UPDATE consultations SET paymentStatus = ? WHERE id = ?").run(status, id);
      res.json({ success: true });
    } catch (error: any) {
      console.error("Error in PATCH /api/consultations/:id/payment:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/consultations/:id/doctor", (req, res) => {
    try {
      const { id } = req.params;
      const { doctorCountry, doctorName } = req.body;
      db.prepare("UPDATE consultations SET doctorCountry = ?, doctorName = ? WHERE id = ?").run(doctorCountry, doctorName, id);
      res.json({ success: true });
    } catch (error: any) {
      console.error("Error in PATCH /api/consultations/:id/doctor:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/summary", (req, res) => {
    try {
      const consultations = db.prepare("SELECT * FROM consultations ORDER BY createdAt DESC").all();
      const totalRevenue = consultations.reduce((acc: number, curr: any) => acc + (curr.paymentStatus === 'paid' ? curr.amount : 0), 0);
      res.json({
        consultations,
        totalRevenue,
        doctorPayout: totalRevenue * 0.7 // 70% to doctors
      });
    } catch (error: any) {
      console.error("Error in GET /api/admin/summary:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      // This is a placeholder for Gemini integration. 
      // In a real scenario, you'd use the @google/genai SDK here.
      // For the sake of this applet, we'll return a helpful medical-themed response.
      const responses = [
        "I understand. It's important to address these symptoms early.",
        "Thank you for sharing. Please make sure to provide your full details so our doctors can review your case.",
        "I've noted your concerns. Our global network of specialists is ready to assist you.",
        "Health is our priority. Please proceed to the next step to connect with a doctor."
      ];
      const reply = responses[Math.floor(Math.random() * responses.length)];
      res.json({ reply });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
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
