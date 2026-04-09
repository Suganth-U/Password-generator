const filmInput = document.querySelector('#film-files');
const pickButton = document.querySelector('#pick-btn');
const clearButton = document.querySelector('#clear-btn');
const selectedFilmElement = document.querySelector('#selected-film');
const filmCountElement = document.querySelector('#film-count');
const filmPreview = document.querySelector('#film-preview');

let selectedFiles = [];
let previewUrl = '';

function updateFilmCount() {
  const count = selectedFiles.length;
  filmCountElement.textContent = `${count} film${count === 1 ? '' : 's'} loaded.`;
}

function clearPreview() {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = '';
  }
  filmPreview.removeAttribute('src');
  filmPreview.load();
}

function updateSelectedFilm(file) {
  selectedFilmElement.textContent = file.name;
  clearPreview();
  previewUrl = URL.createObjectURL(file);
  filmPreview.src = previewUrl;
}

filmInput.addEventListener('change', (event) => {
  selectedFiles = Array.from(event.target.files || []);
  updateFilmCount();

  if (selectedFiles.length === 0) {
    selectedFilmElement.textContent = 'No film selected yet.';
    clearPreview();
  }
});

pickButton.addEventListener('click', () => {
  if (selectedFiles.length === 0) {
    selectedFilmElement.textContent = 'Please choose one or more film files first.';
    return;
  }

  const randomIndex = Math.floor(Math.random() * selectedFiles.length);
  const randomFilm = selectedFiles[randomIndex];
  updateSelectedFilm(randomFilm);
});

clearButton.addEventListener('click', () => {
  selectedFiles = [];
  filmInput.value = '';
  selectedFilmElement.textContent = 'No film selected yet.';
  updateFilmCount();
  clearPreview();
});

updateFilmCount();
