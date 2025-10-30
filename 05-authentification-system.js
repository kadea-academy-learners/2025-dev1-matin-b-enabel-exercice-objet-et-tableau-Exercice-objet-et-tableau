// 1. Crée un tableau nommé `baseDeDonnees` qui contiendra des objets représentant des utilisateurs.
//    Chaque utilisateur doit avoir les propriétés suivantes :
//    - id: number (identifiant unique)
//    - nom: string
//    - email: string
//    - password: string
//    - estConnecte: boolean (indique si l'utilisateur est connecté)
//    - estBloque: boolean (indique si l'utilisateur est bloqué)

// 2. Écris une fonction `signUp(nom, email, password, confirmPassword)` qui :
//    - Vérifie si l'email existe déjà dans `baseDeDonnees`. Si oui, retourne un message d'erreur.
//    - Vérifie si `password` et `confirmPassword` sont identiques. Si non, retourne un message d'erreur.
//    - Sinon, ajoute le nouvel utilisateur à `baseDeDonnees` (avec un id unique, estConnecte à false, estBloque à false) et retourne l'objet utilisateur créé.

// 3. Écris une fonction `login(email, password)` qui :
//    - Recherche l'utilisateur correspondant à l'email dans `baseDeDonnees`.
//    - Si l'utilisateur n'existe pas ou si le mot de passe est incorrect, retourne un message d'erreur.
//    - Si l'utilisateur est bloqué (`estBloque` à true), retourne un message d'erreur spécifique.
//    - Sinon, met à jour `estConnecte` à true pour cet utilisateur et retourne l'objet utilisateur connecté.

const baseDeDonnees = [];

function signUp(nom, email, password, confirmPassword) {
  const utilisateurExistant = baseDeDonnees.find(u => u.email === email);
  if (utilisateurExistant) {
    return "Erreur: cet email existe déjà";
  }

  if (password !== confirmPassword) {
    return "Erreur: les mots de passe ne correspondent pas";
  }

  const nouvelUtilisateur = {
    id: baseDeDonnees.length + 1,
    nom: nom,
    email: email,
    password: password,
    estConnecte: false,
    estBloque: false,
  };

  baseDeDonnees.push(nouvelUtilisateur);

  return nouvelUtilisateur;
}

function login(email, password) {
  // Recherche l'utilisateur par email
  const utilisateur = baseDeDonnees.find(u => u.email === email);

  if (!utilisateur) {
    return "Erreur: utilisateur non trouvé";
  }

  if (utilisateur.estBloque) {
    return "Erreur: utilisateur bloqué";
  }

  if (utilisateur.password !== password) {
    return "Erreur: mot de passe incorrect";
  }

  utilisateur.estConnecte = true;
  return utilisateur;
}

function logout(email) {
  const utilisateur = baseDeDonnees.find(u => u.email === email);

  if (!utilisateur) {
    return "Erreur: utilisateur non trouvé";
  }

  if (!utilisateur.estConnecte) {
    return "Erreur: l'utilisateur n'est pas connecté";
  }

  utilisateur.estConnecte = false;
  return `${utilisateur.nom} s'est déconnecté avec succès`;
}

function blockUser(email) {
  const utilisateur = baseDeDonnees.find(u => u.email === email);

  if (!utilisateur) {
    return "Erreur: utilisateur non trouvé";
  }

  utilisateur.estBloque = true;
  utilisateur.estConnecte = false;

  return `${utilisateur.nom} a été bloqué`;
}

console.log(signUp("Alice", "alice@email.com", "1234", "1234"));
console.log(signUp("Bob", "bob@email.com", "abcd", "abcd"));
console.log(signUp("Charlie", "alice@email.com", "pass", "pass")); // duplicate email
console.log(login("alice@email.com", "1234"));
console.log(blockUser("bob@email.com"));
console.log(login("bob@email.com", "abcd"));
console.log(logout("alice@email.com"));

module.exports = { baseDeDonnees, signUp, login, logout, blockUser };