import { Document } from 'mongoose';
import { IBusiness } from '../models/Business';

import fs from 'fs';
import path from 'path';

/**
 * Generates a static HTML file for the business.
 * Returns the local URL (for now) — later, you can integrate Netlify API.
 */
export const generateSite = async (business: IBusiness) => {
  const htmlContent = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>${business.name}</title>
    <style>
      body { font-family: sans-serif; max-width: 800px; margin: auto; padding: 20px; }
      .photos img { width: 100%; margin-bottom: 10px; }
      .contact { margin-top: 20px; }
    </style>
  </head>
  <body>
    <h1>${business.name}</h1>
    <p>${business.description}</p>
    <div class="photos">
      ${(business.photos || []).map((url: string) => `<img src="${url}" />`).join('')}
    </div>
    <div class="contact">
      <p>Contact: <a href="tel:${business.contactNumber}">${business.contactNumber}</a></p>
      <p>WhatsApp: <a href="https://wa.me/${business.whatsappNumber}" target="_blank">Chat on WhatsApp</a></p>
    </div>
  </body>
  </html>
  `;

  const fileName = business._id + '.html';
  const filePath = path.join(__dirname, '../../generated-sites/', fileName);

  // Make sure generated-sites directory exists
  if (!fs.existsSync(path.dirname(filePath))) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  }

  fs.writeFileSync(filePath, htmlContent);

  // For now, return local file URL
  return `http://localhost:3001/generated-sites/${fileName}`;
};
