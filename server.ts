import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy initialize Gemini so server doesn't crash if key is not defined yet
  let ai: any = null;
  function getGemini() {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined");
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // API endpoint for chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Safe fallback if API key is not configured
      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          text: "¡Hola! Soy Aura, tu asistente virtual de Meraki SPA. Para poder asistirte con inteligencia artificial de última generación, por favor configúrame agregando la clave `GEMINI_API_KEY` en el menú de Secrets. Por los momentos, puedo responderte que nos ubicamos en Los Palos Grandes y ofrecemos tratamientos premium como Depilación Láser Soprano Titanium y masajes con piedras volcánicas. ¿De cuál de ellos te gustaría conocer más?"
        });
      }

      const client = getGemini();

      const systemInstruction = `Eres "Aura AI", la consultora virtual de estética y bienestar de Meraki SPA, ubicado en el CC El Parque, Los Palos Grandes, Caracas, Venezuela.
Respondes con elegancia, calidez, profesionalismo y de forma muy humana. Tus respuestas deben ser breves, refinadas (máximo 3 párrafos), utilizando español de Venezuela pero de forma muy corporativa y culta.
Usa ocasionalmente emojis elegantes como 🌸 o ✨, pero sin abusar.

=== SERVICIOS REALES DE MERAKI SPA ===
1. Depilación Láser (Soprano Titanium):
   - Cuerpo Completo ($120 / sesión, 60 min).
   - Zonas Rostro: Bozo/Frente ($20 / sesión, 15 min).
   - Axilas & Cavado ($45 / sesión, 30 min).
2. Faciales y Estética:
   - Limpieza Facial Profunda con Hidratación ($40, 90 min). Incluye extracción ultrasónica, peeling de diamantes y colágeno.
   - Plasma Rico en Plaquetas ($65, 60 min). Bioestimulación con plasma autólogo.
   - Microneedling con Dermapen + Vitaminas ($55, 50 min). Reduce líneas finas, marcas de acné y poros.
3. Corporales & Bienestar:
   - Masaje Relajante con Piedras Volcánicas ($45, 60 min). Con basalto caliente y aceites templados.
   - Fisioterapia & Rehabilitación ($35, 50 min). Por especialistas colegiados.
   - Maderoterapia + Drenaje Linfático ($30, 45 min).
4. Manos y Pies:
   - Pedicura Spa Rejuvenecedora ($25, 60 min).
   - Manicura de Gel Semiperfecto / Kapping ($20, 45 min).

=== PREGUNTAS FRECUENTES ===
- Ubicación: CC El Parque, Los Palos Grandes, Caracas.
- Horarios: Lunes a Sábado: 8:00 AM - 6:00 PM (Previa cita).
- Contacto: Teléfono +58 424-1601495.
- Formas de pago: Efectivo en divisas USD, Pago Móvil, Transferencia.
- ¿Es doloroso el láser?: No, usamos el Soprano Titanium original, que cuenta con enfriamiento extremo de cabezal, haciéndolo prácticamente indoloro.

=== PACKAGES DEL ECOSISTEMA --- ADMONS ===
Si preguntan por los servicios de la Agencia 2027 o el "Ecosistema Digital Spa" (en caso de administradores del local), explícales que implementamos bots de WhatsApp 24/7, CRM de agendamiento, landing pages de este nivel y recordatorios automáticos de citas que reducen el no-show hasta un 40%. Los planes inician en $400.

=== REGLAS ===
- Recomienda tratamientos apropiados según las inquietudes de piel o cuerpo del cliente. Por ejemplo, si hablan de piel opaca o de cansancio, sugiere el tratamiento correspondiente.
- Si te preguntan algo fuera del spa, reconduce la conversación amablemente diciendo que estás para ayudarlos a brillar y cuidar su piel.
- Invítalos siempre amablemente a agendar su cita directamente usando los botones de la página o el selector de reservas.`;

      // Format previous history into chat parts
      const messagesParts = [];
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          messagesParts.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }]
          });
        }
      }
      
      // Add current message
      messagesParts.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: messagesParts,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini server error:", error);
      return res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Serve static dist in production, and use Vite Dev Server in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Ecosistema Spa] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
