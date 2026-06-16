// Write your code below:
const itemli = document.getElementsByTagName('li');
itemli[4].style.color = 'red';

for (let i = 0; i < itemli.length; i++){
    itemli[i].style.fontStyle = 'italic';
}