// Write your code below:
function handleFormSubmit(event) {
    event.preventDefault();
    const username = event.target.username.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;
    const user = { username, email, phone };
    localStorage.setItem(email, JSON.stringify(user));
    console.log(user);
    const li = document.createElement('li');
    li.innerHTML = `${username},${email},${phone}`;
    document.querySelector('ul').appendChild(li);
}
module.exports = handleFormSubmit;