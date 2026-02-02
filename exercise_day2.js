const prompt = require("prompt-sync")({ sigint: true});

let place = prompt("kemanakah destinasi kamu?");
let distance = prompt("Berapa kilometer tempuh perjalanan kamu?");
let speed = prompt("Berapa km/jam kecepatan kendaraan kamu?");

let travel_time = distance / speed 
console.log(`Waktu perjalanan yang akan kamu tempuh ke ${place} adalah ${travel_time} jam`)