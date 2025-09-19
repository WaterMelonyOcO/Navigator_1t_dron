




async function calc_route(point_one, point_two) {
    grid = createGridWithObstacles(buildingsPolygons, mapBounds, gridSize);

    // Получаем полный обновлённый маршрут с обходом зданий
    // let fullRoute = [];


    // for (let i = 0; i < points.length - 1; i++) {
        const segmentRoute = findRouteWithObstacles(point_one, point_two, grid, mapBounds, gridSize);

        // Избегаем дублирование точек между сегментами маршрута
        // if (i > 0) {
        //     segmentRoute.shift();
        // }
        // fullRoute = fullRoute.concat(segmentRoute);
    // }

    return segmentRoute
}

// Отобразить маршрут на карте, если хотите
// if (polyline) {
//     map.removeLayer(polyline);
// }
// polyline = L.polyline(fullRoute, { color: 'red', weight: 3 }).addTo(map);