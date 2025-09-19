

function updateRoute() {
  // Добавляем метку с текущей иконкой
  points.forEach(point => {
    // console.log(point);
    // console.log([point.lat, point.lng]);
    
    L.marker([point.lat, point.lng]).addTo(markersGroup);
  })
  // Обновляем или создаем линию polyline
  if (polyline) {
    polyline.setLatLngs(points);
  } else {
    polyline = L.polyline(points, { color: 'blue', weight: 3 }).addTo(map);
  }
}
// Сохранение маршрута в файл
document.getElementById('uploadSave').addEventListener('click', () => {
  if (points.length === 0) {
    alert('Маршрут пуст'); // Уведомляем, если маршрут пуст
    return;
  }
  const dataStr = JSON.stringify(points); // Преобразуем маршрут в строку JSON
  const blob = new Blob([dataStr], { type: 'application/json' }); // Создаем Blob для файла
  const url = URL.createObjectURL(blob); // Создаем URL для скачивания

  const a = document.createElement('a'); // Создаем элемент <a> для скачивания
  a.href = url; // Устанавливаем ссылку на Blob
  a.download = 'route.json'; // Указываем имя файла
  a.click(); // Имитируем клик для скачивания

  // URL.revokeObjectURL(url); // Освобождаем память
});


// Загрузка маршрута из файла
document.getElementById('loadSave').addEventListener('click', () => {
  const fileInput = document.createElement('input'); // Создаем временный элемент input
  fileInput.type = 'file'; // Устанавливаем тип input
  fileInput.accept = '.json'; // Ограничиваем выбор файлов только JSON

  // Обработчик для выбора файла
  fileInput.onchange = (e) => {
    const file = e.target.files[0]; // Получаем загруженный файл
    if (!file) return; // Если файл не выбран, выходим

    const reader = new FileReader(); // Создаем FileReader для чтения файла
    reader.onload = function (event) {

      const loadedRoute = JSON.parse(event.target.result); // Парсим содержимое файла
      if (
        Array.isArray(loadedRoute)
      ) {
        points = loadedRoute; // Сохраняем загруженный маршрут
        updateRoute(); // Обновляем отображение маршрута
        // updatePopup(); // Обновляем попап для последней точки

      } else {
        alert('Неверный формат файла'); // Уведомляем о некорректном формате
      }

        console.log(points);


    };
    reader.readAsText(file); // Читаем файл как текст
  };

  fileInput.click(); // Имитируем клик для открытия диалогового окна выбора файла
});
