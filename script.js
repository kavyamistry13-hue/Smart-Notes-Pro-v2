// ======================================
// Smart Notes Pro
// Part 4.1
// ======================================

// Buttons
const addBtn = document.getElementById("addBtn");
const quickAdd = document.getElementById("quickAdd");
const saveBtn = document.getElementById("saveNote");
const closeBtn = document.getElementById("closePopup");

// Popup
const popup = document.getElementById("notePopup");

// Inputs
const titleInput = document.getElementById("title");
const noteInput = document.getElementById("noteText");
const categoryInput = document.getElementById("noteCategory");
const colorInput = document.getElementById("noteColor");
const reminderInput = document.getElementById("reminder");
const favoriteInput = document.getElementById("favorite");
const pinnedInput = document.getElementById("pinned");

// Search
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
 
//Search Box
const searchBox = document.querySelector(".searchBox");

searchBox.addEventListener("click", function () {

    search.focus();

});
// Container
const notesContainer = document.getElementById("notesContainer");

//Page Title
const pageTitle = document.getElementById("pageTitle");

// Dashboard
const totalNotes = document.getElementById("dashboardTotal");
const favoriteNotes = document.getElementById("dashboardFav");
const archivedNotes = document.getElementById("dashboardArchive");
const trashNotes = document.getElementById("dashboardTrash");
// Sidebar Counters
const allCount = document.getElementById("allCount");
const favCount = document.getElementById("favCount");
const archiveCount = document.getElementById("archiveCount");
const trashCount = document.getElementById("trashCount");
// ===============================
// Dark Mode Button
// ===============================

const darkBtn =
document.getElementById("darkMode");


// // ===============================
// // Gemini AI Configuration
// // ===============================


//  const GEMINI_URL =
// `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
// // Data
let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editId = null;
let currentView = "all";

// ===============================
// Study Progress
// ===============================

let studyProgress = JSON.parse(
    localStorage.getItem("studyProgress")
) || {

    studyMode:0,

    summaries:0,

    quizzes:0,

    flashcards:0,

    readAloud:0

};
// ===============================
// Achievement
// ===============================
let unlockedAchievements = JSON.parse(
    localStorage.getItem("unlockedAchievements")
) || [];
// ===============================
// Open Popup
// ===============================

function openPopup(){

    popup.classList.remove("hidden");

}

addBtn.onclick = openPopup;

quickAdd.onclick = openPopup;

// ===============================
// Close Popup
// ===============================

function closePopup(){

    popup.classList.add("hidden");

    clearInputs();

}

closeBtn.onclick = closePopup;

// ===============================
// Clear Inputs
// ===============================

function clearInputs(){

    titleInput.value = "";

    noteInput.value = "";

    categoryInput.value = "Study";

    colorInput.value = "#4f46e5";

    reminderInput.value = "";

    favoriteInput.checked = false;

    pinnedInput.checked = false;

    editId = null;

    document.getElementById("popupTitle").textContent =
"Create New Note";

}
// ===============================
// Save Note
// ===============================

saveBtn.onclick = function () {

    const title = titleInput.value.trim();
    const text = noteInput.value.trim();

    if (title === "" || text === "") {
        alert("Please fill all fields!");
        return;
    }

    const note = {
        id: Date.now(),
        title: title,
        text: text,
        category: categoryInput.value,
        color: colorInput.value,
        reminder: reminderInput.value,
        favorite: favoriteInput.checked,
        pinned: pinnedInput.checked,
        archived: false,
        trash: false,
        date: new Date().toLocaleString()
    };

    if(editId !== null){

    notes = notes.map(n => {

        if(n.id === editId){

            return{

                ...n,

                title:title,

                text:text,

                category:categoryInput.value,

                color:colorInput.value,

                reminder:reminderInput.value,

                favorite:favoriteInput.checked,

                pinned:pinnedInput.checked

            };

        }

        return n;

    });

}
else{

    notes.push(note);

}

    localStorage.setItem("notes", JSON.stringify(notes));

    closePopup();

    displayNotes();
};

// ===============================
// Create Note Card
// ===============================

