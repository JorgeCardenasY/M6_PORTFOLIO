// This is a placeholder for JavaScript code.
// You can add your interactive functionalities here.
console.log("Script loaded successfully!");

document.addEventListener('DOMContentLoaded', (event) => {
    console.log('DOM fully loaded and parsed');
    // Example: Add a simple alert on button click (if you have a button with id 'myButton')
    const myButton = document.getElementById('myButton');
    if (myButton) {
        myButton.addEventListener('click', () => {
            alert('Button clicked!');
        });
    }
});
