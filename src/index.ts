type Tache = {
  id: number;
  titre: string;
  faite: boolean;
};

const taches: Tache[] = [
  { id: 1, titre: 'Réviser les bases de TypeScript', faite: true },
  { id: 2, titre: 'Créer un composant React', faite: false },
  { id: 3, titre: 'Découvrir Docker', faite: false },
];

console.log(`Ma liste de tâches (${taches.length}) :`);

for (const { id, titre, faite } of taches) {
  console.log(`${faite ? '[x]' : '[ ]'} ${id}. ${titre}`);
}
