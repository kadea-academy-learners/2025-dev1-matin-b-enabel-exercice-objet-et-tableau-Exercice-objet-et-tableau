// // Tu disposes d'un tableau nommé `eleves` dont chaque élément est un objet ayant la structure suivante :
// // {
// //   nom: string,      // Le nom de l'élève
// //   notes: number[]   // Un tableau de notes (nombres) obtenues par l'élève
// // }
// //
// // Écris une fonction `showStudentBulletin(eleves)` qui, pour chaque élève du tableau, retourne un bulletin scolaire contenant :
// // - Son nom
// // - Sa moyenne (calculée à partir de ses notes, arrondie à deux décimales)
// // - Un commentaire basé sur la moyenne obtenue :
// //     - Moyenne >= 16 : "Excellent"
// //     - Moyenne >= 14 : "Très Bien"
// //     - Moyenne >= 12 : "Bien"
// //     - Moyenne >= 10 : "Passable"
// //     - Moyenne < 10  : "À revoir"
// // Dans le cas où l'élève n'a pas de notes, la moyenne doit être considérée comme 0 et le commentaire "À revoir".
// function showStudentBulletin(eleves) {
	
// }

// module.exports = {
// 	showStudentBulletin,
// };
function showStudentBulletin(eleves) {
    // On retourne un nouveau tableau de bulletins
    return eleves.map((eleve) => {
        // Si l'élève n’a pas de notes, moyenne = 0
        if (!eleve.notes || eleve.notes.length === 0) {
            return {
                nom: eleve.nom,
                moyenne: 0,
                commentaire: "À revoir",
            };
        }

        // Calcul de la moyenne
        const somme = eleve.notes.reduce((total, note) => total + note, 0);
        const moyenne = +(somme / eleve.notes.length).toFixed(2); // arrondie à 2 décimales

        // Détermination du commentaire
        let commentaire = "";
        if (moyenne >= 16) commentaire = "Excellent";
        else if (moyenne >= 14) commentaire = "Très Bien";
        else if (moyenne >= 12) commentaire = "Bien";
        else if (moyenne >= 10) commentaire = "Passable";
        else commentaire = "À revoir";

        // On retourne le bulletin de l'élève
        return {
            nom: eleve.nom,
            moyenne: moyenne,
            commentaire: commentaire,
        };
    });
}

module.exports = {
    showStudentBulletin,
};
