const color = document.getElementById('color');
const h = document.getElementById('h');
const message = document.getElementById('message');

message.addEventListener('change',(e) => {
    console.log(e.target.value);
});

color.addEventListener('input',(e)=> {
    h.style.color = e.target.value;
});

h.style.color = "#b82121";
h.style.backgroundColor = "#000";

