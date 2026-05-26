import fs from "node:fs";

const filePath = "./assets/index-UFoGpxLQ.fix.js";
let content = fs.readFileSync(filePath, "utf8");

const replacements = [
  [" — nao exceder os contratos permitidos para o seu saldo.", " — ne depassez pas les contrats autorises pour votre solde."],
  ["Passar com as regras cumpridas leva a uma oferta financiada garantida da ", "Reussir en respectant les regles mene a une offre financee garantie de "],
  [", alinhada com os parametros da conta de avaliacao.", ", alignee sur les parametres du compte d'evaluation."],
  [" — ao atingir, reprova a avaliacao.", " — une fois atteint, l'evaluation echoue."],
  [" — exceder os limites de contratos bloqueia a conta ate ao dia seguinte de negociacao.", " — depasser les limites de contrats bloque le compte jusqu'au jour de trading suivant."],
  [" as renovacoes nao reiniciam o saldo.", " les renouvellements ne reinitialisent pas le solde."],
  [" disponiveis a qualquer momento na avaliacao, nao prolongam a subscricao e nao estao disponiveis apos financiamento.", " disponibles a tout moment pendant l'evaluation, ne prolongent pas l'abonnement et ne sont plus disponibles apres financement."],
  ["Taxas CME de dados repercutidas (~", "Frais de donnees CME repercutes (~"],
  [" / bolsa / mes)", " / bourse / mois)"],
  [" de inatividade nao programada podem terminar a conta", " d'inactivite non planifiee peuvent fermer le compte"],
  [" o capital aberto ainda pode reprovar uma conta mesmo com Drawdown EOD se cair abaixo do minimo.", " le capital ouvert peut encore invalider un compte, meme avec Drawdown EOD, s'il passe sous le minimum."],
  [" — quebrar estas regras reprova a avaliacao.", " — enfreindre ces regles fait echouer l'evaluation."],
  ["Avaliacoes ? os non-professionnels nao pagam taxas extra de dados. Os profissionais pagam por bolsa todos os meses.", "Evaluations ? les non-professionnels ne paient pas de frais de donnees supplementaires. Les professionnels paient par bourse chaque mois."]
];

for (const [from, to] of replacements) {
  content = content.split(from).join(to);
}

fs.writeFileSync(filePath, content);
console.log("OK");
