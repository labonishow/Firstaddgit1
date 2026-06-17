// Write your code below 
function handleSubmit(event) {
    event.preventDefault();
    const username = event.target.username.value;
    localStorage.setItem('username', username);
    const email = event.target.email.value;
    localStorage.setItem('email', email);
    const phone = event.target.phone.value;
    localStorage.setItem("phone", phone);
    
}

module.exports = handleSubmit;