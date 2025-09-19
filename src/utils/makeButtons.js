let currentIcon = null;
let droneMark = null;           // Для единственной метки с дроном
let droneStartPosition = null
let points = [];                // Массив координат меток
let polyline = null;            // Линия, соединяющая точки

let markButtons = document.getElementsByClassName('mark');
let markersGroup = L.layerGroup().addTo(map);
let MarkStatus = document.getElementById("MarkStatus")

markButtons[0].addEventListener("click", function (e) {
    currentIcon = dronIcon;
    MarkStatus.innerText = "Drone"
});

markButtons[1].addEventListener("click", function (e) {
    currentIcon = defaultIcon;
    MarkStatus.innerText = "Point"
});

markButtons[2].addEventListener("click", function (e) {
    cancelAnimationFrame(animNum)
    droneMark.setLatLng(droneStartPosition)
});

// Кнопка очистки, чтобы очистить и метки, и линии и points
document.getElementById('clear').onclick = () => {
    cancelAnimationFrame(animNum)
    markersGroup.clearLayers();
    points = [];
    if (polyline) {
        map.removeLayer(polyline);
        polyline = null;
    }
    droneMark = null;
    currentIcon = null;
    MarkStatus.innerText = "None"
};


// Обработчик нанесния дрона на карту
map.on('click', function (e) {
    if (!currentIcon) return;  // Если иконка не выбрана — ничего не делаем

    if (currentIcon === dronIcon) {
        if (droneMark) {
            markersGroup.removeLayer(droneMark);
        }
        droneMark = L.marker(e.latlng, { icon: currentIcon }).addTo(markersGroup);
        droneStartPosition = e.latlng

    }
    else {
        // Добавляем метку с текущей иконкой
        const marker = L.marker(e.latlng, { icon: currentIcon }).addTo(markersGroup);

        // Добавляем координаты метки в массив points
        points.push(e.latlng);
        
        if (points.length > 1) {
            console.log('start generate rout');
            
            calc_route(points.at(-2), points.at(-1))
                .then(data => {
                    console.log('get calced route');
                    console.log(data);
                    
                    fullRoute = fullRoute.concat(data)

                    // Обновляем или создаем линию polyline
                    if (polyline) {
                        polyline.setLatLngs(fullRoute);
                    } else {
                        polyline = L.polyline(fullRoute, { color: 'red', weight: 3 }).addTo(map);
                    }
                })
        }
    }
});
