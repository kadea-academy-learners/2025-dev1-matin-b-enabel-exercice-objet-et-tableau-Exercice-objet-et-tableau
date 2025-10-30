// Crée un tableau `notes` contenant 5 nombres
// Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
// - Calcule la moyenne des notes
// - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"

// Crée un tableau `notes` contenant 5 nombres
// Écrire une fonction averageNote avec `notes` comme paramètre qui effectue les opérations suivantes :
// - Calcule la moyenne des notes
// - Retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"


const notes = [12, 14, 8, 10, 16];

function averageNote(notes) {

  const total = notes.reduce((sum, note) => sum + note, 0);

  const moyenne = total / notes.length;

  if (moyenne >= 10) {
    return "Réussi";
  } else {
    return "Échoué";
  }
}

console.log(averageNote(notes)); // Affichera "Réussi"

module.exports = {
  averageNote,
};




