<?php
/**
 * ==============================================================================
 * API PHP - Persistance des Données JSON & Nettoyage Fichiers
 * LGM Consulting & Innovations - Laurent G-M Manouaba
 * ==============================================================================
 * 
 * Fonctionnalités :
 * - GET  : Récupère la liste à jour des slides et réalisations
 * - POST : Enregistre les modifications effectuées par l'admin dans data.json
 * - AUTO-CLEAN : Supprime automatiquement les fichiers images orphelins du dossier
 * - 100% autonome, zéro dépendance externe, gratuit à vie, ne s'endort jamais
 */

// Headers CORS pour autoriser les requêtes cross-origin ou locales
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json; charset=utf-8');

// Gestion des requêtes préliminaires OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dataFile = __DIR__ . '/data.json';

// Fonction sécurisée pour supprimer un fichier local du dossier assets
function deleteLocalAssetFile($filePath) {
    if (empty($filePath) || !is_string($filePath)) return false;
    // Empêcher toute tentative de traversée de répertoire (sécurité)
    if (strpos($filePath, '..') !== false) return false;
    
    // Uniquement les fichiers locaux situés dans assets
    if (preg_match('#^/?assets/#', $filePath)) {
        $realPath = realpath(__DIR__ . '/../' . ltrim($filePath, '/'));
        $assetsDir = realpath(__DIR__ . '/../assets');
        
        // Vérifier que le fichier est bien situé dans le dossier assets
        if ($realPath && $assetsDir && strpos($realPath, $assetsDir) === 0 && is_file($realPath)) {
            return @unlink($realPath);
        }
    }
    return false;
}

// -----------------------------------------------------------------------------
// 1. GESTION DES REQUÊTES GET : LECTURE DES DONNÉES
// -----------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($dataFile)) {
        $content = file_get_contents($dataFile);
        if ($content !== false) {
            echo $content;
            exit;
        }
    }

    echo json_encode([
        'updatedAt' => date('c'),
        'slides' => [],
        'realisations' => []
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// -----------------------------------------------------------------------------
// 2. GESTION DES REQUÊTES POST : ÉCRITURE DES DONNÉES & SUPPRESSION DES FICHIERS
// -----------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawInput = file_get_contents('php://input');
    
    if (empty($rawInput)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Corps de la requête vide.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $payload = json_decode($rawInput, true);

    if (!is_array($payload)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'JSON invalide.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // Charger les données existantes
    $currentData = [
        'updatedAt' => date('c'),
        'slides' => [],
        'realisations' => []
    ];

    $oldImages = [];
    if (file_exists($dataFile)) {
        $existing = json_decode(file_get_contents($dataFile), true);
        if (is_array($existing)) {
            $currentData = array_merge($currentData, $existing);
            // Référencer les anciennes images
            if (!empty($existing['realisations']) && is_array($existing['realisations'])) {
                foreach ($existing['realisations'] as $item) {
                    if (!empty($item['image'])) $oldImages[] = $item['image'];
                }
            }
            if (!empty($existing['slides']) && is_array($existing['slides'])) {
                foreach ($existing['slides'] as $item) {
                    if (!empty($item['image'])) $oldImages[] = $item['image'];
                }
            }
        }
    }

    // Suppression explicite d'un fichier demandé
    if (!empty($payload['deleteFile'])) {
        deleteLocalAssetFile($payload['deleteFile']);
    }

    // Mettre à jour les champs fournis
    if (isset($payload['slides']) && is_array($payload['slides'])) {
        $currentData['slides'] = $payload['slides'];
    }

    if (isset($payload['realisations']) && is_array($payload['realisations'])) {
        $currentData['realisations'] = $payload['realisations'];
        
        // Détecter les images qui ne sont plus présentes dans la nouvelle liste et les supprimer du disque
        $newImages = [];
        foreach ($currentData['realisations'] as $item) {
            if (!empty($item['image'])) $newImages[] = $item['image'];
        }
        foreach ($currentData['slides'] as $item) {
            if (!empty($item['image'])) $newImages[] = $item['image'];
        }
        
        foreach ($oldImages as $oldImg) {
            if (!in_array($oldImg, $newImages)) {
                deleteLocalAssetFile($oldImg);
            }
        }
    }

    if (isset($payload['pricing']) && is_array($payload['pricing'])) {
        $currentData['pricing'] = $payload['pricing'];
    }

    $currentData['updatedAt'] = date('c');

    // Sauvegarde atomique avec verrouillage exclusif
    $encoded = json_encode($currentData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    
    if ($encoded === false) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Erreur lors de l\'encodage JSON.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $writeResult = @file_put_contents($dataFile, $encoded, LOCK_EX);

    if ($writeResult === false) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Impossible d\'écrire dans data.json. Veuillez vérifier les permissions en écriture (chmod 755 sur le dossier api).'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    echo json_encode([
        'success' => true,
        'message' => 'Données et fichiers mis à jour avec succès.',
        'updatedAt' => $currentData['updatedAt'],
        'slidesCount' => count($currentData['slides']),
        'realisationsCount' => count($currentData['realisations'])
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'error' => 'Méthode non autorisée.'], JSON_UNESCAPED_UNICODE);
