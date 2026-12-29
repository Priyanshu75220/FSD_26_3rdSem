
const EventEmitter = require('events');
// Create custom EventEmitter class
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();
// Listen for greet event
myEmitter.on('greet', (name) => {
    console.log(`Hello ${name}! Welcome to Node.js.`);
});
// Listen for exit event
myEmitter.on('exit', () => {
    console.log('Exit event triggered. Goodbye!');
});
// Trigger events
myEmitter.emit('greet', 'Priyanshu');
myEmitter.emit('exit');
