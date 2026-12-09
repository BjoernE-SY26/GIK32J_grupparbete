// Samlar funktionerna (actions) som ska köras när användaren klickar.
const actions = {
  //Action: visa min favoritglass.
  //button: knappen som klickades (skickas med).
  "show-favorite-icecream"(button) {
    //Data:
    const favoriteIcecream = button.dataset.favoriteIcecream;
    //Target:
    const answer = document.querySelector(
      '[data-js-target="favorite-icecream-answer"]',
    );

    // Visa resultatet i target (enligt ovan)
    answer.textContent = "Min favoritglass är " + favoriteIcecream + "!";
  },

  //Action: din favoritglass!
  //button: knappen som klickades (skickas med).
  "show-your-favorite-icecream"(button) {
    //Data:
    const yourFavoriteIcecream = button.dataset.yourFavoriteIcecream;
    //Target:
    const answer = document.querySelector(
      '[data-js-target="your-favorite-icecream-answer"]',
    );

    //Visa resultat i target (your-favorite-icecream-answer)
    answer.textContent =
      "Det är ju självklart att din favoritglass också är " +
      yourFavoriteIcecream +
      "! Det finns ingen annan som kan vara favoriten!";
  },
  //Denna knapp är/hör till submit-knappen på index.html.
  //Eftersom den numer dock nyttjas av PHP, är den bortkommenterad - ifall vi skulle vilja använda den igen någon gång i framtiden.
  //Action: knappen på index.html som klickas
  /*'submitted-form'(button) {
//Data:
  const informationAfterSubmit =
    button.dataset.informationAfterSubmit;
//Target:
  const answer = document.querySelector(
    '[data-js-target="submit-answer"]'
  );
//Visa resultat
  answer.textContent = informationAfterSubmit;
} */
};

/*
  Gemensam event listener:
  Lyssnar efter klick på hela dokumentet och hanterar
  element som har attributet data-js-action.
*/

document.addEventListener("click", (event) => {
  // Hittar närmaste element med attributet data-js-action.
  const button = event.target.closest("[data-js-action]");

  // Om inget sådant element hittas avslutas funktionen.
  if (!button) return;

  // Hämtar värdet från knappens data-js-action.
  const actionName = button.dataset.jsAction;

  // Använder värdet för att köra rätt funktion i actions-objektet.
  // Skickar med knappen till funktionen.
  actions[actionName](button);
});
