function createPromise() {
    return new Promise((resolve, reject) =>
        setTimeout(() => {
            resolve("Promise Completed!");
        }, 2000)
    );
}

createPromise().then(message => {
    console.log(message);
});