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
        if (url === '/api/create-checkout.php') {
          const secretFilePath = path.resolve(__dirname, 'public/api/.stripe-secret.json');
          const dataFilePath = path.resolve(__dirname, 'public/api/data.json');

          const loadSecret = () => {
            if (fs.existsSync(secretFilePath)) {
              try {
                const parsed = JSON.parse(fs.readFileSync(secretFilePath, 'utf-8'));
                return (parsed?.secretKey || '').trim();
              } catch {}
            }
            return '';
          };

          const getStatus = (key) => {
            if (!key) return { configured: false, mode: null };
            const mode = key.startsWith('sk_live_') ? 'live' : key.startsWith('sk_test_') ? 'test' : 'unknown';
            return { configured: true, mode };
          };

          if (req.method === 'OPTIONS') {
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
            res.statusCode = 200;
            res.end();
            return;
          }

          if (req.method === 'GET') {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            const secretKey = loadSecret();
            const parsedUrl = new URL(req.url, 'http://localhost:3000');
            const sessionId = (parsedUrl.searchParams.get('session_id') || '').trim();
            if (sessionId && secretKey && sessionId.startsWith('cs_')) {
              fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items`, {
                headers: { Authorization: `Bearer ${secretKey}` }
              })
                .then(r => r.json().then(data => ({ ok: r.ok, data })))
                .then(({ ok, data }) => {
                  if (ok && data && typeof data.amount_total === 'number') {
                    const curr = String(data.currency || 'usd').toUpperCase() === 'EUR' ? '€' : '$';
                    res.statusCode = 200;
                    res.end(JSON.stringify({
                      success: true,
                      amount: data.amount_total / 100,
                      currencySymbol: curr,
                      productName: data?.line_items?.data?.[0]?.description || data?.metadata?.plan_id || '',
                      slot: data?.metadata?.slot || '',
                      paymentStatus: data.payment_status || 'paid'
                    }));
                  } else {
                    res.statusCode = 400;
                    res.end(JSON.stringify({ success: false, error: 'Session Stripe introuvable.' }));
                  }
                })
                .catch(err => {
                  res.statusCode = 500;
                  res.end(JSON.stringify({ success: false, error: err.message }));
                });
              return;
            }
            res.statusCode = 200;
            res.end(JSON.stringify(getStatus(secretKey)));
            return;
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', async () => {
              try {
                const payload = JSON.parse(body || '{}');
                res.setHeader('Content-Type', 'application/json; charset=utf-8');

                if (payload.action === 'save_secret') {
                  const newKey = String(payload.secretKey || '').trim();
                  if (!newKey) {
                    if (fs.existsSync(secretFilePath)) fs.unlinkSync(secretFilePath);
                    res.statusCode = 200;
                    res.end(JSON.stringify({ success: true, configured: false, mode: null }));
                    return;
                  }
                  if (!newKey.startsWith('sk_test_') && !newKey.startsWith('sk_live_')) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({ success: false, error: 'Clé secrète invalide (doit commencer par sk_test_ ou sk_live_).' }));
                    return;
                  }
                  fs.writeFileSync(secretFilePath, JSON.stringify({ secretKey: newKey, updatedAt: new Date().toISOString() }, null, 2));
                  res.statusCode = 200;
                  res.end(JSON.stringify({ success: true, ...getStatus(newKey) }));
                  return;
                }

                const secretKey = loadSecret();
                if (!secretKey) {
                  res.statusCode = 400;
                  res.end(JSON.stringify({ success: false, code: 'NO_SECRET_KEY', error: 'Aucune clé secrète Stripe n’est configurée sur le serveur.' }));
                  return;
                }

                const defaultPricing = {
                  'annuel-individu': 100,
                  'annuel-startup': 200,
                  'annuel-pme': 600,
                  'consult-basic': 90,
                  'consult-business': 490,
                  'consult-premium': 2000
                };
                let serverData = {};
                if (fs.existsSync(dataFilePath)) {
                  try { serverData = JSON.parse(fs.readFileSync(dataFilePath, 'utf-8')); } catch {}
                }
                const pricingMap = { ...defaultPricing, ...(serverData.pricing || {}) };
                const stripeSettings = serverData.stripe || {};
                const appointmentPrice = Number(stripeSettings.appointmentPrice ?? 90);
                const currency = stripeSettings.currencySymbol === '€' ? 'eur' : 'usd';
                const planId = String(payload.planId || 'cadrage').trim();
                const amount = pricingMap[planId] !== undefined ? Number(pricingMap[planId]) : (appointmentPrice > 0 ? appointmentPrice : 90);
                const unitAmount = Math.round((amount > 0 ? amount : 90) * 100);
                const origin = String(payload.origin || 'http://localhost:3000').replace(/\/$/, '');

                const descParts = [];
                if (payload.slot) descParts.push(`Créneau : ${payload.slot}`);
                if (payload.name) descParts.push(`Client : ${payload.name}`);
                if (payload.phone) descParts.push(`Tél : ${payload.phone}`);

                const form = new URLSearchParams({
                  mode: 'payment',
                  success_url: `${origin}/?paiement=succes&session_id={CHECKOUT_SESSION_ID}`,
                  cancel_url: `${origin}/#contact`,
                  'line_items[0][quantity]': '1',
                  'line_items[0][price_data][currency]': currency,
                  'line_items[0][price_data][unit_amount]': String(unitAmount),
                  'line_items[0][price_data][product_data][name]': String(payload.subject || 'Consultation Stratégique LGM Consulting'),
                  'line_items[0][price_data][product_data][description]': descParts.join(' | ') || 'Cabinet LGM Consulting & Innovations'
                });

                const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
                  method: 'POST',
                  headers: {
                    Authorization: `Bearer ${secretKey}`,
                    'Content-Type': 'application/x-www-form-urlencoded'
                  },
                  body: form.toString()
                });
                const stripeData = await stripeRes.json();
                if (!stripeRes.ok || !stripeData.url) {
                  res.statusCode = 400;
                  res.end(JSON.stringify({ success: false, error: stripeData?.error?.message || 'Erreur Stripe.' }));
                  return;
                }
                res.statusCode = 200;
                res.end(JSON.stringify({ success: true, url: stripeData.url, amount, currency }));
              } catch (err) {
                res.statusCode = 500;
                res.end(JSON.stringify({ success: false, error: err.message }));
              }
            });
            return;
          }
        }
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