function createNoteCard(note){

    return `

    <div class="note" style="border-top:6px solid ${note.color}">

        <div class="noteHeader">

            <h3>${note.title}</h3>

            <div>

                ${note.favorite ? "⭐" : ""}

                ${note.pinned ? "📌" : ""}

            </div>

        </div>

        <span class="category">${note.category}</span>

        <p>${note.text}</p>

        <small>${note.date}</small>

        <div class="noteButtons">

    ${
        note.trash
        ?

        `
        <button
            class="restoreBtn"
            onclick="restoreNote(${note.id})">

            ♻ Restore

        </button>

        

        <button
            class="deleteForeverBtn"
            onclick="deleteForever(${note.id})">

            ❌ Delete

        </button>
        `

        :

        `

        <button
            class="favoriteBtn"
            onclick="toggleFavorite(${note.id})">

            ⭐

        </button>

        <button
            class="pinBtn"
            onclick="togglePin(${note.id})">

            📌

        </button>

        <button
            class="archiveBtn"
            onclick="archiveNote(${note.id})">

            📦

        </button>

        <button
            class="editBtn"
            onclick="editNote(${note.id})">

            ✏

        </button>

        <button
     class="pdfBtn"
     onclick="exportPDF(${note.id})">

     📄

</button>

<button
     class="aiBtn"
     onclick="openAI(${note.id})">

     🤖

</button>

<button
    class="deleteBtn"
    onclick="deleteNote(${note.id})">

    🗑

</button>

        `

    }

</div>

    </div>

    `;

}

// ===============================
// Render Notes
// ===============================

function renderNotes(list, emptyMessage){

    notesContainer.innerHTML = "";

    if(list.length === 0){

        notesContainer.innerHTML =
        `<h2 class="empty">${emptyMessage}</h2>`;

        updateDashboard();

        return;
    }

    list.forEach(note => {

        notesContainer.innerHTML += createNoteCard(note);

    });

    updateDashboard();

}

// ===============================
// Active Sidebar Button
// ===============================

function setActiveButton(buttonId){

    document
    .querySelectorAll(".sidebar button")
    .forEach(button=>{

        button.classList.remove("active");

    });

    document
    .getElementById(buttonId)
    .classList.add("active");

}
// ===============================
// Display Notes
// ===============================

function displayNotes(){

      currentView = "all";

    setActiveButton("allBtn");

    pageTitle.textContent = "All Notes";

    renderNotes(

        notes
    .filter(note => !note.archived && !note.trash)
    .sort((a,b) => b.pinned - a.pinned),

        "No Notes Yet 📒"

    );

}

// ===============================
// Favorites
// ===============================

function showFavorites(){

    currentView = "favorites";

    setActiveButton("favBtn");

pageTitle.textContent = "Favorites";

    renderNotes(

       notes
.filter(note =>
    note.favorite &&
    !note.archived &&
    !note.trash
)
.sort((a,b) => b.pinned - a.pinned),

        "No Favorite Notes ⭐"

    );

}

// ===============================
// Archive
// ===============================

function showArchive(){

    currentView = "archive";

    setActiveButton("archiveBtn");

pageTitle.textContent="Archive";


    renderNotes(

        notes.filter(note => note.archived && !note.trash),

        "Archive Empty 📦"

    );

}

// ===============================
// Trash
// ===============================

function showTrash(){

    currentView = "trash";

    setActiveButton("trashBtn");

pageTitle.textContent="Trash";

    renderNotes(

        notes.filter(note => note.trash),

        "Trash Empty 🗑"

    );

}
// ===============================
// Search Notes
// ===============================

function searchNotes() {

    const keyword = searchInput.value.toLowerCase();

    const filtered = notes.filter(note =>

    !note.trash &&

    (

        note.title.toLowerCase().includes(keyword) ||

        note.text.toLowerCase().includes(keyword)

    )

);

    renderFilteredNotes(filtered);

}

// ===============================
// Category Filter
// ===============================

function filterCategory() {

    const selected = categoryFilter.value;

    if (selected === "All") {

        displayNotes();

        return;
    }

   const filtered = notes.filter(note =>

    note.category === selected &&

    !note.trash

);

    renderFilteredNotes(filtered);

}

// ===============================
// Render Filtered Notes
// ===============================

function renderFilteredNotes(list){

    notesContainer.innerHTML = "";

    if(list.length === 0){

        notesContainer.innerHTML =
        "<h2 class='empty'>No Notes Found 🔍</h2>";

        return;

    }

    list.forEach(note => {

        notesContainer.innerHTML += createNoteCard(note);

    });

}
// ===============================
// Dashboard
// ===============================

function updateDashboard() {

    // Dashboard

    totalNotes.textContent =
    notes.filter(note => !note.archived && !note.trash).length;

    favoriteNotes.textContent =
    notes.filter(note => note.favorite && !note.trash).length;

    archivedNotes.textContent =
    notes.filter(note => note.archived).length;

    trashNotes.textContent =
    notes.filter(note => note.trash).length;


    // Sidebar Counters

    allCount.textContent =
    notes.filter(note => !note.archived && !note.trash).length;

    favCount.textContent =
    notes.filter(note => note.favorite && !note.trash).length;

    archiveCount.textContent =
    notes.filter(note => note.archived).length;

    trashCount.textContent =
    notes.filter(note => note.trash).length;

}
// ===============================
// Move Note to Trash
// ===============================

