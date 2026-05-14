const letters = "abcdefghijklmnopqrstuvwxyz";
// Get array from letters
let lettersArray = Array.from(letters);
// select letters container
let lettersContainer = document.querySelector(".letters");

lettersArray.forEach((letter) => {
  let span = document.createElement("span");

  let theLetter = document.createTextNode(letter);

  span.appendChild(theLetter);

  span.className = "letter-box";

  lettersContainer.appendChild(span);
});

// Object Of Words + Categories

let words = {};
let allKeys = [];
let randomPropName = "";
let randomvalueValue = "";
fetch("./hangmanWords.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("fail");
    }
    return response.json();
  })
  .then((data) => {
    words = data;
    allKeys = Object.keys(words);
    console.log(allKeys.length);

    let randomPropNumber = Math.floor(Math.random() * allKeys.length);

    randomPropName = allKeys[randomPropNumber];
    let randomPropValue = words[randomPropName];
    let randomvalueNumber = Math.floor(Math.random() * randomPropValue.length);
    randomvalueValue = randomPropValue[randomvalueNumber];
    document.querySelector(".game-info .category span").innerHTML =
      randomPropName;

    let lettersGuessContainer = document.querySelector(".letters-guess");

    let lettersAndSpace = Array.from(randomvalueValue);

    lettersAndSpace.forEach((letter) => {
      let emptySpan = document.createElement("span");

      if (letter === " ") {
        emptySpan.className = "with-space";
      }
      lettersGuessContainer.appendChild(emptySpan);
    });
    console.log(randomvalueValue);

    let wrongAttempts = 0;

    let theDraw = document.querySelector(".hangman-draw");

    document.addEventListener("click", (e) => {
      let theStatues = false;
      if (e.target.className === "letter-box") {
        e.target.classList.add("clicked");
        let theClickedLetter = e.target.innerHTML.toLowerCase();

        let theChosenWord = Array.from(randomvalueValue.toLowerCase());

        let guessSpan = document.querySelectorAll(".letters-guess span");
        console.log(guessSpan);
        let guessSpanArray = Array.from(guessSpan);
        let trueVlues = 0;
        theChosenWord.forEach((wordLetter, wordindex) => {
          if (theClickedLetter == wordLetter) {
            theStatues = true;
            trueVlues++;
            guessSpan.forEach((span, spanIndex) => {
              if (wordindex === spanIndex) {
                span.innerHTML = wordLetter;
              }
            });
          }
        });
        if (theStatues !== true) {
          wrongAttempts++;

          theDraw.classList.add(`wrong-${wrongAttempts}`);
          // document.getElementById("fail").play();
          if (wrongAttempts === 8) {
            endGame();

            lettersContainer.classList.add("finished");
          }
        } else {
          for (let i = 0; i < guessSpanArray.length; i++) {
            if (guessSpanArray[i].innerHTML !== "") {
              theStatues = true;
            } else {
              theStatues = false;
              break;
            }
          }
        }

        if (theStatues) {
          youWin(wrongAttempts);
        }
      }
    });
    function endGame() {
      let div = document.createElement("div");

      let textDiv = document.createTextNode(
        `Game Over the word is ${randomvalueValue}`
      );

      div.appendChild(textDiv);

      div.className = "popup";

      document.body.appendChild(div);
    }

    function youWin(wrongAttempts) {
      let div = document.createElement("div");
      let textDiv = document.createTextNode(
        `God Jop your rating is ${
          wrongAttempts < 3 ? "Great" : wrongAttempts < 6 ? "Good" : "accepted"
        } `
      );
      div.appendChild(textDiv);

      div.className = "popup";
      document.body.appendChild(div);
    }
    console.log(allKeys);
  });
