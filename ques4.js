function runSequential(tasks, delay) {
  let results = [];
  return tasks
    .reduce((prev, task) => {
      return prev
        .then(() => task())
        .then((res) => {
          results.push(res);
          return new Promise((resolve) => setTimeout(resolve, delay));
        });
    }, Promise.resolve())
    .then(() => results);
}

const tasks = [
  () => Promise.resolve("one"),
  () => Promise.resolve("two"),
  () => Promise.resolve("three"),
];
runSequential(tasks, 1000).then((res) => console.log(res));