function deleteNote(id){

    if(!confirm("Move this note to Trash?")){

        return;

    }

    notes = notes.map(note => {

        if(note.id === id){

            note.trash = true;

        }

        return note;

    });

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    if(currentView === "all"){

        displayNotes();

    }else if(currentView === "favorites"){

        showFavorites();

    }else if(currentView === "archive"){

        showArchive();

    }else{

        showTrash();

    }

}

// ===============================
// Restore Note
// ===============================

function restoreNote(id){

    notes = notes.map(note => {

        if(note.id === id){

            note.trash = false;

        }

        return note;

    });

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    showTrash();

}

// ===============================
// Delete Forever
// ===============================

function deleteForever(id){

    if(!confirm("Delete this note permanently?")){

        return;

    }

    notes = notes.filter(note => note.id !== id);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    showTrash();

}

// ===============================
// Favorite
// ===============================

function toggleFavorite(id){

    notes = notes.map(note =>{

        if(note.id===id){

            note.favorite=!note.favorite;

        }

        return note;

    });

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    if(currentView === "all"){

    displayNotes();

}
else if(currentView === "favorites"){

    showFavorites();

}
else if(currentView === "archive"){

    showArchive();

}
else{

    showTrash();

}

}

// ===============================
// Pin
// ===============================

function togglePin(id){

    notes = notes.map(note=>{

        if(note.id===id){

            note.pinned=!note.pinned;

        }

        return note;

    });

    notes.sort((a,b)=>b.pinned-a.pinned);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    if(currentView === "all"){

    displayNotes();

}
else if(currentView === "favorites"){

    showFavorites();

}
else if(currentView === "archive"){

    showArchive();

}
else{

    showTrash();

}

}
// ===============================
// Archive Note
// ===============================

function archiveNote(id){

    notes = notes.map(note => {

        if(note.id === id){

            note.archived = !note.archived;

        }

        return note;

    });

    localStorage.setItem("notes", JSON.stringify(notes));

    if(currentView === "all"){

    displayNotes();

}
else if(currentView === "favorites"){

    showFavorites();

}
else if(currentView === "archive"){

    showArchive();

}
else{

    showTrash();

}

}

// ===============================
// Edit Note
// ===============================

function editNote(id){

    const note = notes.find(n => n.id === id);

    if(!note) return;

    titleInput.value = note.title;

    noteInput.value = note.text;

    categoryInput.value = note.category;

    colorInput.value = note.color;

    reminderInput.value = note.reminder;

    favoriteInput.checked = note.favorite;

    pinnedInput.checked = note.pinned;

    editId = id;

    document.getElementById("popupTitle").textContent =
"Edit Note";

    popup.classList.remove("hidden");

}

// ===============================
// Dark Mode
// ===============================

function loadTheme(){

    const theme =
    localStorage.getItem("theme");

    if(theme === "dark"){

        document.body.classList.add("dark");

        darkBtn.textContent = "☀️";

    }

}

darkBtn.onclick = function(){

    darkBtn.classList.add("rotate");

setTimeout(function(){

    darkBtn.classList.remove("rotate");

},300);

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        darkBtn.textContent = "☀️";

    }else{

        localStorage.setItem("theme","light");

        darkBtn.textContent = "🌙";

    }

};

// ===============================
// Export Single Note as PDF
// ===============================

function exportPDF(id){

    const note = notes.find(n => n.id === id);

    if(!note) return;

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text(note.title,20,20);

    doc.setFontSize(14);

    doc.text("Category : " + note.category,20,35);

    doc.text("Date : " + note.date,20,45);

    doc.text("Note :",20,60);

    doc.text(note.text,20,75);

    doc.save(note.title + ".pdf");

}

// ===============================
// Notification Permission
// ===============================

function requestNotificationPermission(){

    if("Notification" in window){

        Notification.requestPermission();

    }

}

// ===============================
// Reminder Checker
// ===============================

function checkReminders() {

    const now = new Date();

    notes.forEach(note => {

        if (
            note.reminder &&
            !note.reminded &&
            new Date(note.reminder) <= now
        ) {

            if (Notification.permission === "granted") {

                new Notification("🔔 Smart Notes Pro", {

                    body: "Reminder: " + note.title,

                    icon: "https://cdn-icons-png.flaticon.com/512/3075/3075908.png"

                });

            } else {

                alert("🔔 Reminder: " + note.title);

            }

            note.reminded = true;

        }

    });

    localStorage.setItem("notes", JSON.stringify(notes));

}


