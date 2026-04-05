import express from 'express';
import { generateSite } from '../utils/generateSite';
import Business from '../models/Business';

const router = express.Router();

router.post('/create', async (req, res) => {
  const { name, description, contactNumber, whatsappNumber, photos, chat } = req.body;

  try {
    const newBusiness = new Business({
      name, description, contactNumber, whatsappNumber, photos, chat
    });
console.log('Creating business:', newBusiness);
    const savedBusiness = await newBusiness.save();

    const siteUrl = await generateSite(savedBusiness);

    savedBusiness.websiteUrl = siteUrl;
    await savedBusiness.save();

    res.status(201).json({ message: 'Business website created', siteUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

export default router;
