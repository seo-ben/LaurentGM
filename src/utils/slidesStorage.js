/**
 * ==============================================================================
 * Gestion du stockage et de l'upload des images (Slider Hero & Galerie Réalisations)
 * Système Hybride : LocalStorage (instantané) + API PHP / JSON Serveur (gratuit à vie, ne dort jamais)
 * Connecteur direct Cloudinary (Cloud Name: ssovwgsl / Preset: ml_default)
 * ==============================================================================
 */
import { REALISATIONS } from '../data/content';
import { DEFAULT_BLOGS_BY_LANG } from '../data/defaultBlogs';

export const DEFAULT_HERO_SLIDES = [
  {
    id: 'suit',
    role: 'Consultant en Technologies & Stratégie',
    image: '/assets/avatar-suit.png',
    alt: 'LGM Consulting - Consultant en Innovations Technologiques',
    objectPosition: 'center 15%'
  },
  {
    id: 'workshop',
    role: 'R&D & Transfert Opérationnel',
    image: '/assets/workshop-meeting.jpg',
    alt: 'Session d\'atelier collaboratif et R&D en entreprise',
    objectPosition: 'center center'
  },
  {
    id: 'desk',
    role: 'Ingénierie IA & Modélisation Sur-Mesure',
    image: '/assets/avatar-desk.png',
    alt: 'Laboratoire R&D LGM Consulting - Modélisation & IA',
    objectPosition: 'center top'
  }
];

export const DEFAULT_CLOUDINARY_CONFIG = {
  cloudName: 'ssovwgsl',
  uploadPreset: 'ml_default'
};

const STORAGE_KEY_SLIDES = 'lgm_hero_slides';
const STORAGE_KEY_REALISATIONS = 'lgm_realisations_data';
const STORAGE_KEY_PRICING = 'lgm_pricing_data';
const STORAGE_KEY_STRIPE = 'lgm_stripe_config';
const STORAGE_KEY_BLOGS = 'lgm_blogs_data';
const STORAGE_KEY_APPOINTMENTS = 'lgm_appointments_data';
const STORAGE_KEY_BLOCKED_SLOTS = 'lgm_blocked_slots_data';
const STORAGE_KEY_AVAILABLE_SLOTS = 'lgm_available_slots_data';
const STORAGE_KEY_CLOUDINARY = 'lgm_cloudinary_config';

export const BOOKING_TIME_SLOTS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
export const PENDING_HOLD_MS = 15 * 60 * 1000; // 15 minutes de blocage temporaire avant libération auto
const STORAGE_KEY_UPDATED_AT = 'lgm_data_updated_at';

export const DEFAULT_PRICING = {
  'annuel-individu': 100,
  'annuel-startup': 200,
  'annuel-pme': 600,
  'consult-basic': 90,
  'consult-business': 490,
  'consult-premium': 2000
};

/**
 * Canal de diffusion BroadcastChannel pour synchronisation instantanée entre onglets (0ms)
 */
let broadcastChannel = null;
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    broadcastChannel = new BroadcastChannel('lgm_sync_channel');
    broadcastChannel.onmessage = (event) => {
      const { type, data, updatedAt } = event.data || {};
      if (type === 'realisations' && Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_REALISATIONS, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_realisations_updated', { detail: data }));
      } else if (type === 'slides' && Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_SLIDES, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_slides_updated', { detail: data }));
      } else if (type === 'pricing' && data && typeof data === 'object') {
        localStorage.setItem(STORAGE_KEY_PRICING, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_pricing_updated', { detail: data }));
      } else if (type === 'stripe' && data && typeof data === 'object') {
        localStorage.setItem(STORAGE_KEY_STRIPE, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_stripe_updated', { detail: data }));
      } else if (type === 'blogs') {
        if (Array.isArray(data)) {
          localStorage.setItem(STORAGE_KEY_BLOGS, JSON.stringify(data));
        } else {
          localStorage.removeItem(STORAGE_KEY_BLOGS);
        }
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_blogs_updated', { detail: data }));
      } else if (type === 'appointments' && Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_APPOINTMENTS, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: data }));
      } else if (type === 'blockedSlots' && Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_BLOCKED_SLOTS, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: data }));
      } else if (type === 'availableSlots' && Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_AVAILABLE_SLOTS, JSON.stringify(data));
        if (updatedAt) localStorage.setItem(STORAGE_KEY_UPDATED_AT, updatedAt.toString());
        window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: data }));
      }
    };
  } catch (e) {}
}

