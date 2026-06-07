const overlayId = 'ai-fit-overlay';
const fileInputId = 'ai-fit-photo-input';
const toggle1Id = 'ai-fit-toggle-1';
const toggle2Id = 'ai-fit-toggle-2';

function createFloatingButton() {
  if (document.getElementById('ai-fit-button')) return;

  const button = document.createElement('button');
  button.id = 'ai-fit-button';
  button.className = 'ai-fit-button';
  button.textContent = 'AI примерка';
  button.addEventListener('click', () => openOverlay());
  document.body.appendChild(button);

  addButtonsToProductImages();
}

function addButtonsToProductImages() {
  const selectors = [
    '.product-gallery__image img',
    '.product-image img',
    '.gallery-image img',
    'img[data-testid="product-image"]',
    '.zoom img',
    '.main-image img',
    '.gallery-item img',
    '.product-photo img',
    '.item-image img'
  ];

  const addedImages = new Set();

  function addButtons() {
    for (const selector of selectors) {
      const images = document.querySelectorAll(selector);
      images.forEach(img => {
        if (img.src && !addedImages.has(img.src) && img.width > 100 && img.height > 100) {
          addedImages.add(img.src);
          addOverlayButton(img);
        }
      });
    }

    if (addedImages.size === 0) {
      const gallerySelectors = ['.product-gallery', '.gallery', '.image-gallery', '.photo-gallery'];
      gallerySelectors.forEach(gallerySel => {
        const gallery = document.querySelector(gallerySel);
        if (gallery) {
          const images = gallery.querySelectorAll('img');
          images.forEach(img => {
            if (img.width > 200 && img.height > 200 && img.src && !addedImages.has(img.src)) {
              addedImages.add(img.src);
              addOverlayButton(img);
            }
          });
        }
      });
    }

    if (addedImages.size === 0) {
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        if (img.width > 300 && img.height > 300 && img.src && !addedImages.has(img.src)) {
          addedImages.add(img.src);
          addOverlayButton(img);
        }
      });
    }
  }

  addButtons();

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const images = node.querySelectorAll ? node.querySelectorAll('img') : [];
            images.forEach(img => {
              if (img.src && !addedImages.has(img.src) && img.width > 100 && img.height > 100) {
                addedImages.add(img.src);
                addOverlayButton(img);
              }
            });
          }
        });
      }
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

function addOverlayButton(img) {
  const container = img.parentElement;
  if (!container || container.querySelector('.ai-fit-image-overlay')) return;

  const overlay = document.createElement('div');
  overlay.className = 'ai-fit-image-overlay';
  overlay.innerHTML = '<button class="ai-fit-image-button" title="Примерить с AI">👕</button>';
  overlay.querySelector('.ai-fit-image-button').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openOverlay(img.src);
  });

  container.style.position = container.style.position || 'relative';
  container.appendChild(overlay);
  console.log('Кнопка добавлена на изображение:', img.src);
}

