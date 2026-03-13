function createNote() {
  let textArea = document.querySelector(".msj-info");
  let fontFamilySeleccion = document.querySelector("#font");
  let colorSeleccion = document.querySelector("#color");
  let noteContainer = document.querySelector(".newNotes");

  if (!textArea.value) return;

  const noteWrapper = document.createElement("div");
  noteWrapper.classList.add("newNote");
  noteWrapper.style.fontFamily = fontFamilySeleccion.value;
  noteWrapper.style.backgroundColor = colorSeleccion.value;

  let newNote = document.createElement("p");
  newNote.textContent = textArea.value;
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", () => {
    noteWrapper.classList.add("fade-out");
    
    setTimeout(() => {
      noteWrapper.remove();
    }, 500);
  });

  if (esColorOscuro(colorSeleccion.value)) {
    newNote.style.color = "white";
  }

  noteWrapper.append(newNote, deleteBtn);

  noteContainer.prepend(noteWrapper);
  textArea.value = "";
  textArea.focus();
}

function esColorOscuro(colorHex) {
  const hex = colorHex.replace("#", "");

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  const luminosidad = (r * 299 + g * 587 + b * 114) / 1000;

  return luminosidad < 128;
}

let segundos = 10;
const displaySegundos = document.querySelector("#countdown");

function reloj() {
  setInterval(() => {
    segundos--;
    if (segundos <= 0) {
      createNote();
      segundos = 10;
    }
    displaySegundos.textContent = segundos;
  }, 1000);
}

reloj();
