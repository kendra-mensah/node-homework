const EventEmitter = require("node:events");

// creating new emitter instance
const emitter = new EventEmitter();

module.exports = emitter;

emitter.on("time", (timeString) => {
  console.log("Time received: " + timeString);
});

setInterval(() => {
  const currentTime = new Date().toString();
  emitter.emit("time", currentTime);
}, 5000);
