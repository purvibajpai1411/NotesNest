// ==========================
// NOTESNEST APP
// ==========================

let notes =
JSON.parse(
localStorage.getItem("notesNestNotes")
) || [];

let editingId = null;

// ==========================
// ELEMENTS
// ==========================

const notesContainer =
document.getElementById(
"notesContainer"
);

const emptyState =
document.getElementById(
"emptyState"
);

const modal =
document.getElementById(
"noteModal"
);

const addNoteBtn =
document.getElementById(
"addNoteBtn"
);

const cancelBtn =
document.getElementById(
"cancelBtn"
);

const saveNoteBtn =
document.getElementById(
"saveNoteBtn"
);

const searchInput =
document.getElementById(
"searchInput"
);

const categoryFilter =
document.getElementById(
"categoryFilter"
);

const themeToggle =
document.getElementById(
"themeToggle"
);

const noteTitle =
document.getElementById(
"noteTitle"
);

const noteContent =
document.getElementById(
"noteContent"
);

const noteCategory =
document.getElementById(
"noteCategory"
);

const charCount =
document.getElementById(
"charCount"
);

// ==========================
// THEME
// ==========================

function loadTheme(){

const theme =
localStorage.getItem(
"notesNestTheme"
);

if(theme === "dark"){

document.body.classList.add(
"dark"
);

themeToggle.textContent = "☀️";

}

}

function toggleTheme(){

document.body.classList.toggle(
"dark"
);

if(
document.body.classList.contains(
"dark"
)
){

localStorage.setItem(
"notesNestTheme",
"dark"
);

themeToggle.textContent = "☀️";

}
else{

localStorage.setItem(
"notesNestTheme",
"light"
);

themeToggle.textContent = "🌙";

}

}

themeToggle.addEventListener(
"click",
toggleTheme
);

// ==========================
// MODAL
// ==========================

function openModal(){

modal.classList.add(
"show"
);

}

function closeModal(){

modal.classList.remove(
"show"
);

clearForm();

}

addNoteBtn.addEventListener(
"click",
()=>{

editingId = null;

document.getElementById(
"modalTitle"
).textContent =
"Add Note";

openModal();

}
);

cancelBtn.addEventListener(
"click",
closeModal
);

// ==========================
// CHARACTER COUNTER
// ==========================

noteContent.addEventListener(
"input",
()=>{

charCount.textContent =
noteContent.value.length;

}
);

// ==========================
// SAVE NOTES
// ==========================

function saveNote(){

const title =
noteTitle.value.trim();

const content =
noteContent.value.trim();

const category =
noteCategory.value;

const color =
document.querySelector(
'input[name="color"]:checked'
).value;

if(
!title ||
!content
){

alert(
"Please fill all fields."
);

return;

}

if(editingId){

notes = notes.map(note=>{

if(note.id === editingId){

return{

...note,

title,
content,
category,
color

};

}

return note;

});

}
else{

notes.push({

id:Date.now(),

title,
content,
category,
color,

pinned:false,

createdAt:
new Date()
.toLocaleString()

});

}

saveToStorage();

renderNotes();

closeModal();

}

saveNoteBtn.addEventListener(
"click",
saveNote
);

// ==========================
// STORAGE
// ==========================

function saveToStorage(){

localStorage.setItem(

"notesNestNotes",

JSON.stringify(
notes
)

);

}

// ==========================
// RENDER
// ==========================

function renderNotes(){

let filteredNotes =
[...notes];

const searchValue =
searchInput.value
.toLowerCase();

const selectedCategory =
categoryFilter.value;

filteredNotes =
filteredNotes.filter(note=>{

const matchesSearch =

note.title
.toLowerCase()
.includes(searchValue)

||

note.content
.toLowerCase()
.includes(searchValue);

const matchesCategory =

selectedCategory === "all"

||

note.category ===
selectedCategory;

return (
matchesSearch &&
matchesCategory
);

});

filteredNotes.sort(
(a,b)=>

b.pinned -
a.pinned

);

notesContainer.innerHTML =
"";

if(filteredNotes.length === 0){

emptyState.style.display =
"block";

return;

}

emptyState.style.display =
"none";

filteredNotes.forEach(note=>{

const card =
document.createElement(
"div"
);

card.className =
`note-card ${note.color}`;

card.innerHTML =

`
${note.pinned ?
'<div class="pin">📌</div>'
:
''
}

<div class="note-title">
${note.title}
</div>

<div class="note-category">
${note.category}
</div>

<div class="note-content">
${note.content}
</div>

<div class="note-footer">

<small>
${note.createdAt}
</small>

<div class="note-actions">

<button
class="icon-btn"
onclick="togglePin(${note.id})">

📌

</button>

<button
class="icon-btn"
onclick="editNote(${note.id})">

✏️

</button>

<button
class="icon-btn"
onclick="deleteNote(${note.id})">

🗑️

</button>

</div>

</div>
`;

notesContainer.appendChild(
card
);

});

}

// ==========================
// DELETE
// ==========================

function deleteNote(id){

const confirmed =
confirm(
"Delete this note?"
);

if(!confirmed) return;

notes =
notes.filter(
note =>
note.id !== id
);

saveToStorage();

renderNotes();

}

// ==========================
// EDIT
// ==========================

function editNote(id){

const note =
notes.find(
n => n.id === id
);

if(!note) return;

editingId = id;

document.getElementById(
"modalTitle"
).textContent =
"Edit Note";

noteTitle.value =
note.title;

noteContent.value =
note.content;

noteCategory.value =
note.category;

charCount.textContent =
note.content.length;

const colorInput =
document.querySelector(
`input[value="${note.color}"]`
);

if(colorInput){

colorInput.checked = true;

}

openModal();

}

// ==========================
// PIN
// ==========================

function togglePin(id){

notes =
notes.map(note=>{

if(note.id === id){

note.pinned =
!note.pinned;

}

return note;

});

saveToStorage();

renderNotes();

}

// ==========================
// CLEAR FORM
// ==========================

function clearForm(){

noteTitle.value = "";

noteContent.value = "";

noteCategory.value =
"Study";

charCount.textContent = "0";

document.querySelector(
'input[value="lavender"]'
).checked = true;

}

// ==========================
// FILTERS
// ==========================

searchInput.addEventListener(
"input",
renderNotes
);

categoryFilter.addEventListener(
"change",
renderNotes
);

// ==========================
// GLOBAL FUNCTIONS
// ==========================

window.deleteNote =
deleteNote;

window.editNote =
editNote;

window.togglePin =
togglePin;

// ==========================
// INIT
// ==========================

loadTheme();

renderNotes();