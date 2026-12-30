// npm run voir : affiche les dernières commandes et les derniers messages reçus
import { base } from './base.js';

const commandes = base.prepare('SELECT * FROM commandes ORDER BY id DESC LIMIT 20').all();
const lignes = base.prepare('SELECT nom, quantite FROM commande_lignes WHERE commande_id = ?');

console.log(`\nCOMMANDES (${commandes.length})`);
for (const c of commandes) {
    console.log(`\n  N° ${c.id}, ${c.cree_le} UTC : ${c.total} FCFA`);
    console.log(`  ${c.nom}, ${c.telephone}, ${c.mode === 'livraison' ? `à livrer : ${c.adresse}` : 'à emporter'}`);
    for (const l of lignes.all(c.id)) console.log(`    ${l.quantite} x ${l.nom}`);
    if (c.note) console.log(`    Note : ${c.note}`);
}

const messages = base.prepare('SELECT * FROM messages ORDER BY id DESC LIMIT 20').all();
console.log(`\nMESSAGES (${messages.length})`);
for (const m of messages) console.log(`\n  ${m.cree_le} UTC, ${m.nom} <${m.email}>\n  ${m.message}`);
console.log();