// Écoute de l'événement natif de stockage (entre onglets et fenêtres d'un même navigateur)
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY_REALISATIONS && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        window.dispatchEvent(new CustomEvent('lgm_realisations_updated', { detail: parsed }));
      } catch (err) {}
    }
    if (e.key === STORAGE_KEY_SLIDES && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        window.dispatchEvent(new CustomEvent('lgm_slides_updated', { detail: parsed }));
      } catch (err) {}
    }
    if (e.key === STORAGE_KEY_PRICING && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        window.dispatchEvent(new CustomEvent('lgm_pricing_updated', { detail: parsed }));
      } catch (err) {}
    }
    if (e.key === STORAGE_KEY_STRIPE && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        window.dispatchEvent(new CustomEvent('lgm_stripe_updated', { detail: parsed }));
      } catch (err) {}
    }
    if (e.key === STORAGE_KEY_BLOGS) {
      try {
        const parsed = e.newValue ? JSON.parse(e.newValue) : null;
        window.dispatchEvent(new CustomEvent('lgm_blogs_updated', { detail: parsed }));
      } catch (err) {}
    }
    if (e.key === STORAGE_KEY_APPOINTMENTS || e.key === STORAGE_KEY_BLOCKED_SLOTS || e.key === STORAGE_KEY_AVAILABLE_SLOTS) {
      window.dispatchEvent(new CustomEvent('lgm_appointments_updated'));
    }
  });
}

/**
 * =========================================================
 * SYNCHRONISATION SERVEUR AUTOMATIQUE (API PHP / JSON)
 * =========================================================
 */

/**
 * Récupère les données les plus récentes depuis le serveur (/api/data.json ou /api/data.php)
 * et met à jour le LocalStorage ainsi que l'interface pour tous les visiteurs du monde entier.
 */
export async function syncRemoteData() {
  if (typeof window === 'undefined') return;

  const endpoints = [
    `/api/data.php?_t=${Date.now()}`,
    `/api/data.json?_t=${Date.now()}`
  ];

  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' },
        cache: 'no-store'
      });

      if (!res.ok) continue;

      const data = await res.json();
      if (!data || typeof data !== 'object') continue;

      const localTime = parseInt(localStorage.getItem(STORAGE_KEY_UPDATED_AT) || '0', 10);
      const serverTime = data.updatedAt ? new Date(data.updatedAt).getTime() : 0;

      // Protection uniquement si l'utilisateur courant vient tout juste de sauvegarder (moins de 1.5s)
      if (serverTime > 0 && localTime > 0 && localTime > serverTime + 1500) {
        return data;
      }

      let hasChanges = false;

      // Synchronisation du Slider Hero
      if (Array.isArray(data.slides)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_SLIDES);
        const serverRaw = JSON.stringify(data.slides);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_SLIDES, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_slides_updated', { detail: data.slides }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'slides', data: data.slides, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      // Synchronisation des Réalisations
      if (Array.isArray(data.realisations)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_REALISATIONS);
        const serverRaw = JSON.stringify(data.realisations);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_REALISATIONS, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_realisations_updated', { detail: data.realisations }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'realisations', data: data.realisations, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      // Synchronisation des Prix & Formules
      if (data.pricing && typeof data.pricing === 'object' && !Array.isArray(data.pricing)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_PRICING);
        const serverRaw = JSON.stringify(data.pricing);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_PRICING, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_pricing_updated', { detail: data.pricing }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'pricing', data: data.pricing, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      // Synchronisation de la configuration Stripe & tarif consultation
      if (data.stripe && typeof data.stripe === 'object' && !Array.isArray(data.stripe)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_STRIPE);
        const serverRaw = JSON.stringify(data.stripe);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_STRIPE, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_stripe_updated', { detail: data.stripe }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'stripe', data: data.stripe, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      // Synchronisation des articles Blog & Recherche
      if (Array.isArray(data.blogs)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_BLOGS);
        const serverRaw = JSON.stringify(data.blogs);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_BLOGS, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_blogs_updated', { detail: data.blogs }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'blogs', data: data.blogs, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      // Synchronisation des rendez-vous & créneaux bloqués
      if (Array.isArray(data.appointments)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_APPOINTMENTS);
        const serverRaw = JSON.stringify(data.appointments);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_APPOINTMENTS, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: data.appointments }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'appointments', data: data.appointments, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      if (Array.isArray(data.blockedSlots)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_BLOCKED_SLOTS);
        const serverRaw = JSON.stringify(data.blockedSlots);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_BLOCKED_SLOTS, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: data.blockedSlots }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'blockedSlots', data: data.blockedSlots, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      if (Array.isArray(data.availableSlots)) {
        const localRaw = localStorage.getItem(STORAGE_KEY_AVAILABLE_SLOTS);
        const serverRaw = JSON.stringify(data.availableSlots);
        if (localRaw !== serverRaw) {
          localStorage.setItem(STORAGE_KEY_AVAILABLE_SLOTS, serverRaw);
          window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: data.availableSlots }));
          if (broadcastChannel) {
            broadcastChannel.postMessage({ type: 'availableSlots', data: data.availableSlots, updatedAt: serverTime });
          }
          hasChanges = true;
        }
      }

      if (serverTime > 0) {
        localStorage.setItem(STORAGE_KEY_UPDATED_AT, serverTime.toString());
      }

      if (hasChanges) {
        console.log('[LGM Sync] Données synchronisées avec succès depuis le serveur.');
      }
      return data;
    } catch (err) {
      // Échec silencieux si hors ligne ou endpoint inaccessible
    }
  }
}

