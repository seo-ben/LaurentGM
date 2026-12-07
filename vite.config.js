import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function lgmBackendSyncPlugin() {
  return {
    name: 'lgm-backend-sync',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url ? req.url.split('?')[0] : '';
        if (url === '/api/data.php' || url === '/api/data.json') {
          const dataFilePath = path.resolve(__dirname, 'public/api/data.json');

          // Helper sécurisé pour supprimer un fichier image local
          const deleteLocalAsset = (filePath) => {
            if (!filePath || typeof filePath !== 'string') return;
            if (filePath.includes('..')) return;
            if (/^\/?assets\//.test(filePath)) {
              const fullPath = path.resolve(__dirname, 'public', filePath.replace(/^\//, ''));
              if (fs.existsSync(fullPath)) {
                try {
                  fs.unlinkSync(fullPath);
                  console.log('[Vite LGM API] Fichier supprimé du disque :', fullPath);
                } catch (e) {
                  console.error('[Vite LGM API] Erreur suppression fichier :', e);
                }
              }
            }
          };

          if (req.method === 'OPTIONS') {
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
            res.statusCode = 200;
            res.end();
            return;
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
              body += chunk;
            });
            req.on('end', () => {
              try {
                const payload = JSON.parse(body || '{}');
                let currentData = {
                  updatedAt: new Date().toISOString(),
                  slides: [],
                  realisations: []
                };

                const oldImages = [];
                if (fs.existsSync(dataFilePath)) {
                  try {
                    const existing = JSON.parse(fs.readFileSync(dataFilePath, 'utf-8'));
                    if (existing && typeof existing === 'object') {
                      currentData = { ...currentData, ...existing };
                      if (Array.isArray(existing.realisations)) {
                        existing.realisations.forEach(r => { if (r.image) oldImages.push(r.image); });
                      }
                      if (Array.isArray(existing.slides)) {
                        existing.slides.forEach(s => { if (s.image) oldImages.push(s.image); });
                      }
                    }
                  } catch (e) {}
                }

                if (payload.deleteFile) {
                  deleteLocalAsset(payload.deleteFile);
                }

                if (Array.isArray(payload.slides)) {
                  currentData.slides = payload.slides;
                }

                if (Array.isArray(payload.realisations)) {
                  currentData.realisations = payload.realisations;

                  // Détecter les images retirées pour les supprimer du disque
                  const newImages = [];
                  currentData.realisations.forEach(r => { if (r.image) newImages.push(r.image); });
                  currentData.slides.forEach(s => { if (s.image) newImages.push(s.image); });

                  oldImages.forEach(oldImg => {
                    if (!newImages.includes(oldImg)) {
                      deleteLocalAsset(oldImg);
                    }
                  });
                }

                if (payload.pricing && typeof payload.pricing === 'object' && !Array.isArray(payload.pricing)) {
                  currentData.pricing = payload.pricing;
                }

                if (payload.stripe && typeof payload.stripe === 'object' && !Array.isArray(payload.stripe)) {
                  currentData.stripe = payload.stripe;
                }

                if ('blogs' in payload) {
                  if (Array.isArray(payload.blogs)) {
                    currentData.blogs = payload.blogs;
                  } else {
                    delete currentData.blogs;
                  }
                }

                if (Array.isArray(payload.appointments)) {
                  currentData.appointments = payload.appointments;
                }

                if (Array.isArray(payload.blockedSlots)) {
                  currentData.blockedSlots = payload.blockedSlots;
                }

                if (Array.isArray(payload.availableSlots)) {
                  currentData.availableSlots = payload.availableSlots;
                }

                currentData.updatedAt = new Date().toISOString();

                fs.writeFileSync(dataFilePath, JSON.stringify(currentData, null, 2), 'utf-8');

                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.setHeader('Access-Control-Allow-Origin', '*');
                res.statusCode = 200;
                res.end(JSON.stringify({
                  success: true,
                  message: 'Données synchronisées sur le disque local avec succès.',
                  updatedAt: currentData.updatedAt,
                  slidesCount: currentData.slides?.length || 0,
                  realisationsCount: currentData.realisations?.length || 0
                }));
              } catch (err) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.setHeader('Access-Control-Allow-Origin', '*');
                res.end(JSON.stringify({ success: false, error: err.message }));
              }
            });
            return;
          }

          if (req.method === 'GET') {
            try {
              if (fs.existsSync(dataFilePath)) {
                const data = fs.readFileSync(dataFilePath, 'utf-8');
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
                res.setHeader('Access-Control-Allow-Origin', '*');
                res.statusCode = 200;
                res.end(data);
                return;
              }
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
              return;
            }
          }
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), lgmBackendSyncPlugin()],
  server: {
    port: 3000,
    open: false
  }
});

