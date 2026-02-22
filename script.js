// ================= DATA =================
let books = [];
let history = [];
let editIndex = null;

// ================= SELECTORS =================
const dashboardSection = document.getElementById("dashboardSection");
const booksSection = document.getElementById("booksSection");
const categoriesSection = document.getElementById("categoriesSection");
const historySection = document.getElementById("historySection");

const navDashboard = document.getElementById("navDashboard");
const navBooks = document.getElementById("navBooks");
const navCategories = document.getElementById("navCategories");
const navHistory = document.getElementById("navHistory");

const dashboardBooks = document.getElementById("dashboardBooks");
const booksGrid = document.getElementById("booksGrid");
const categoriesContent = document.getElementById("categoriesContent");
const historyList = document.getElementById("historyList");

const totalBooks = document.getElementById("totalBooks");
const borrowedBooks = document.getElementById("borrowedBooks");
const historyCount = document.getElementById("historyCount");

const addBookBtn = document.getElementById("addBookBtn");
const bookModal = document.getElementById("bookModal");
const closeModal = document.getElementById("closeModal");
const saveBook = document.getElementById("saveBook");

const searchInput = document.getElementById("searchInput");

// ================= NAVIGATION =================
function showSection(section) {
  dashboardSection.classList.add("hidden");
  booksSection.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  historySection.classList.add("hidden");
  section.classList.remove("hidden");
}

navDashboard.onclick = () => showSection(dashboardSection);
navBooks.onclick = () => showSection(booksSection);
navCategories.onclick = () => showSection(categoriesSection);
navHistory.onclick = () => showSection(historySection);

// ================= MODAL =================
addBookBtn.onclick = () => {
  editIndex = null;
  bookModal.classList.remove("hidden");
  bookModal.classList.add("flex");
};

closeModal.onclick = () => {
  bookModal.classList.add("hidden");
  bookModal.classList.remove("flex");
};

// ================= RENDER DASHBOARD =================
function renderDashboard() {
  dashboardBooks.innerHTML = "";

  books.slice(-5).forEach(book => {
    dashboardBooks.innerHTML += `
      <div class="bg-white p-4 rounded-xl shadow">
        <img src="${book.image}" class="h-40 w-full object-cover rounded mb-3">
        <h3 class="font-bold">${book.title}</h3>
        <p class="text-sm text-gray-500">${book.author}</p>
      </div>
    `;
  });

  totalBooks.innerText = books.length;
  borrowedBooks.innerText = books.filter(b => b.borrowed).length;
  historyCount.innerText = history.length;
}

// ================= RENDER BOOKS (WITH SEARCH FILTER) =================
function renderBooks() {
  const searchValue = searchInput
    ? searchInput.value.toLowerCase()
    : "";

  booksGrid.innerHTML = "";

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchValue)
  );

  if (filteredBooks.length === 0) {
    booksGrid.innerHTML =
      `<p class="text-gray-500 col-span-4">No books found</p>`;
    return;
  }

  filteredBooks.forEach(book => {

    const realIndex = books.indexOf(book);

    booksGrid.innerHTML += `
      <div class="bg-white p-4 rounded-xl shadow">
        <img src="${book.image}" class="h-48 w-full object-cover rounded mb-3">
        <h3 class="font-bold">${book.title}</h3>
        <p class="text-sm text-gray-500">${book.author}</p>
        <p class="text-sm text-blue-500 mb-3">${book.genre}</p>

        <div class="flex gap-2 flex-wrap">
          <button onclick="borrowBook(${realIndex})"
            class="px-3 py-1 bg-green-500 text-white rounded text-sm">
            ${book.borrowed ? "Returned" : "Borrow"}
          </button>

          <button onclick="editBook(${realIndex})"
            class="px-3 py-1 bg-yellow-500 text-white rounded text-sm">
            Edit
          </button>

          <button onclick="deleteBook(${realIndex})"
            class="px-3 py-1 bg-red-500 text-white rounded text-sm">
            Delete
          </button>
        </div>
      </div>
    `;
  });
}

// ================= SEARCH LISTENER =================
if (searchInput) {
  searchInput.addEventListener("input", renderBooks);
}

// ================= BORROW =================
function borrowBook(index) {
  books[index].borrowed = !books[index].borrowed;

  history.push(
    `${books[index].borrowed ? "Borrowed" : "Returned"}: ${books[index].title}`
  );

  renderBooks();
  renderDashboard();
  renderHistory();
}

// ================= EDIT =================
function editBook(index) {
  editIndex = index;

  document.getElementById("bookTitle").value = books[index].title;
  document.getElementById("bookAuthor").value = books[index].author;
  document.getElementById("bookGenre").value = books[index].genre;
  document.getElementById("bookImage").value = books[index].image;

  bookModal.classList.remove("hidden");
  bookModal.classList.add("flex");
}

// ================= DELETE =================
function deleteBook(index) {
  books.splice(index, 1);

  renderBooks();
  renderDashboard();
  renderCategories();
}

// ================= SAVE BOOK =================
saveBook.onclick = () => {
  const title = document.getElementById("bookTitle").value.trim();
  const author = document.getElementById("bookAuthor").value.trim();
  const genre = document.getElementById("bookGenre").value.trim();
  const image = document.getElementById("bookImage").value.trim();

  if (!title || !author || !genre || !image) {
    alert("Please fill all fields");
    return;
  }

  if (editIndex === null) {
    books.push({
      title,
      author,
      genre,
      image,
      borrowed: false
    });
  } else {
    books[editIndex] = {
      ...books[editIndex],
      title,
      author,
      genre,
      image
    };
  }

  renderBooks();
  renderDashboard();
  renderCategories();

  bookModal.classList.add("hidden");
  bookModal.classList.remove("flex");

  document.getElementById("bookTitle").value = "";
  document.getElementById("bookAuthor").value = "";
  document.getElementById("bookGenre").value = "";
  document.getElementById("bookImage").value = "";

  editIndex = null;
};

// ================= CATEGORIES =================
function renderCategories() {
  categoriesContent.innerHTML = "";

  const genres = [...new Set(books.map(book => book.genre))];

  genres.forEach(genre => {
    categoriesContent.innerHTML += `
      <div class="p-3 bg-gray-100 rounded-lg">${genre}</div>
    `;
  });
}

// ================= HISTORY =================
function renderHistory() {
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML =
      `<li class="text-gray-500">No history available</li>`;
    return;
  }

  history.forEach(item => {
    historyList.innerHTML += `
      <li class="p-2 bg-gray-100 rounded">${item}</li>
    `;
  });
}