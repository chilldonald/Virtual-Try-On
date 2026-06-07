const fileInput = document.getElementById('photoInput');
const uploadButton = document.getElementById('uploadButton');
const processButton = document.getElementById('processButton');
const previewArea = document.getElementById('previewArea');
const statusText = document.getElementById('statusText');
const toggle1 = document.getElementById('toggle1');
const toggle2 = document.getElementById('toggle2');

let selectedFile = null;

uploadButton.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) return;

  selectedFile = file;
  const reader = new FileReader();
  reader.onload = () => {
    previewArea.style.backgroundImage = `url('${reader.result}')`;
    previewArea.textContent = '';
    statusText.textContent = 'Фото готово к обработке.';
  };
  reader.readAsDataURL(file);
});

processButton.addEventListener('click', () => {
  if (!selectedFile) {
    statusText.textContent = 'Сначала загрузите фото.';
    return;
  }

  statusText.textContent = 'Обрабатываем фото...';
  processButton.disabled = true;
  processButton.textContent = 'Обработка...';

  setTimeout(() => {
    statusText.textContent = `Готово: ${toggle1.checked ? 'пропорции сохранены' : 'пропорции изменены'}, ${toggle2.checked ? 'размер скорректирован' : 'размер не выбран'}.`;
    processButton.disabled = false;
    processButton.textContent = 'Обработать фото';
  }, 1600);
});

toggle1.addEventListener('change', () => {
  statusText.textContent = toggle1.checked ? 'Включена опция сохранения пропорций.' : 'Опция сохранения пропорций выключена.';
});

toggle2.addEventListener('change', () => {
  statusText.textContent = toggle2.checked ? 'Подбор размера включён.' : 'Подбор размера выключен.';
});