// ===============================
// Flatpickr
// ===============================

flatpickr("#reminder",{

    enableTime: true,

    dateFormat: "Y-m-d H:i",

    time_24hr: false,

    minuteIncrement: 5,

    allowInput: true,

    altInput: true,

    altFormat: "F j, Y h:i K"

});



// ===============================
// Ask Gemini AI
// ===============================

async function askGemini(prompt){

    showThinking();

    try{

        const response = await fetch(GEMINI_URL,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                contents:[
                    {
                        parts:[
                            {
                                text:prompt
                            }
                        ]
                    }
                ]

            })

        });

        const data = await response.json();

        const answer =
        data.candidates?.[0]?.content?.parts?.[0]?.text
        || "No response from AI.";

       return answer;

    }

  catch(error){

    let message = "Something went wrong.";

    if(error.message.includes("503")){

        message = `
        🤖 AI servers are currently busy.<br><br>
        Please wait a few seconds and try again.
        `;

    }
    else if(error.message.includes("429")){

        message = `
        🚀 Daily AI limit reached.<br><br>
        Please try again tomorrow.
        `;

    }
    else{

        message = error.message;

    }

    document.getElementById("aiResult").innerHTML = `
    <div class="aiError">
        <h3>⚠ AI Unavailable</h3>
        <p>${message}</p>

        <button class="retryBtn" onclick="summarizeNote()">
            🔄 Try Again
        </button>
    </div>
    `;

}

}
// ===============================
// AI Assistant
// ===============================

let currentAINote = null;
let currentQuestionAnswer = "";




// Flashcards
 let flashcards = [];
 let currentCard = 0;
 let showingAnswer = false;
//Read Aloud
 let speech = window.speechSynthesis;
let speechUtterance = null;
function openAI(id){

    currentAINote = notes.find(n=>n.id===id);

    if(!currentAINote) return;

    document.getElementById("aiPopup").classList.remove("hidden");

    document.getElementById("aiTitle").innerHTML =
    "<b>"+currentAINote.title+"</b>";

    document.getElementById("aiResult").innerHTML = `

<div id="chatHistory" class="chatHistory">

    <div class="aiWelcome">

        <h2>👋 Welcome!</h2>

        <p>Select any AI feature to start learning.</p>

    </div>

</div>

`;

}

function closeAI(){

    // Stop voice if reading
    speech.cancel();

    document.getElementById("voiceControls").classList.add("hidden");
    document.getElementById("readBtn").classList.remove("hidden");
    document.getElementById("aiPopup").classList.add("hidden");

}

// ===============================
// AI - Summarize
// ===============================

async function summarizeNote(){

    if(!currentAINote) return;

    showThinking();

    try{

        const prompt = `
Summarize the following notes.

Rules:
- Use simple English.
- Give a short title.
- Use bullet points.
- Highlight important words in **bold**.
- Keep it between 80–120 words.

Notes:
${currentAINote.text}
`;

        const summary = await askGemini(prompt);

 addMessage("user","Summarize this note");

addMessage("ai",summary);

// typeWriter(summary, "typingText", 15);

        studyProgress.summaries++;

        saveProgress();

        checkAchievements();

    }

    catch(error){

        document.getElementById("aiResult").innerHTML = `
            <h3>❌ Error</h3>
            <p>${error.message}</p>
        `;

    }

}


// ===============================
// Generate MCQ Quiz
// ===============================

function generateQuiz(){

    if(!currentAINote) return;

    showThinking();

setTimeout(()=>{

    studyProgress.quizzes++;
saveProgress();
checkAchievements();

    let sentences = currentAINote.text
        .split(/[.!?]/)
        .filter(s=>s.trim().length>15);

    let fakeWords = [
        "Computer",
        "Browser",
        "Internet",
        "Program",
        "Database",
        "Compiler",
        "Server",
        "Network",
        "Software",
        "Hardware"
    ];

    let html = "<h3>📝 MCQ Quiz</h3>";

    sentences.slice(0,5).forEach((sentence,index)=>{

        let words = sentence.trim().split(" ");

        let answer = words[Math.floor(words.length/2)];

        let question = sentence.replace(answer,"_____");

        let options = [answer];

        while(options.length < 4){

            let random =
            fakeWords[Math.floor(Math.random()*fakeWords.length)];

            if(!options.includes(random)){

                options.push(random);

            }

        }

        options.sort(()=>Math.random()-0.5);

        html += `

        <div class="quizCard">

        <h4>Question ${index+1}</h4>

        <p>${question}</p>

        `;

 options.forEach(option => {

    html += `
    <label class="option">
    <input type="radio" name="quiz${index}" value="${option}">
    <span>${option}</span>
    </label>
    `;

});

        html += `

        <button
        class="checkBtn"
        onclick="checkMCQ(${index},'${answer}')">

        Check Answer

        </button>

        <p id="result${index}"></p>

        </div>

        `;

    });

    document.getElementById("aiResult").innerHTML = html;

    },800);
}

