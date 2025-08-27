const notes = [
  {
    id: 3,
    title: "third note",
    body: "some dummy text third",
    updated: "2024-09-21T16:44:46.350Z",
  },
  {
    id: 2,
    title: "second note",
    body: "some dummy text second",
    updated: "2024-09-21T10:49:45.276Z",
  },
  {
    id: 1,
    title: "first note",
    body: "some dummy text first",
    updated: "2024-09-21T16:45:32.514Z",
  },
];

export default class NotesAPI {
  static getAllNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("notes-app")) || [];
    return savedNotes.sort((a, b) => {
      return new Date(a.updated) > new Date(b.updated) ? -1 : 1;
    });
  }

  static saveNote(noteToSave) {
    const notes = NotesAPI.getAllNotes();
    const existedNote = notes.find((n) => n.id == noteToSave.id);
    if (existedNote) {
      existedNote.title = noteToSave.title;
      existedNote.body = noteToSave.body;
      existedNote.updated = new Date().toISOString();
    } else {
      noteToSave.id = new Date().getTime();
      noteToSave.updated = new Date().toISOString();
      notes.push(noteToSave);
    }
    localStorage.setItem("notes-app", JSON.stringify(notes));
  }

  static deleteNote(id) {
    const filteredNotes = NotesAPI.getAllNotes().filter((n) => n.id != id);
    localStorage.setItem("notes-app", JSON.stringify(filteredNotes));
  }
}
