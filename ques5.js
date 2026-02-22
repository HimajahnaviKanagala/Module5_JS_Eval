function createCountdown(seconds, onTick, onComplete) {
  let remainingSeconds = seconds;
  const intervalId = setInterval(() => {
    if (remainingSeconds > 0) {
      onTick(remainingSeconds);
      remainingSeconds--;
    } else {
      clearInterval(intervalId);
      onComplete();
    }
  }, 1000);
}
const onTick = (remainingSeconds) => {
  console.log(`Time remaining: ${remainingSeconds} seconds`);
};
const onComplete = () => {
  console.log("Countdown complete!");
};
createCountdown(5, onTick, onComplete);