// ===============================
// Check MCQ
// ===============================
function checkMCQ(index,answer){

    let selected =
    document.querySelector(
    `input[name="quiz${index}"]:checked`);

    let result =
    document.getElementById("result"+index);

    if(!selected){

        result.innerHTML="⚠ Please select an answer.";

        result.style.color="orange";

        return;

    }

    if(selected.value===answer){

        result.innerHTML="✅ Correct";

        result.style.color="green";

    }else{

        result.innerHTML=
        "❌ Wrong<br>Correct Answer: <b>"+answer+"</b>";

        result.style.color="red";

    }


}

// ===============================
// Generate Important Questions
// ===============================

// ===============================
// Generate Important Questions
// ===============================

function generateQuestions(){

    if(!currentAINote) return;

    showThinking();

    setTimeout(()=>{

    let sentences = currentAINote.text
        .split(/[.!?]/)
        .filter(s => s.trim().length > 20);

    let html = "<h3>📚 Important Questions</h3>";

    sentences.slice(0,5).forEach((sentence,index)=>{

        let words = sentence.trim().split(" ");

        let keyword = words[0];

        let question =
        "Explain: " + keyword + "...";

        html += `

        <div class="questionCard">

            <h4>Question ${index+1}</h4>

            <p>${question}</p>

            <button
                class="showAnswerBtn"
                onclick="toggleAnswer(${index})">

                👁 Show Answer

            </button>

            <div
                id="answer${index}"
                class="answerBox">

                ${sentence}

            </div>

        </div>

        `;

    });

    document.getElementById("aiResult").innerHTML = html;

     },800);
}

// ===============================
// Show / Hide Answer
// ===============================

function toggleAnswer(index){

    let box =
    document.getElementById("answer"+index);

    if(box.classList.contains("show")){

        box.classList.remove("show");

    }else{

        box.classList.add("show");

    }

}


// ===============================
// Generate Flashcards
// ===============================

function generateFlashcards(){

    if(!currentAINote) return;

    showThinking();

setTimeout(()=>{

    flashcards = [];

    let sentences = currentAINote.text
        .split(/[.!?]/)
        .filter(s => s.trim().length > 15);

    sentences.slice(0,5).forEach(sentence=>{

        let words = sentence.trim().split(" ");

        let keyword = words[0];

        flashcards.push({

            question:"What is " + keyword + "?",

            answer:sentence.trim()

        });

    });

    currentCard = 0;

    showingAnswer = false;

    showFlashcard();

    studyProgress.flashcards++;

      saveProgress();
     checkAchievements();

   },800);
}

// ===============================
// Show Flashcard
// ===============================

function showFlashcard(){

    if(flashcards.length === 0) return;

    const card = flashcards[currentCard];

    document.getElementById("aiResult").innerHTML = `

    <div class="flashcardBox">

        <div class="flashcard">

            <h3>
            ${showingAnswer ? "✅ Answer" : "❓ Question"}
            </h3>

            <p>
            ${showingAnswer ? card.answer : card.question}
            </p>

        </div>

        <div class="flashButtons">

            <button onclick="flipCard()">
                🔄 Flip
            </button>

            <button onclick="prevCard()">
                ⬅ Previous
            </button>

            <span>
                ${currentCard+1} / ${flashcards.length}
            </span>

            <button onclick="nextCard()">
                Next ➡
            </button>

        </div>

    </div>

    `;

}

// ===============================
// Flip Card
// ===============================

function flipCard(){

    showingAnswer = !showingAnswer;

    showFlashcard();

}

// ===============================
// Next Card
// ===============================

function nextCard(){

    if(currentCard < flashcards.length-1){

        currentCard++;

        showingAnswer = false;

        showFlashcard();

    }

}

// ===============================
// Previous Card
// ===============================

function prevCard(){

    if(currentCard > 0){

        currentCard--;

        showingAnswer = false;

        showFlashcard();

    }

}

// ===============================
// Explain Easy
// ===============================