/**
 * Envoie les données modifiées vers le serveur (/api/data.php) pour écriture dans data.json
 */
export async function syncToServer(payload) {
  if (typeof window === 'undefined') return false;

  try {
    const res = await fetch('/api/data.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      console.warn(`[LGM Sync] Erreur serveur HTTP ${res.status}`);
      return false;
    }

    const json = await res.json();
    console.log('[LGM Sync] Sauvegarde réussie sur le serveur :', json);
    if (json.updatedAt) {
      const serverTime = new Date(json.updatedAt).getTime();
      localStorage.setItem(STORAGE_KEY_UPDATED_AT, serverTime.toString());
    }
    return true;
  } catch (err) {
    console.warn('[LGM Sync] Sauvegarde serveur en attente (mode local ou hors ligne) :', err.message);
    return false;
  }
}

/**
 * =========================================================
 * GESTION DES PHOTOS DU SLIDER HERO
 * =========================================================
 */
export function getStoredSlides() {
  if (typeof window === 'undefined') return DEFAULT_HERO_SLIDES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SLIDES);
    if (!raw) return DEFAULT_HERO_SLIDES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Erreur lecture slides depuis localStorage:', err);
  }
  return DEFAULT_HERO_SLIDES;
}

export function saveStoredSlides(slides) {
  if (typeof window === 'undefined') return;
  try {
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_SLIDES, JSON.stringify(slides));
    window.dispatchEvent(new CustomEvent('lgm_slides_updated', { detail: slides }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'slides', data: slides, updatedAt: now });
    }
    // Synchronisation en arrière-plan vers le serveur
    syncToServer({ slides });
  } catch (err) {
    console.error('Erreur sauvegarde slides dans localStorage:', err);
  }
}

export function resetStoredSlides() {
  saveStoredSlides(DEFAULT_HERO_SLIDES);
  return DEFAULT_HERO_SLIDES;
}

/**
 * =========================================================
 * GESTION DES PHOTOS DE LA GALERIE & RÉALISATIONS
 * =========================================================
 */
export function getStoredRealisations() {
  if (typeof window === 'undefined') return REALISATIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REALISATIONS);
    if (!raw) return REALISATIONS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (err) {
    console.error('Erreur lecture réalisations depuis localStorage:', err);
  }
  return REALISATIONS;
}

export function saveStoredRealisations(items) {
  if (typeof window === 'undefined') return;
  try {
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_REALISATIONS, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('lgm_realisations_updated', { detail: items }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'realisations', data: items, updatedAt: now });
    }
    // Synchronisation en arrière-plan vers le serveur
    syncToServer({ realisations: items });
  } catch (err) {
    console.error('Erreur sauvegarde réalisations dans localStorage:', err);
  }
}

export function resetStoredRealisations() {
  saveStoredRealisations(REALISATIONS);
  return REALISATIONS;
}

/**
 * =========================================================
 * CONFIGURATION & UPLOAD CLOUDINARY
 * =========================================================
 */
export function getCloudinaryConfig() {
  if (typeof window === 'undefined') return DEFAULT_CLOUDINARY_CONFIG;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CLOUDINARY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.cloudName && parsed.uploadPreset) return parsed;
    }
  } catch (err) {
    console.error('Erreur lecture config Cloudinary:', err);
  }
  return DEFAULT_CLOUDINARY_CONFIG;
}

