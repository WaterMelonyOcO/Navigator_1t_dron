

/**
 * 
 * Создаёт сетку (grid) заданного размера, покрывающую область карты, и помечает в ней клетки с препятствиями (зданиями).
 */
function createGridWithObstacles(buildingsPolygons, mapBounds, gridSize) {
    const latStep = (mapBounds.getNorth() - mapBounds.getSouth()) / gridSize;
    const lngStep = (mapBounds.getEast() - mapBounds.getWest()) / gridSize;

    // Инициализация пустой матрицы gridSize x gridSize заполненной нулями
    let matrix = [];
    for (let i = 0; i < gridSize; i++) {
        matrix[i] = new Array(gridSize).fill(0);
    }

    // Проверка попадания точки в полигоны зданий
    function pointInBuildings(lat, lng) {
        const pt = L.latLng(lat, lng);
        for (let poly of buildingsPolygons) {
            if (poly instanceof L.Polygon && poly.getBounds().contains(pt)) {
                return true;
            }
        }
        return false;
    }

    // Заполняем матрицу
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            // Координаты центра ячейки
            const lat = mapBounds.getSouth() + i * latStep + latStep / 2;
            const lng = mapBounds.getWest() + j * lngStep + lngStep / 2;

            if (pointInBuildings(lat, lng)) {
                matrix[i][j] = 1; // Обозначаем препятствие
            }
        }
    }

    // Создаём сетку PathFinding.js с правильной матрицей
    return new PF.Grid(gridSize, gridSize, matrix);
}


/**
 * Преобразует географические координаты (широту и долготу) в индексы ячейки сетки.
 */
function latLngToGridIndex(latlng, mapBounds, gridSize) {
    const latStep = (mapBounds.getNorth() - mapBounds.getSouth()) / gridSize;
    const lngStep = (mapBounds.getEast() - mapBounds.getWest()) / gridSize;

    const i = Math.floor((latlng.lat - mapBounds.getSouth()) / latStep);
    const j = Math.floor((latlng.lng - mapBounds.getWest()) / lngStep);

    // Защита от выхода за границы
    return [
        Math.min(Math.max(i, 0), gridSize - 1),
        Math.min(Math.max(j, 0), gridSize - 1)
    ];
}

/**
 * Преобразует индексы ячейки сетки обратно в географические координаты.
 */
function gridIndexToLatLng(i, j, mapBounds, gridSize) {
    const latStep = (mapBounds.getNorth() - mapBounds.getSouth()) / gridSize;
    const lngStep = (mapBounds.getEast() - mapBounds.getWest()) / gridSize;

    const lat = mapBounds.getSouth() + i * latStep + latStep / 2; // центр ячейки
    const lng = mapBounds.getWest() + j * lngStep + lngStep / 2;

    return L.latLng(lat, lng);
}

/**
 * Находит путь от стартовой точки до конечной по сетке с препятствиями, используя алгоритм A* из библиотеки PathFinding.js.
 */
function findRouteWithObstacles(startLatLng, endLatLng, grid, mapBounds, gridSize) {
    const finder = new PF.AStarFinder();

    const [startI, startJ] = latLngToGridIndex(startLatLng, mapBounds, gridSize);
    const [endI, endJ] = latLngToGridIndex(endLatLng, mapBounds, gridSize);


    // Клонируем сетку, чтобы не портить оригинал
    const gridBackup = grid.clone();


    // Поиск пути в индексах
    const path = finder.findPath(startJ, startI, endJ, endI, gridBackup);
    // Обратите внимание: PathFinding.js сначала X (столбцы), потом Y (строки)

    // Конвертируем путь обратно в LatLng
    return path.map(([x, y]) => gridIndexToLatLng(y, x, mapBounds, gridSize));
}