function explainEasy(){

    if(!currentAINote) return;

    showThinking();

setTimeout(()=>{

    let text = currentAINote.text;

    let easy = text

        .replace(/utilize/gi,"use")
        .replace(/approximately/gi,"about")
        .replace(/demonstrate/gi,"show")
        .replace(/implement/gi,"use")
        .replace(/therefore/gi,"so")
        .replace(/however/gi,"but")
        .replace(/in order to/gi,"to")
        .replace(/application/gi,"app")
        .replace(/webpages/gi,"web pages")
        .replace(/markup language/gi,"language used to create web pages");

    document.getElementById("aiResult").innerHTML = `

        <div class="easyCard">

            <h3>💡 Easy Explanation</h3>

            <p>${easy}</p>

        </div>

    `;

    },800);
}

// ===============================
// Find Keywords
// ===============================

function findKeywords(){

    if(!currentAINote) return;

    showThinking();

setTimeout(()=>{

    let words = currentAINote.text

        .replace(/[.,!?]/g,"")
        .toLowerCase()
        .split(/\s+/);

    let ignore = [

        "the","is","are","a","an","of","to","in","on","for",
        "and","or","with","this","that","it","be","as","by",
        "at","from","was","were","has","have","had","will",
        "can","into","their","its","they","them","you","your"

    ];

    let frequency = {};

    words.forEach(word=>{

        if(word.length>3 && !ignore.includes(word)){

            frequency[word] = (frequency[word] || 0) + 1;

        }

    });

    let keywords = Object.keys(frequency)

        .sort((a,b)=>frequency[b]-frequency[a])

        .slice(0,10);

    let html = `

        <div class="keywordCard">

            <h3>🔑 Important Keywords</h3>

            <div class="keywordContainer">

    `;

    keywords.forEach(word=>{

        html += `<span class="keywordTag">${word}</span>`;

    });

    html += `

            </div>

        </div>

    `;

    document.getElementById("aiResult").innerHTML = html;

    },800);

}

// ===============================
// Study Mode
// ===============================

// ===============================
// Study Mode
// ===============================

function studyMode(){

    if(!currentAINote) return;

    showThinking();

setTimeout(()=>{

    let text = currentAINote.text;

    // Summary
    let sentences = text
        .split(/[.!?]/)
        .filter(s => s.trim().length > 10);

    let summary = sentences.slice(0,3).join(". ");

    // Keywords
let words = text
    .replace(/[.,!?]/g,"")
    .toLowerCase()
    .split(/\s+/);

let ignore = [
    "the","is","are","a","an","of","to","in","on","for",
    "and","or","with","this","that","it","be","as","by",
    "at","from","was","were","has","have","had","will",
    "can","into","their","its","they","them","you","your"
];

let frequency = {};

words.forEach(word=>{

    if(word.length > 3 && !ignore.includes(word)){

        frequency[word] = (frequency[word] || 0) + 1;

    }

});

let keywords = Object.keys(frequency)
    .sort((a,b)=>frequency[b]-frequency[a])
    .slice(0,8);

    // Important Questions
let questions = [];

sentences.slice(0,5).forEach(sentence=>{

    let words = sentence.trim().split(" ");

    let keyword = words[0];

    questions.push(
        "Explain: " + keyword + "..."
    );

});

// Flashcards
let cards = [];

sentences.slice(0,5).forEach(sentence=>{

    let words = sentence.trim().split(" ");

    let keyword = words[0];

    cards.push({

        question: "What is " + keyword + "?",

        answer: sentence.trim()

    });

});

    let html = `

    <div class="studyMode">

        <h2>⭐ Study Mode</h2>

        <p class="studySubtitle">
            Everything you need to revise this note.
        </p>

        <div class="studySection">

            <h3>📝 Summary</h3>

            <p>${summary}</p>

        </div>

        <div class="studySection">

    <h3>🔑 Keywords</h3>

    <div class="keywordContainer">

        ${
            keywords.map(word => `
                <span class="keywordTag">${word}</span>
            `).join("")
        }

    </div>

</div>

   <div class="studySection">

    <h3>📚 Important Questions</h3>

    ${questions.map((question,index)=>`

        <div class="studyQuestion">

            <span class="questionNumber">

                Q${index+1}

            </span>

            <p>${question}</p>

        </div>

    `).join("")}

</div>


        
<div class="studySection">

    <h3>🧠 Flashcards</h3>

    <div class="flashcardGrid">

        ${cards.map((card,index)=>`

        <div
            class="studyFlashcard"
            onclick="flipStudyCard(${index})">

            <div
                class="flashcardContent"
                id="studyCard${index}">

                <strong>Q:</strong><br>

                ${card.question}

            </div>

        </div>

        `).join("")}

    </div>

</div>

    </div>

    `;
     
    window.studyCards = cards;
     document.getElementById("aiResult").innerHTML = html;

    studyProgress.studyMode++;

saveProgress();
checkAchievements();
},800);

}

