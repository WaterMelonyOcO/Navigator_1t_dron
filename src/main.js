
let geoJsonLayerOption = document.getElementById('map_settings_geojson_option');
let mapLayerOption = document.getElementById('map_settings_map_option');

// const myworker = new Worker()

let currentMap;
let currentGeoJson;

let map = L.map('map').setView([45.063875, 38.995886], 15);

let jsonData;

window.onload = (e) => {
    fetch("/src/data/GeoData.json", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
        .then(data => {
            return data.json();
        })
        .then(data => {
            jsonData = data;
            data["map"].forEach((element, ind) => {
                let child = document.createElement('option')
                child.value = element.url
                child.innerHTML = element.name
                if (ind === 0) { child.selected }
                mapLayerOption.appendChild(child)
            });

            data["geomap"].forEach((element, ind) => {
                let child = document.createElement('option')
                child.value = element.url
                child.innerHTML = element.name
                if (ind === 0) { child.selected }
                geoJsonLayerOption.appendChild(child)
            });


            currentMap = mapLayerOption.selectedIndex;
            currentGeoJson = geoJsonLayerOption.selectedIndex;

            LoadGeoJSON(geoJsonLayerOption[currentGeoJson].value)
                .then(data => {
                    console.log("Закончена загрузка GeoJSON");
                    DrawGeo()
                })

            L.tileLayer(mapLayerOption[currentMap].value, {
                maxZoom: 19,
                // attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);
        })
}

geoJsonLayerOption.addEventListener('change', updateSelect)
mapLayerOption.addEventListener('change', updateSelect)

/**
 * 
 * @param {Event} e 
 */
function updateSelect(e) {

    if (e.currentTarget.id === "map_settings_geojson_option") {
        currentGeoJson = e.currentTarget.selectedIndex;
        console.log("currentGeoJson: ", currentGeoJson);
        LoadGeoJSON(geoJsonLayerOption[currentGeoJson].value)
            .then(data => {
                console.log("Закончена загрузка GeoJSON");
                DrawGeo()
            })
    }
    else {
        currentMap = e.currentTarget.selectedIndex;
        console.log("currentMap: ", currentMap);
    }
}
