function mySetInterval(callback, delay) {
  let timerId;
  function repeat() {
    timerId = setTimeout(() => {
      callback();
      repeat();
    }, delay);
  }
  repeat();
  return {
    stop() {
      clearTimeout(timerId);
    },
  };
}

const interval = mySetInterval(() => {
  console.log("Hello");
}, 1000);
setTimeout(() => {
  interval.stop();
}, 5000);
