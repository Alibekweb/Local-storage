const noteInput = document.getElementById('noteInput');
const saveBtn = document.getElementById('saveBtn');
const notesContainer = document.getElementById('notesContainer');

// 1. Dastlabki yuklanish
document.addEventListener('DOMContentLoaded', displayNotes);

// 2. Saqlash tugmasi bosilganda
saveBtn.addEventListener('click', () => {
    const noteText = noteInput.value;
    if (!noteText) return;

    const notes = getNotesFromStorage();
    notes.push(noteText);
    localStorage.setItem('myNotes', JSON.stringify(notes));

    noteInput.value = '';
    displayNotes();
});

// 3. Xotiradan ma'lumotlarni olish
function getNotesFromStorage() {
    return localStorage.getItem('myNotes') ? JSON.parse(localStorage.getItem('myNotes')) : [];
}

// 4. Ekranga chiqarish
function displayNotes() {
    notesContainer.innerHTML = '';
    const notes = getNotesFromStorage();

    notes.forEach((note, index) => {
        const noteDiv = document.createElement('div');
        noteDiv.classList.add('note-card');
        noteDiv.innerHTML = `
            <span class="delete-note" onclick="deleteNote(${index})">&times;</span>
            <p>${note}</p>
        `;
        notesContainer.appendChild(noteDiv);
    });
}

// 5. O'chirish funksiyasi
function deleteNote(index) {
    const notes = getNotesFromStorage();
    notes.splice(index, 1);
    localStorage.setItem('myNotes', JSON.stringify(notes));
    displayNotes();
}