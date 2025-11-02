// // // // // Crée un tableau `notes` contenant 5 nombres
// // // // // Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
// // // // // - Calcule la moyenne des notes
// // // // // - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"

// // // // function averageNote(notes) {
	
// // // // }

// // // // module.exports = {
// // // // 	averageNote,
// // // // };
// // // function averageNote(notes) {
// // //     // Vérifie que le tableau n'est pas vide
// // //     if (!Array.isArray(notes) || notes.length === 0) {
// // //         return "Aucune note fournie";
// // //     }

// // //     // Calcule la somme des notes
// // //     const somme = notes.reduce((total, note) => total + note, 0);

// // //     // Calcule la moyenne
// // //     const moyenne = somme / notes.length;

// // //     // Retourne le message selon la moyenne
// // //     if (moyenne >= 10) {
// // //         return "Réussi";
// // //     } else {
// // //         return "Échoué";
// // //     }
// // // }

// // // module.exports = {
// // //     averageNote,
// // // };
// // // array-average.js
// // function averageNote(notes) {
// //   if (!notes || notes.length === 0) return "Échoué"; // Correction message exact
// //   const somme = notes.reduce((acc, val) => acc + val, 0);
// //   return somme / notes.length;
// // }

// // module.exports = averageNote;
// function averageNote(notes) {
//   if (!notes || notes.length === 0) return "Échoué";

//   const somme = notes.reduce((acc, val) => acc + val, 0);
//   const moyenne = somme / notes.length;

//   return moyenne >= 10 ? "Réussi" : "Échoué";
// }

// module.exports = averageNote;
function averageNote(notes) {
  if (!notes || notes.length === 0) return "Échoué"; // tableau vide

  const somme = notes.reduce((acc, val) => acc + val, 0);
  const moyenne = somme / notes.length;

  return moyenne >= 10 ? "Réussi" : "Échoué";
}

module.exports = averageNote;



