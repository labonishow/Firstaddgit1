// Add the Edit Button:
document.querySelectorAll('.fruit').forEach(function (li) {
    const editbutton = document.createElement('button');
    editbutton.textContent = 'Edit';
    editbutton.className = 'edit-btn';
    li.appendChild(editbutton);

});


// Implement the code as in video but with one extra 'Edit' button in 'li'

const form = document.querySelector('form');
const fruits = document.querySelector('.fruits');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const fruitToAdd = document.getElementById('fruit-to-add');
    const newLi = document.createElement('li');
    newLi.className = 'fruit';
    newLi.innerHTML = ` ${fruitToAdd.value}
    <button class="delete-btn">x</button>
    <button class="edit-btn">Edit</button>`;

    fruits.appendChild(newLi);

});
fruits.addEventListener('click', function (event) {
    if (event.target.classList.contains('delete-btn')) {
        const deleteLi = event.target.parentElement;
        fruits.removeChild(deleteLi);

    }
});