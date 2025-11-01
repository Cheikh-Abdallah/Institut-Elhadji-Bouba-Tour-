# Script de vérification - Institut Elhadji Bouba Touré
# Vérifie que tous les fichiers et dossiers sont en place

Write-Host "=== VÉRIFICATION DU SITE INSTITUT ELHADJI BOUBA TOURÉ ===" -ForegroundColor Green
Write-Host ""

$basePath = "c:\xampp\htdocs\Institut Elhadji Bouba Toure"

# Fonction de vérification
function Test-FileExists {
    param($FilePath, $Description)
    if (Test-Path $FilePath) {
        Write-Host "✅ $Description" -ForegroundColor Green
        return $true
    } else {
        Write-Host "❌ $Description - MANQUANT" -ForegroundColor Red
        return $false
    }
}

# Vérification des fichiers HTML
Write-Host "📄 FICHIERS HTML :" -ForegroundColor Yellow
Test-FileExists "$basePath\index.html" "Page d'accueil"
Test-FileExists "$basePath\about.html" "Page À propos"
Test-FileExists "$basePath\formations.html" "Page Formations"
Test-FileExists "$basePath\galerie.html" "Page Galerie"
Test-FileExists "$basePath\contact.html" "Page Contact"
Test-FileExists "$basePath\404.html" "Page d'erreur 404"
Write-Host ""

# Vérification des fichiers CSS/JS
Write-Host "🎨 FICHIERS STYLES ET SCRIPTS :" -ForegroundColor Yellow
Test-FileExists "$basePath\CSS\style.css" "Fichier CSS principal"
Test-FileExists "$basePath\JS\script.js" "Fichier JavaScript principal"
Write-Host ""

# Vérification des dossiers assets
Write-Host "📁 DOSSIERS ASSETS :" -ForegroundColor Yellow
Test-FileExists "$basePath\assets\images" "Dossier images"
Test-FileExists "$basePath\assets\icons" "Dossier icônes"
Test-FileExists "$basePath\assets\videos" "Dossier vidéos"
Test-FileExists "$basePath\assets\icons\favicon.svg" "Favicon SVG"
Write-Host ""

# Vérification des fichiers de configuration
Write-Host "⚙️ FICHIERS DE CONFIGURATION :" -ForegroundColor Yellow
Test-FileExists "$basePath\.htaccess" "Configuration Apache"
Test-FileExists "$basePath\README.md" "Documentation README"
Write-Host ""

# Vérification de la taille des fichiers principaux
Write-Host "📊 TAILLE DES FICHIERS PRINCIPAUX :" -ForegroundColor Yellow
if (Test-Path "$basePath\CSS\style.css") {
    $cssSize = (Get-Item "$basePath\CSS\style.css").Length
    Write-Host "CSS : $([math]::Round($cssSize/1KB, 2)) KB" -ForegroundColor Cyan
}
if (Test-Path "$basePath\JS\script.js") {
    $jsSize = (Get-Item "$basePath\JS\script.js").Length  
    Write-Host "JavaScript : $([math]::Round($jsSize/1KB, 2)) KB" -ForegroundColor Cyan
}
Write-Host ""

# Instructions de démarrage
Write-Host "🚀 INSTRUCTIONS DE DÉMARRAGE :" -ForegroundColor Yellow
Write-Host "1. Assurez-vous que XAMPP est démarré (Apache)" -ForegroundColor White
Write-Host "2. Ouvrez votre navigateur" -ForegroundColor White
Write-Host "3. Allez à : http://localhost/Institut%20Elhadji%20Bouba%20Toure/" -ForegroundColor Cyan
Write-Host ""

# Checklist pour compléter le site
Write-Host "📋 CHECKLIST POUR FINALISER LE SITE :" -ForegroundColor Yellow
Write-Host "□ Ajouter le logo officiel dans assets/images/logo.png" -ForegroundColor White
Write-Host "□ Ajouter les photos de l'équipe dans assets/images/" -ForegroundColor White
Write-Host "□ Ajouter les photos de galerie dans assets/images/gallery/" -ForegroundColor White
Write-Host "□ Configurer Google Maps avec les vraies coordonnées" -ForegroundColor White
Write-Host "□ Vérifier les numéros de téléphone et emails" -ForegroundColor White
Write-Host "□ Tester toutes les fonctionnalités" -ForegroundColor White
Write-Host "□ Optimiser les images pour le web" -ForegroundColor White
Write-Host ""

Write-Host "=== VÉRIFICATION TERMINÉE ===" -ForegroundColor Green