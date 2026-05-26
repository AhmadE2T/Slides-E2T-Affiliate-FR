import fs from "node:fs";
const filePath = "./assets/index-UFoGpxLQ.fix.js";
let c = fs.readFileSync(filePath, "utf8");
const regs = [
  [/—\s*nao exceder os contratos permitidos para o seu saldo\./gu, "— ne depassez pas les contrats autorises pour votre solde."],
  [/—\s*ao atingir, reprova a avaliacao\./gu, "— une fois atteint, l'evaluation echoue."],
  [/—\s*exceder os limites de contratos bloqueia a conta ate ao dia seguinte de negociacao\./gu, "— depasser les limites de contrats bloque le compte jusqu'au jour de trading suivant."],
  [/—\s*quebrar estas regras reprova a avaliacao\./gu, "— enfreindre ces regles fait echouer l'evaluation."],
  [/O trader deve atingir a Objectif de profit para o tamanho da sua conta e cumprir todos os outros objetivos\./gu, "Le trader doit atteindre l'objectif de profit pour la taille de son compte et respecter tous les autres objectifs."],
];
for (const [re, to] of regs) c = c.replace(re, to);
fs.writeFileSync(filePath, c);
console.log('OK');
