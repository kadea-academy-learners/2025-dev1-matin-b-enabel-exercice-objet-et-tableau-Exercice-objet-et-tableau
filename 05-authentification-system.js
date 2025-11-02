// // // auth-system.js

// const baseDeDonnees = [];

// function signUp(nom, email, mdp, mdpConfirm) {
//   // Vérifie si l'email existe déjà
//   if (baseDeDonnees.find(u => u.email === email)) {
//     return "Erreur: cet email existe déjà";
//   }

//   // Vérifie si les mots de passe correspondent
//   if (mdp !== mdpConfirm) {
//     return "Erreur: les mots de passe ne correspondent pas";
//   }

//   const user = { nom, email, mdp, estBloque: false };
//   baseDeDonnees.push(user);
//   return user;
// }

// function login(email, mdp) {
//   const user = baseDeDonnees.find(u => u.email === email);

//   if (!user) return "Erreur: utilisateur non trouvé";
//   if (user.mdp !== mdp) return "Erreur: mot de passe incorrect";
//   if (user.estBloque) return "Erreur: utilisateur bloqué";

//   return "Connexion réussie";
// }

// module.exports = { signUp, login, baseDeDonnees };
const baseDeDonnees = [];
let idCounter = 1;

function signUp(nom, email, password, passwordConfirm) {
  if (baseDeDonnees.find(u => u.email === email)) {
    return "Erreur: cet email existe déjà";
  }

  if (password !== passwordConfirm) {
    return "Erreur: les mots de passe ne correspondent pas";
  }

  const user = {
    id: idCounter++,
    nom,
    email,
    password,
    estBloque: false,
    estConnecte: false
  };

  baseDeDonnees.push(user);
  return user; // retourne l'objet
}

function login(email, password) {
  const user = baseDeDonnees.find(u => u.email === email);

  if (!user) return "Erreur: utilisateur non trouvé";
  if (user.password !== password) return "Erreur: mot de passe incorrect";
  if (user.estBloque) return "Erreur: utilisateur bloqué";

  user.estConnecte = true;
  return user; // retourne l'objet pour matcher toMatchObject
}

module.exports = { signUp, login, baseDeDonnees };
