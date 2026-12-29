
const EventEmitter = require('events');

const button = new EventEmitter();

// Simulate button click
button.on('click', () => {
    console.log('Button clicked!');
});

// Simulate mouse over
button.on('mouseover', () => {
    console.log('Mouse is over the button!');
});

// Simulate key press
button.on('keypress', (key) => {
    console.log(`Key pressed: ${key}`);
});

// Trigger events
console.log('Event simulation started');

button.emit('click');
button.emit('mouseover');
button.emit('keypress', 'Enter');
