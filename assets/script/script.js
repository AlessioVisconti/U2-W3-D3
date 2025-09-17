const getBook = () => {
  fetch("https://striveschool-api.herokuapp.com/books")
    .then((response) => {
      console.log(response);
      if (response.ok) {
        // stiamo ritornando la Promise che gestisce la conversione del dato, e verrà presa
        // in carico dal successivo .then() che scatterà quando avrà finito la conversione
        // il return è obbligatorio!
        return response.json();
      } else {
        // questo throw ci fa finire direttamente nel catch, evitando che
        // si esegua il secondo then in questo caso in cui i dati non ci sarebbero
        throw new Error("Non siamo riusciti a reperire i dati");
      }
    })
    .then((dataObj) => {
      console.log("SECONDO THEN", dataObj);
      //   QUI SI EFFETTUA IL DOM MANIMULATION PER LA CREAZIONE DELLE COLONNE// PER IL FUTURO COMUNQUE VA TUTTO QUA, TANTO NEL CASO IN CUI NON VIENE LETTO QUALCOSA A MONTE CHE IL RESPONSE E' FALSE, TUTTA QUESTA PARTE LA SALTA E VA IN CATCH(ERROR)
      const rowLibri = document.getElementById("row-Libri");
      dataObj.forEach((book) => {
        const col = document.createElement("div");
        col.className = "col-6 col-md-4 col-xl-3 mb-2";

        const card = document.createElement("div");
        card.className = "card h-100";
        const cardImg = document.createElement("img");
        cardImg.className = "card-img-top h-100";
        cardImg.src = book.img;
        const cardBody = document.createElement("div");
        cardBody.className = "card-body d-flex flex-column justify-content-between";
        const cardTitle = document.createElement("h5");
        cardTitle.className = "card-title";
        cardTitle.innerText = `${book.title}`;
        const cardPrice = document.createElement("p");
        cardPrice.className = "card-text fs-5";
        cardPrice.innerText = `${book.price}`;
        const btnScarta = document.createElement("button");
        btnScarta.className = "btn btn-danger mt-auto";
        btnScarta.innerText = "Scarta";

        btnScarta.addEventListener("click", () => {
          col.remove();
        });
        cardBody.append(cardTitle, cardPrice, btnScarta);
        card.append(cardImg, cardBody);

        col.appendChild(card);
        rowLibri.appendChild(col);
      });
    })
    .catch((error) => {
      alert(error);

      // QUI GESTIREMO DOM MANIPULATION PER GENERAZIONE DI AVVISI DI ERRORE NELLA UI
    })
    .finally(() => {
      console.log("io vengo eseguito in ogni caso");
    });
};

window.addEventListener("DOMContentLoaded", () => {
  getBook();
});