function openOverlay(productSrc = null) {
  let overlay = document.getElementById(overlayId);
  if (overlay) {
    overlay.style.display = 'flex';
    if (productSrc) {
      const productPreview = overlay.querySelector('#ai-fit-product-preview');
      productPreview.style.backgroundImage = `url('${productSrc}')`;
      productPreview.textContent = '';
      overlay.querySelector('#ai-fit-status').textContent = 'Фото товара загружено. Загрузите своё фото.';
    }
    return;
  }

  overlay = document.createElement('div');
  overlay.id = overlayId;
  overlay.className = 'ai-fit-overlay';

  overlay.innerHTML = `
    <div class="ai-fit-card">
      <div class="ai-fit-header">
        <h2>AI Примерка одежды</h2>
        <button class="ai-fit-close" aria-label="Закрыть">×</button>
      </div>
      <p class="ai-fit-description">Расширение автоматически загрузит фото товара с страницы. Загрузите своё фото и нажмите обработать.</p>
      <div class="ai-fit-upload">
        <button type="button" id="ai-fit-upload-button">Загрузить своё фото</button>
        <span class="upload-hint">Выберите фото себя в полный рост или портрет.</span>
        <input type="file" id="${fileInputId}" accept="image/*" hidden>
      </div>
      <div class="ai-fit-switches">
        <label class="ai-fit-switch">
          <span>Сохранить пропорции</span>
          <input type="checkbox" id="${toggle1Id}">
          <span class="ai-fit-toggle"></span>
        </label>
        <label class="ai-fit-switch">
          <span>Подбор размера</span>
          <input type="checkbox" id="${toggle2Id}">
          <span class="ai-fit-toggle"></span>
        </label>
      </div>
      <div class="ai-fit-result">
        <div class="ai-fit-preview-grid">
          <div class="ai-fit-preview-item">
            <div class="ai-fit-preview-title">Фото товара</div>
            <div class="ai-fit-preview" id="ai-fit-product-preview">Фото товара загрузится автоматически</div>
          </div>
          <div class="ai-fit-preview-item">
            <div class="ai-fit-preview-title">Ваше фото</div>
            <div class="ai-fit-preview" id="ai-fit-user-preview">Загрузите своё фото</div>
          </div>
        </div>
        <div class="ai-fit-preview-result">
          <div class="ai-fit-preview-title">Результат</div>
          <div class="ai-fit-preview" id="ai-fit-result-preview">Здесь будет результат обработки</div>
        </div>
        <div class="ai-fit-status" id="ai-fit-status">Готово к обработке.</div>
      </div>
      <div class="ai-fit-action">
        <button type="button" class="process-button" id="ai-fit-process">Обработать с ИИ</button>
        <button type="button" class="secondary-button" id="ai-fit-hide">Скрыть</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('.ai-fit-close').addEventListener('click', closeOverlay);
  overlay.querySelector('#ai-fit-hide').addEventListener('click', closeOverlay);
  overlay.querySelector('#ai-fit-upload-button').addEventListener('click', () => {
    document.getElementById(fileInputId).click();
  });

  const productPreview = overlay.querySelector('#ai-fit-product-preview');
  const userPreview = overlay.querySelector('#ai-fit-user-preview');
  const resultPreview = overlay.querySelector('#ai-fit-result-preview');
  const status = overlay.querySelector('#ai-fit-status');
  let selectedUserFile = null;

  if (productSrc) {
    productPreview.style.backgroundImage = `url('${productSrc}')`;
    productPreview.textContent = '';
    status.textContent = 'Фото товара загружено. Загрузите своё фото.';
  } else {
    const foundSrc = findProductImage();
    if (foundSrc) {
      productPreview.style.backgroundImage = `url('${foundSrc}')`;
      productPreview.textContent = '';
      status.textContent = 'Фото товара загружено. Загрузите своё фото.';
    } else {
      status.textContent = 'Фото товара не найдено. Убедитесь, что вы на странице товара.';
    }
  }

  overlay.querySelector(`#${fileInputId}`).addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    selectedUserFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      userPreview.style.backgroundImage = `url('${reader.result}')`;
      userPreview.textContent = '';
      status.textContent = 'Ваше фото загружено. Готово к обработке.';
    };
    reader.readAsDataURL(file);
  });

  overlay.querySelector('#ai-fit-process').addEventListener('click', async () => {
    resultPreview.style.backgroundImage = '';
    resultPreview.textContent = 'Обработка...';
    status.textContent = 'Отправка на сервер...';

    if (!selectedUserFile) {
      status.textContent = 'Загрузите своё фото перед обработкой.';
      return;
    }

    const productSrcFinal = productSrc || findProductImage();
    if (!productSrcFinal) {
      status.textContent = 'Фото товара не найдено.';
      return;
    }

    status.textContent = 'Отправка на сервер...';
    const processButton = overlay.querySelector('#ai-fit-process');
    processButton.disabled = true;
    processButton.textContent = 'Обработка...';

    try {
      const productResponse = await fetch(productSrcFinal);
      const productBlob = await productResponse.blob();

      const formData = new FormData();
      formData.append('person_image', selectedUserFile);
      formData.append('clothing_image', productBlob, 'product.jpg');
      formData.append('category', 'tops');
      //url api django
      const apiResponse = await fetch('http://localhost:8000/api/tryon/', {
        method: 'POST',
        body: formData
      });

      if (!apiResponse.ok) {
        const errorText = await apiResponse.text();
        throw new Error(`Сервер вернул ${apiResponse.status}: ${errorText}`);
      }

      const data = await apiResponse.json();

      // сбрасываем и заново устанавливаем
      resultPreview.style.backgroundImage = '';
      resultPreview.style.backgroundImage = `url('${data.image_base64}')`;
      resultPreview.style.backgroundSize = 'contain';
      resultPreview.style.backgroundRepeat = 'no-repeat';
      resultPreview.style.backgroundPosition = 'center';
      resultPreview.textContent = '';
      status.textContent = 'Готово! Примерка выполнена.';

    } catch (error) {
      console.error('Ошибка:', error);
      status.textContent = `Ошибка: ${error.message}`;
      resultPreview.textContent = 'Ошибка обработки';
    } finally {
      processButton.disabled = false;
      processButton.textContent = 'Обработать с ИИ';
    }
  });
}

function findProductImage() {
  const selectors = [
    '.product-gallery__image img',
    '.product-image img',
    '.gallery-image img',
    'img[data-testid="product-image"]',
    '.zoom img',
    '.main-image img'
  ];

  for (const selector of selectors) {
    const img = document.querySelector(selector);
    if (img && img.src) {
      return img.src;
    }
  }

  const images = document.querySelectorAll('img');
  for (const img of images) {
    if (img.width > 200 && img.height > 200 && img.src) {
      return img.src;
    }
  }

  return null;
}

function closeOverlay() {
  const overlay = document.getElementById(overlayId);
  if (overlay) overlay.style.display = 'none';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createFloatingButton);
} else {
  createFloatingButton();
}