// ===============================
// Flip Study Flashcard
// ===============================

function flipStudyCard(index){

    let card =
    document.getElementById("studyCard"+index);

    if(card.dataset.side !== "answer"){

        card.innerHTML = `

        <strong>A:</strong><br>

        ${window.studyCards[index].answer}

        `;

        card.dataset.side = "answer";

    }
    else{

        card.innerHTML = `

        <strong>Q:</strong><br>

        ${window.studyCards[index].question}

        `;

        card.dataset.side = "question";

    }

}

//==================================
//Read Aloud
//==================================
function readAloud(){

    if(!currentAINote) return;

    speech.cancel();

    speechUtterance = new SpeechSynthesisUtterance(currentAINote.text);

    speechUtterance.lang = "en-US";
    speechUtterance.rate = 1;
    speechUtterance.pitch = 1;

    speech.speak(speechUtterance);

    document.getElementById("readBtn").classList.add("hidden");

document.getElementById("voiceControls").classList.remove("hidden");

studyProgress.readAloud++;

saveProgress();
checkAchievements();

}
 //Pause
function pauseReading(){

    speech.pause();

    document.querySelector(".voiceBtn").innerHTML =
    "▶ Resume";

    document.querySelector(".voiceBtn").onclick =
    resumeReading;

}
//Resume
function resumeReading(){

    speech.resume();

    document.querySelector(".voiceBtn").innerHTML =
    "⏸ Pause";

    document.querySelector(".voiceBtn").onclick =
    pauseReading;

}
//Stop
function stopReading(){

    speech.cancel();

        document.getElementById("voiceControls").classList.add("hidden");

    document.getElementById("readBtn").classList.remove("hidden");

}

// ===============================
// Copy Current Note
// ===============================

function copyCurrentNote(){

    if(!currentAINote) return;

    const text =
`Title: ${currentAINote.title}

${currentAINote.text}`;

    navigator.clipboard.writeText(text)
    .then(()=>{

        showToast("📋 Note copied successfully!");

    });

}

// ===============================
// Toast Message
// ===============================

