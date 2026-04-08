// Road Map
var road = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:19
});

// Satellite Map
var satellite = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
maxZoom:19
});

// Terrain Map
var terrain = L.tileLayer(
'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',{
maxZoom:17
});


// Create Map
var map = L.map('map',{
center:[18.5204,73.8567],
zoom:13,
layers:[road]
});


// Map Layer Control
var baseMaps = {
"Road Map": road,
"Satellite Map": satellite,
"Terrain Map": terrain
};

L.control.layers(baseMaps).addTo(map);



// Voice Command
function startVoice(){

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if(!SpeechRecognition){
alert("Speech recognition not supported. Use Chrome.");
return;
}

const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = true;

recognition.start();

recognition.onstart = function(){
console.log("Mic started");
};


// Voice result
recognition.onresult = function(event){

let command = event.results[event.results.length-1][0].transcript.toLowerCase();

console.log("Command:",command);


// Zoom
if(command.includes("zoom in")){
map.zoomIn();
speak("Zooming in");
}

else if(command.includes("zoom out")){
map.zoomOut();
speak("Zooming out");
}


// Go to any city
else if(command.includes("go to")){

let city = command.replace("go to","").trim();

searchLocation(city);

}

}

}



// Search Location
function searchLocation(city){

let url = `https://nominatim.openstreetmap.org/search?format=json&q=${city}`;

fetch(url)
.then(res => res.json())
.then(data => {

if(data.length == 0){
speak("Location not found");
return;
}

let lat = data[0].lat;
let lon = data[0].lon;

map.setView([lat,lon],13);

L.marker([lat,lon]).addTo(map)
.bindPopup(city)
.openPopup();

speak("Showing " + city);

});

}



// Text to Speech
function speak(text){

const speech = new SpeechSynthesisUtterance();

speech.text = text;

window.speechSynthesis.speak(speech);

}