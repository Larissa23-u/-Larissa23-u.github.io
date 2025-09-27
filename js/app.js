console.log("Script chargé");

// Attendre que le contenu de la page soit entièrement chargé
window.addEventListener('load', function() {
    // Sélectionner l'élément du loader
    var loader = document.querySelector('.loader');
    // Masquer le loader en modifiant son style
    loader.style.display = 'none';
});

// Vous pouvez également ajouter une animation de fondu enchaîné si vous le souhaitez
// loader.style.opacity = '0';
// setTimeout(function() {
//     loader.style.display = 'none';
// }, 500); // Délai pour permettre à l'animation de se terminer avant de masquer l'élément