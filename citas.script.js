// script.js

const quotes = [
  "El único modo de hacer un gran trabajo es amar lo que haces. - Steve Jobs",
  "El éxito no es la clave de la felicidad. La felicidad es la clave del éxito. - Albert Schweitzer",
  "No cuentes los días, haz que los días cuenten. - Muhammad Ali",
  "La vida es 10% lo que te ocurre y 90% cómo reaccionas a ello. - Charles R. Swindoll",
  "El futuro pertenece a aquellos que creen en la belleza de sus sueños. - Eleanor Roosevelt",
  "No dejes que el miedo a perder sea mayor que la emoción de ganar. - Robert Kiyosaki",
  "El único lugar donde el éxito viene antes que el trabajo es en el diccionario. - Vidal Sassoon",
  "La mejor manera de predecir el futuro es inventarlo. - Alan Kay",
  "Cree que puedes y ya estás a mitad de camino. - Theodore Roosevelt",
  "La creatividad es la inteligencia divirtiéndose. - Albert Einstein",
  "No esperes el momento perfecto, toma el momento y hazlo perfecto. - Anónimo",
  "Las pequeñas acciones de hoy construyen los grandes logros de mañana. - Anónimo",
  "Si quieres cambiar el mundo, comienza por cambiarte a ti mismo. - Anónimo",
  "La perseverancia convierte lo imposible en posible. - Anónimo",
  "Aprende a disfrutar el proceso, no solo el resultado. - Anónimo",
  "El miedo es temporal, el arrepentimiento puede durar toda la vida. - Anónimo",
  "Cada día es una nueva oportunidad para reinventarte. - Anónimo",
  "No hay atajos para llegar a donde vale la pena ir. - Anónimo",
  "La disciplina es el puente entre metas y logros. - Anónimo",
  "La curiosidad es la chispa que enciende la creatividad. - Anónimo",
  "Cree en tu capacidad para aprender y crecer. - Anónimo",
  "Transforma tus dudas en preguntas y tus preguntas en acciones. - Anónimo",
  "La actitud frente a la adversidad define tu camino. - Anónimo",
  "Cuando haces lo que puedes con lo que tienes, siempre avanzas. - Anónimo",
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  document.getElementById('quote').innerText = randomQuote;
}