export function saveCloudinaryConfig(config) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_CLOUDINARY, JSON.stringify(config));
}

export function uploadToCloudinary(file, onProgress) {
  return new Promise((resolve, reject) => {
    const config = getCloudinaryConfig();
    const url = `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', config.uploadPreset);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 100);
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText);
          resolve({
            url: res.secure_url || res.url,
            publicId: res.public_id,
            width: res.width,
            height: res.height,
            format: res.format
          });
        } catch (e) {
          reject(new Error('Format de réponse Cloudinary invalide'));
        }
      } else {
        try {
          const errRes = JSON.parse(xhr.responseText);
          reject(new Error(errRes.error?.message || `Erreur Cloudinary HTTP ${xhr.status}`));
        } catch (e) {
          reject(new Error(`Erreur lors de l'envoi sur Cloudinary (Code ${xhr.status})`));
        }
      }
    };

    xhr.onerror = () => {
      reject(new Error('Erreur réseau lors de la communication avec Cloudinary'));
    };

    xhr.send(formData);
  });
}

// Lancement automatique de la synchronisation au chargement du script
if (typeof window !== 'undefined') {
  syncRemoteData();
}

/**
 * =========================================================
 * GESTION DES PRIX & FORMULES D'ACCOMPAGNEMENT
 * =========================================================
 */
export function getStoredPricing() {
  if (typeof window === 'undefined') return DEFAULT_PRICING;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRICING);
    if (!raw) return DEFAULT_PRICING;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { ...DEFAULT_PRICING, ...parsed };
    }
  } catch (err) {
    console.error('Erreur lecture prix depuis localStorage:', err);
  }
  return DEFAULT_PRICING;
}

export async function saveStoredPricing(pricingMap) {
  if (typeof window === 'undefined') return false;
  try {
    const merged = { ...DEFAULT_PRICING, ...pricingMap };
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_PRICING, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent('lgm_pricing_updated', { detail: merged }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'pricing', data: merged, updatedAt: now });
    }
    return await syncToServer({ pricing: merged });
  } catch (err) {
    console.error('Erreur sauvegarde prix dans localStorage:', err);
    return false;
  }
}

export async function resetStoredPricing() {
  return await saveStoredPricing(DEFAULT_PRICING);
}

/**
 * Lit les articles Blog & Recherche (personnalisés ou par défaut selon la langue)
 */
export function getStoredBlogs(lang = 'fr') {
  const fallback = DEFAULT_BLOGS_BY_LANG[lang] || DEFAULT_BLOGS_BY_LANG.fr;
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BLOGS);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (err) {
    console.error('Erreur lecture blogs depuis localStorage:', err);
  }
  return fallback;
}

/**
 * Sauvegarde les articles Blog & Recherche + synchronisation serveur
 */
export async function saveStoredBlogs(blogs) {
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_BLOGS, JSON.stringify(blogs));
    window.dispatchEvent(new CustomEvent('lgm_blogs_updated', { detail: blogs }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'blogs', data: blogs, updatedAt: now });
    }
    return await syncToServer({ blogs });
  } catch (err) {
    console.error('Erreur sauvegarde blogs dans localStorage:', err);
    return false;
  }
}

/**
 * Réinitialise les articles Blog & Recherche aux valeurs par défaut
 */
export async function resetStoredBlogs() {
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.removeItem(STORAGE_KEY_BLOGS);
    window.dispatchEvent(new CustomEvent('lgm_blogs_updated', { detail: null }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'blogs', data: null, updatedAt: now });
    }
    return await syncToServer({ blogs: null });
  } catch (err) {
    console.error('Erreur réinitialisation blogs:', err);
    return false;
  }
}

/**
 * ==============================================================================
 * GESTION DES RENDEZ-VOUS & CRÉNEAUX BLOQUÉS (ANTI-DOUBLE RÉSERVATION)
 * ==============================================================================
 */
export function isAppointmentActive(apt, now = Date.now()) {
  if (!apt) return false;
  if (apt.status === 'confirmed') return true;
  if (apt.status === 'pending') {
    const created = Number(apt.createdAtMs || 0);
    return (now - created) < PENDING_HOLD_MS;
  }
  return false;
}

export function getStoredAppointments() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_APPOINTMENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

