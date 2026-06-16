// Write the code as shown in the video below:
const mainHeading = document.querySelector('#main-heading');
mainHeading.style.textAlign = 'end';
const fruits = document.querySelector('.fruits');
fruits.style.backgroundColor = 'grey';
fruits.style.padding = '30px';
fruits.style.margin = '30px';
fruits.style.width = '50%';
fruits.style.borderRadious = '5px';

const heading = document.querySelector('#basket-heading');
heading.style.marginLeft = '30px';

const fruitItems = document.querySelectorAll('.fruit');
for (let i = 0; i < fruitItems.length; i++) {
    fruitItems[i].style.backgroundColor = 'white';
    fruitItems[i].style.padding = '10px';
    fruitItems[i].style.margin = '10px';
    fruitItems[i].style.borderRadius = '5px';
}
const oddFruitItems = document.querySelectorAll('.fruit:nth-child(odd)');
for (let i = 0; i < oddFruitItems.length; i++){
    oddFruitItems[i].style.backgroundColor = 'lightgray';
}
// Write answer to the questions asked below:

heading.style.color = 'brown';
const evenFruitItems = document.querySelectorAll('.fruit:nth-child(even)');
for (let i = 0; i < evenFruitItems.length; i++){
    evenFruitItems[i].style.backgroundColor = 'brown';
    evenFruitItems[i].style.color = 'white';
}
fruits.style.listStyleType = 'none';