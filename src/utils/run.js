
// new global variables:
// let grid, mapBounds, gridSize = 100;
let grid, gridSize = 1000;
let buildingsPolygons = [];
let geoJsonLayer;
let buildingsGeoJSON;
let animNum;
let fullRoute = []

buildingLayer = L.layerGroup();
mapBounds = map.getBounds();

const geojsonURL = './src/data/Moscow.geojson'

function moveMarker(marker, latlng, duration) {
    return new Promise(resolve => {
        const start = performance.now();
        const startPos = marker.getLatLng();
        const [startLat, startLng] = [startPos.lat, startPos.lng];
        const [endLat, endLng] = [latlng.lat, latlng.lng];

        function step(timestamp) {
            let progress = (timestamp - start) / duration;
            if (progress > 1) progress = 1;

            const currentLat = startLat + (endLat - startLat) * progress;
            const currentLng = startLng + (endLng - startLng) * progress;

            marker.setLatLng([currentLat, currentLng]);

            if (progress < 1) {
                animNum = requestAnimationFrame(step);
            } else {
                resolve();
            }
        }
        animNum = requestAnimationFrame(step);
    });
}

// Загрузка GeoJSON с полигонами зданий
async function LoadGeoJSON(geojsonURL) {
    try {
        console.log('Начинаем загрузку GeoJSON с полигонами зданий...');
        const response = await fetch(geojsonURL);
        if (!response.ok) throw new Error(`Ошибка сети: ${response.status}`);
        buildingsGeoJSON = await response.json();
        console.log('GeoJSON успешно загружен:', buildingsGeoJSON);
    } catch (e) {
        console.error('Не удалось загрузить GeoJSON с полигонами зданий.', e);
        alert('Не удалось загрузить GeoJSON с полигонами зданий. Подробнее в консоли.');
        return;
    }
}


function DrawGeo() {
    if (buildingLayer) {
        map.removeLayer(buildingLayer)
        buildingLayer.clearLayers();
    }
    geoJsonLayer = L.geoJSON(buildingsGeoJSON, {
        style: { // Здесь можно настроить стиль отображения
            color: '#666666',    // цвет линий контура
            weight: 5,           // толщина контура
            fillColor: 'red',// цвет заливки
            fillOpacity: 0.5     // прозрачность
        }
    })
    geoJsonLayer.eachLayer(layer => {
        if (layer instanceof L.Polygon) {
            buildingsPolygons.push(layer);
            layer.addTo(buildingLayer)

        }
    });
    buildingLayer.addTo(map)
}


async function runDroneAnimationWithRouting() {
    if (!droneMark) {
        alert("Сначала нужно поставить метку дрона!");
        return;
    }
    if (points.length === 0) {
        alert("Нет точек для движения!");
        return;
    }

    
    // grid = createGridWithObstacles(buildingsPolygons, mapBounds, gridSize);

    // Получаем полный обновлённый маршрут с обходом зданий
    // fullRoute = fullRoute.concat(await calc_route())


    // Отобразить маршрут на карте, если хотите
    // if (polyline) {
        // map.removeLayer(polyline);
    // }

    // Анимация движения дрона по всему маршруту
    for (let i = 0; i < fullRoute.length; i++) {
        await moveMarker(droneMark, fullRoute[i], 20); // Время можно менять
    }
}


// Привязка к кнопке запуска (замените старый run на новый)
document.getElementById('run').addEventListener('click', runDroneAnimationWithRouting);
// document.getElementById('run').addEventListener('click', runDroneAnimation);
