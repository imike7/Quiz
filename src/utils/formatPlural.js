const declension = (number, words) => {
  const pluralRules = new Intl.PluralRules('ru-RU');
  const rule = pluralRules.select(number);

  const formsMap = {
    one: words[0],
    few: words[1],
    many: words[2],
  };

  return `${number} ${formsMap[rule] || words[2]}`;
};

export const formatPlural = (phrase) => {
  const [numberStr, word] = phrase.split(' ');
  const number = parseInt(numberStr, 10);

  const formsMap = {
    question: ['вопрос', 'вопроса', 'вопросов'],
    error: ['ошибка', 'ошибки', 'ошибок'],
  };

  let key;
  if (word === 'вопрос') key = 'question';
  else if (word === 'ошибка') key = 'error';
  else return phrase;

  const forms = formsMap[key];
  if (!forms) return phrase;

  return declension(number, forms);
};
