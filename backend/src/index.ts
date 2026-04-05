import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { Google } from './Google';
import businessRoutes from './routes/businessRoutes';
import path from 'path';
import { buildProject } from './Builder';


const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/run', async (req, res) => {
  const { message } = req.body;
  const resp= await Google.GoogleAPI(message);
  res.json({ reply: resp});
});
 app.use('/api/business', businessRoutes);
app.post("/api/generate", async (req, res) => {
  try {
    const result = await buildProject("Generate a website for a business that sells cars. The website should have a homepage with a hero section, a services section, and a contact form. Use Vue.js for the frontend and Node.js for the backend.");
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});
mongoose.connect('mongodb+srv://alphamenit:Acherry315122@cluster0.b34eqsc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/generated-sites', express.static(path.join(__dirname, '../generated-sites')));

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
