// Map token fix
const mapToken = "<%= mapToken %>"; // server से pass किया हुआ token
mapboxgl.accessToken = mapToken;

// Initialize map
const map = new mapboxgl.Map({
    container: 'map', // container ID
    style: 'mapbox://styles/mapbox/streets-v12',
    center: listing.geometry.coordinates, // starting position [lng, lat]
    zoom: 9 // starting zoom
});

// Add zoom and rotation controls
map.addControl(new mapboxgl.NavigationControl());

// Optional: Resize map after load
map.on('load', () => {
    map.resize();
});

// Marker fix (variable name & color)
const marker = new mapboxgl.Marker({ color: 'red' })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<h4>${listing.location}</h4> 
             <p>Exact location will be provided after booking</p>`
        )
    )
    .addTo(map);

// Debug logs (optional)
console.log("Map token:", mapToken);
console.log("Listing coordinates:", listing.geometry.coordinates);

// let mapToken= mapToken;
// console.log(mapToken);
// mapboxgl.accessToken = mapToken;
// const map = new mapboxgl.Map({
//     container: 'map', // container ID
//     style:'mapbox://styles/mapbox/streets-v12',
//     center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
//     zoom: 9 // starting zoom
//     });

// map.addControl(new mapboxgl.NavigationControl());
// map.on('load',()=>{
//     map.resize();
// })
// console.log(Listing.geometry.coordinates);

// const marker=new mapboxgl.Marker({color:red})
//   .setLngLat(Listing.geometry.coordinates)
//   .setPopup(
//     new mapboxgl.Popup({offset:25}).setHTML(
//         `<h4>${Listing.location}</h4> <p>Exact location will be provided after booking</p>`
//     )
//   )
//   .addTo(map);
