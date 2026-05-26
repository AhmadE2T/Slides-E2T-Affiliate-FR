import fs from "node:fs";
const filePath = "./assets/index-UFoGpxLQ.fix.js";
let c = fs.readFileSync(filePath, "utf8");
const reps = [
  [" — nao exceder os contratos permitidos para o seu saldo.", " — ne depassez pas les contrats autorises pour votre solde."],
  [" — ao atingir, reprova a avaliacao.", " — une fois atteint, l'evaluation echoue."],
  [" — exceder os limites de contratos bloqueia a conta ate ao dia seguinte de negociacao.", " — depasser les limites de contrats bloque le compte jusqu'au jour de trading suivant."],
  [" — quebrar estas regras reprova a avaliacao.", " — enfreindre ces regles fait echouer l'evaluation."],
  [" os nao profissionais nao pagam taxas extra de dados. Os profissionais pagam por bolsa todos os meses.", " les non-professionnels ne paient pas de frais de donnees supplementaires. Les professionnels paient par bourse chaque mois."]
];
for (const [f,t] of reps) c = c.split(f).join(t);
fs.writeFileSync(filePath,c);
console.log('OK');
