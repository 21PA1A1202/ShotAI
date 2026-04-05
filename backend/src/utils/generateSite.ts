import { Document } from 'mongoose';
import { IBusiness } from '../models/Business';

import fs from 'fs';
import path from 'path';
import { Google } from '../Google';

/**
 * Generates a static HTML file for the business.
 * Returns the local URL (for now) — later, you can integrate Netlify API.
 */
export const generateSite = async (business: IBusiness) => {
    console.log('Generating site for business:', business);
  const htmlContent =await Google.GoogleAPI(business.chat || '');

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
