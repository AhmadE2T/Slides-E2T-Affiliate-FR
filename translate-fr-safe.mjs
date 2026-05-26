import fs from "node:fs";

const filePath = "./assets/index-UFoGpxLQ.fix.js";
let content = fs.readFileSync(filePath, "utf8");

const replacements = [
  ["Echelle de progression — nao exceder os contratos permitidos para o seu saldo.", "Echelle de progression — ne depassez pas les contrats autorises pour votre solde."],
  ["Passar com as regras cumpridas leva a uma oferta financiada garantida da Helios Trading Partners, alinhada com os parametros da conta de avaliacao.", "Reussir en respectant les regles mene a une offre financee garantie de Helios Trading Partners, alignee sur les parametres du compte d'evaluation."],
  ["Limite de perda diaria — ao atingir, reprova a avaliacao.", "Limite de perte journaliere — une fois atteint, l'evaluation echoue."],
  ["Echelle de progression — exceder os limites de contratos bloqueia a conta ate ao dia seguinte de negociacao.", "Echelle de progression — depasser les limites de contrats bloque le compte jusqu'au jour de trading suivant."],
  ["Subscricao — as renovacoes nao reiniciam o saldo.", "Abonnement — les renouvellements ne reinitialisent pas le solde."],
  ["Reinicios — disponiveis a qualquer momento na avaliacao, nao prolongam a subscricao e nao estao disponiveis apos financiamento.", "Reinitialisations — disponibles a tout moment pendant l'evaluation, ne prolongent pas l'abonnement et ne sont plus disponibles apres financement."],
  ["Taxas CME de dados repercutidas (~$140–156 / bolsa / mes)", "Frais de donnees CME repercutes (~140-156$ / bourse / mois)"],
  ["5 dias de inatividade nao programada podem terminar a conta", "5 jours d'inactivite non planifiee peuvent fermer le compte"],
  ["IMPORTANTE — o capital aberto ainda pode reprovar uma conta mesmo com Drawdown EOD se cair abaixo do minimo.", "IMPORTANT — le capital ouvert peut encore invalider un compte, meme avec Drawdown EOD, s'il passe sous le minimum."],
  ["Limite de perda diaria e Drawdown EOD — quebrar estas regras reprova a avaliacao.", "Limite de perte journaliere et Drawdown EOD — enfreindre ces regles fait echouer l'evaluation."],
  ["O trader deve atingir a Objectif de profit para o tamanho da sua conta e cumprir todos os outros objetivos.", "Le trader doit atteindre l'objectif de profit pour la taille de son compte et respecter tous les autres objectifs."],
  ["Avaliacoes ? os non-professionnels nao pagam taxas extra de dados. Os profissionais pagam por bolsa todos os meses.", "Evaluations ? les non-professionnels ne paient pas de frais de donnees supplementaires. Les professionnels paient par bourse chaque mois."]
];

for (const [from, to] of replacements) {
  content = content.split(from).join(to);
}

fs.writeFileSync(filePath, content);
console.log("OK");