export function getStoredBlockedSlots() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BLOCKED_SLOTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

export async function saveStoredAppointments(appointments) {
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_APPOINTMENTS, JSON.stringify(appointments));
    window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: appointments }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'appointments', data: appointments, updatedAt: now });
    }
    return await syncToServer({ appointments });
  } catch (err) {
    console.error('Erreur sauvegarde rendez-vous:', err);
    return false;
  }
}

export async function saveStoredBlockedSlots(blockedSlots) {
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_BLOCKED_SLOTS, JSON.stringify(blockedSlots));
    window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: blockedSlots }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'blockedSlots', data: blockedSlots, updatedAt: now });
    }
    return await syncToServer({ blockedSlots });
  } catch (err) {
    console.error('Erreur sauvegarde créneaux bloqués:', err);
    return false;
  }
}

export function isSlotPast(dateStr, timeStr, now = Date.now()) {
  if (!dateStr || !timeStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  if (!y || !m || !d || Number.isNaN(hh)) return false;
  const slotUtcMs = Date.UTC(y, m - 1, d, hh, mm || 0, 0);
  return slotUtcMs <= now;
}

export function isSlotUnavailable(dateStr, timeStr, appointments = getStoredAppointments(), blockedSlots = getStoredBlockedSlots()) {
  if (!dateStr || !timeStr) return false;
  if (isSlotPast(dateStr, timeStr)) {
    return true;
  }
  if (blockedSlots.includes(`${dateStr}|ALL`) || blockedSlots.includes(`${dateStr}|${timeStr}`)) {
    return true;
  }
  const now = Date.now();
  return appointments.some(
    (apt) => apt.date === dateStr && apt.time === timeStr && isAppointmentActive(apt, now)
  );
}

export async function reserveAppointmentSlot({ date, time, name, company, phone, subject, note, price }) {
  const current = getStoredAppointments().filter((apt) => isAppointmentActive(apt));
  const blocked = getStoredBlockedSlots();
  if (isSlotUnavailable(date, time, current, blocked)) {
    return { ok: false, reason: 'unavailable' };
  }
  const newApt = {
    id: `apt-${Date.now()}`,
    date,
    time,
    name: name || '',
    company: company || '',
    phone: phone || '',
    subject: subject || '',
    note: note || '',
    price: price || 90,
    status: 'pending',
    createdAtMs: Date.now(),
    createdAt: new Date().toISOString()
  };
  const updated = [newApt, ...current];
  await saveStoredAppointments(updated);
  return { ok: true, appointment: newApt };
}

export async function confirmStoredAppointment(id) {
  const updated = getStoredAppointments().map((apt) =>
    apt.id === id ? { ...apt, status: 'confirmed' } : apt
  );
  return await saveStoredAppointments(updated);
}

export async function releaseStoredAppointment(id) {
  const updated = getStoredAppointments().filter((apt) => apt.id !== id);
  return await saveStoredAppointments(updated);
}

export async function toggleBlockedSlot(dateStr, timeStr = 'ALL') {
  const key = `${dateStr}|${timeStr}`;
  const current = getStoredBlockedSlots();
  const updated = current.includes(key)
    ? current.filter((item) => item !== key)
    : [...current, key];
  return await saveStoredBlockedSlots(updated);
}

export function getStoredAvailableSlots() {
  if (typeof window === 'undefined') return BOOKING_TIME_SLOTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_AVAILABLE_SLOTS);
    if (!raw) return BOOKING_TIME_SLOTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {}
  return BOOKING_TIME_SLOTS;
}

export async function saveStoredAvailableSlots(slots) {
  if (typeof window === 'undefined') return false;
  try {
    const cleaned = Array.from(new Set(slots.map((s) => String(s).trim()).filter(Boolean))).sort();
    const now = Date.now();
    localStorage.setItem(STORAGE_KEY_UPDATED_AT, now.toString());
    localStorage.setItem(STORAGE_KEY_AVAILABLE_SLOTS, JSON.stringify(cleaned));
    window.dispatchEvent(new CustomEvent('lgm_appointments_updated', { detail: cleaned }));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'availableSlots', data: cleaned, updatedAt: now });
    }
    return await syncToServer({ availableSlots: cleaned });
  } catch (err) {
    console.error('Erreur sauvegarde heures disponibles:', err);
    return false;
  }
}

export async function resetStoredAvailableSlots() {
  return await saveStoredAvailableSlots(BOOKING_TIME_SLOTS);
}
