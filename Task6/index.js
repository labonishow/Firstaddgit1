// Write your code below:
const tag = document.createElement('h3');
const tagtext = document.createTextNode("Buy high quality organic fruits online");
tag.appendChild(tagtext);
const div = document.getElementsByTagName('div');
const firstDiv = div[0];
firstDiv.appendChild(tag);
tag.style.fontStyle = 'italic';

const paratag = document.createElement('p');
const paratext = document.createTextNode("Total fruits:4");
paratag.appendChild(paratext);
const divs = document.getElementsByTagName('div');
const secondDiv = div[1];
const ol = document.querySelector('.fruits');
secondDiv.insertBefore(paratag, ol);

paratag.id = 'fruits-total';