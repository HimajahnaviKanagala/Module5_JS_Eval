function rateLimiter(limit, interval) {
  let count = 0;
  setInterval(() => {
    count = 0;
  }, interval);
  return function () {
    if (count < limit) {
      count++;
      console.log("Call allowed!");
    } else {
      console.log("Rate limit exceeded!");
    }
  };
}

const limitedFunction = rateLimiter(3, 5000);
limitedFunction();
limitedFunction();
limitedFunction();
limitedFunction();
