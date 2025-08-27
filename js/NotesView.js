export default class NotesView {
  constructor(root, handlers) {
    this.root = root;

    const { onNoteAdd, onNoteEdit, onNoteSelect, onNoteDelete } = handlers;
    this.onNoteAdd = onNoteAdd;
    this.onNoteEdit = onNoteEdit;
    this.onNoteSelect = onNoteSelect;
    this.onNoteDelete = onNoteDelete;

    this.root.innerHTML = `
          <nav class="notes__sidebar">
        <div class="notes__logo">NOTE APP</div>
        <ul class="notes__list"></ul>
        <button class="notes__add">Add Note</button>
      </nav>
      <main class="notes__perview">
        <input type="text" class="notes__title" placeholder="note title" />
        <textarea
          name=""
          class="notes__body"
          placeholder="Take Some Note..."
        ></textarea>
      </main>`;

    const addNoteBtn = this.root.querySelector(".notes__add");
    const inputTitle = this.root.querySelector(".notes__title");
    const inputBody = this.root.querySelector(".notes__body");

    addNoteBtn.addEventListener("click", () => {
      // run add note method
      this.onNoteAdd();
    });

    [inputTitle, inputBody].forEach((inputField) => {
      inputField.addEventListener("blur", () => {
        const newBody = inputBody.value.trim();
        const newTitle = inputTitle.value.trim();
        this.onNoteEdit(newTitle, newBody);
      });
    });

    // hide notes perview in first loading
    this.updateNotePerviewVisibility(false)
  }

  _createListItemHTML(id, title, body = "", updated) {
    const MAX_BODY_LENGTH = 50;
    return `<li class="notes__list-item" data-note-id="${id}">
            <div class="notes__item-header">
            <span class="notes__small-title">${title}</span>
            <span class="notes__list-trash" data-note-id="${id}">
                <i class="fa-solid fa-trash"></i>
            </span>
            </div>
            <p class="notes__small-body">
            ${body.substring(0, MAX_BODY_LENGTH)}
            ${body.length > MAX_BODY_LENGTH ? "..." : ""}</p>
            <span class="notes__small-updated">${new Date(
              updated
            ).toLocaleString("en", {
              dateStyle: "full",
              timeStyle: "short",
            })}</span>
          </li>`;
  }

  updateNoteList(notes) {
    const notesContainer = this.root.querySelector(".notes__list");

    // empty notelist
    notesContainer.innerHTML = "";
    let notesList = "";
    for (const note of notes) {
      const { id, title, body, updated } = note;
      const html = this._createListItemHTML(id, title, body, updated);
      notesList += html;
    }

    notesContainer.innerHTML = notesList;
    notesContainer.querySelectorAll(".notes__list-item").forEach((noteItem) => {
      noteItem.addEventListener("click", () => {
        this.onNoteSelect(noteItem.dataset.noteId);
      });
    });

    notesContainer
      .querySelectorAll(".notes__list-trash")
      .forEach((noteItem) => {
        noteItem.addEventListener("click", (e) => {
          e.stopPropagation();
          this.onNoteDelete(noteItem.dataset.noteId);
        });
      });
  }

  updateActiveNote(note) {
    this.root.querySelector(".notes__title").value = note.title;
    this.root.querySelector(".notes__body").value = note.body;

    // remove selected class from pervious note
    this.root.querySelectorAll(".notes__list-item").forEach((item) => {
      item.classList.remove("notes__list-item--selected");
    });
    // add selected class to active note:
    this.root
      .querySelector(`.notes__list-item[data-note-id="${note.id}"]`)
      .classList.add("notes__list-item--selected");
  }

  updateNotePerviewVisibility(visible) {
    this.root.querySelector(".notes__perview").style.visibility = visible
      ? "visible"
      : "hidden";
  }
}