function showToast(message){

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

// ===============================
// Share Current Note
// ===============================

async function shareCurrentNote(){

    if(!currentAINote) return;

    const shareData = {
        title: currentAINote.title,
        text: currentAINote.text
    };

    if(navigator.share){

        try{
            await navigator.share(shareData);
        }catch(e){}

    }else{

        navigator.clipboard.writeText(
            currentAINote.title + "\n\n" + currentAINote.text
        );

        showToast("📋 Note copied! Share it anywhere.");

    }

}

function openShareMenu(){

    document.getElementById("sharePopup").classList.remove("hidden");

}

function closeShareMenu(){

    document.getElementById("sharePopup").classList.add("hidden");

}

function copyShareNote(){

    navigator.clipboard.writeText(

        currentAINote.title + "\n\n" + currentAINote.text

    );

    showToast("📋 Note copied!");

}

function shareWhatsApp(){

    let text = encodeURIComponent(

        currentAINote.title + "\n\n" + currentAINote.text

    );

    window.open(

        "https://wa.me/?text=" + text,

        "_blank"

    );

}

function shareEmail(){

    let subject = encodeURIComponent(currentAINote.title);

    let body = encodeURIComponent(currentAINote.text);

    window.location.href =

    `mailto:?subject=${subject}&body=${body}`;

}

function saveProgress(){

    localStorage.setItem(

        "studyProgress",

        JSON.stringify(studyProgress)

    );

}

// ===============================
// My Progress
// ===============================

function showProgress(){

    let total =
        studyProgress.studyMode +
        studyProgress.summaries +
        studyProgress.flashcards +
        studyProgress.quizzes +
        studyProgress.readAloud;

    let percent = Math.min(total * 5,100);

    let level="🌱 Beginner";

    if(percent>=30)
        level="📘 Learner";

    if(percent>=60)
        level="🚀 Intermediate";

    if(percent>=90)
        level="🏆 Expert";

    document.getElementById("aiResult").innerHTML=`

    <div class="progressDashboard">

        <h2>📈 My Progress</h2>

        <div class="progressCard">
            ⭐ Study Mode
            <span>${studyProgress.studyMode}</span>
        </div>

        <div class="progressCard">
            📝 Summaries
            <span>${studyProgress.summaries}</span>
        </div>

        <div class="progressCard">
            🧠 Flashcards
            <span>${studyProgress.flashcards}</span>
        </div>

        <div class="progressCard">
            ❓ Quizzes
            <span>${studyProgress.quizzes}</span>
        </div>

        <div class="progressCard">
            🎧 Read Aloud
            <span>${studyProgress.readAloud}</span>
        </div>

        <h3>Overall Progress</h3>

        <div class="progressBar">

            <div
            class="progressFill"
            style="width:${percent}%">
            </div>

        </div>

        <p>${percent}% Completed</p>

        <h3>${level}</h3>

    </div>

    `;
}

// ===============================
// Achievements
// ===============================

function showAchievements(){

    const achievements = [

        {
            icon:"📝",
            title:"First Summary",
            current:studyProgress.summaries,
            target:1
        },

        {
            icon:"🧠",
            title:"Flashcard Master",
            current:studyProgress.flashcards,
            target:10
        },

        {
            icon:"🎯",
            title:"Quiz Champion",
            current:studyProgress.quizzes,
            target:10
        },

        {
            icon:"📖",
            title:"Study Lover",
            current:studyProgress.studyMode,
            target:20
        },

        {
            icon:"🎧",
            title:"Good Listener",
            current:studyProgress.readAloud,
            target:15
        }

    ];

    let html = `

    <div class="achievementBox">

        <h2>🏆 Achievements</h2>

    `;

    achievements.forEach(a=>{

        let unlocked = a.current >= a.target;

        html += `

        <div class="achievementCard ${unlocked ? "unlocked" : ""}">

            <div>

                <h3>${a.icon} ${a.title}</h3>

                <small>${a.current} / ${a.target}</small>

            </div>

            <div>

                ${unlocked ? "✅ Unlocked" : "🔒 Locked"}

            </div>

        </div>

        `;

    });

    html += "</div>";

    document.getElementById("aiResult").innerHTML = html;

}

function checkAchievements(){

    const achievements = [

        {
            id:"summary",
            title:"📝 First Summary",
            condition:studyProgress.summaries >= 1
        },

        {
            id:"flashcards",
            title:"🧠 Flashcard Master",
            condition:studyProgress.flashcards >= 10
        },

        {
            id:"quiz",
            title:"🎯 Quiz Champion",
            condition:studyProgress.quizzes >= 10
        },

        {
            id:"study",
            title:"📖 Study Lover",
            condition:studyProgress.studyMode >= 20
        },

        {
            id:"listener",
            title:"🎧 Good Listener",
            condition:studyProgress.readAloud >= 15
        }

    ];

    achievements.forEach(a=>{

        if(a.condition && !unlockedAchievements.includes(a.id)){

            unlockedAchievements.push(a.id);

            localStorage.setItem(
                "unlockedAchievements",
                JSON.stringify(unlockedAchievements)
            );

            showToast("🏆 Achievement Unlocked: " + a.title);

        }

    });

}

// ===============================
// AI Thinking Animation
// ===============================

function showThinking(){

    document.getElementById("aiResult").innerHTML = `

    <div class="thinkingBox">

        <div class="aiFace">🤖</div>

        <h3>Thinking...</h3>

        <p>Analyzing your notes</p>

        <div class="loader">
            <span></span>
            <span></span>
            <span></span>
        </div>

    </div>

    `;

}



// ===============================
// Add Chat Message
// ===============================

function addMessage(sender, text){

    const history = document.getElementById("chatHistory");

    const bubble = document.createElement("div");

    bubble.className = sender === "user"
        ? "userMessage"
        : "aiMessage";

    bubble.innerHTML = `

        <div class="messageHeader">

            ${sender === "user"
                ? "🧑 <b>You</b>"
                : "🤖 <b>Smart AI</b>"}

        </div>

        <div class="messageText">

            ${text}

        </div>

    `;

    const welcome = history.querySelector(".aiWelcome");

if (welcome) {
    welcome.remove();
}

history.appendChild(bubble);

    history.scrollTop = history.scrollHeight;

}
// ===============================
// Copy AI Response
// ===============================

function copyAIResponse(){

    const text =
    document.getElementById("typingText").innerText;

    navigator.clipboard.writeText(text);

    alert("✅ Copied!");

}

// ===============================
// Regenerate AI
// ===============================

function regenerateAI(){

    summarizeNote();

}
// ===============================
// Initial Load
// ===============================

loadTheme();

displayNotes();

requestNotificationPermission();

// Check reminders immediately
checkReminders();

// Check reminders every 1 minute
setInterval(checkReminders, 60000);

//EVENT LISTENER
searchInput.addEventListener("input", searchNotes);
categoryFilter.addEventListener("change", filterCategory);
document.getElementById("allBtn").onclick = () => {

    currentView = "all";

    displayNotes();

};

document.getElementById("favBtn").onclick = showFavorites;

document.getElementById("archiveBtn").onclick = showArchive;

document.getElementById("trashBtn").onclick = showTrash;
