function randomPromise() {
    return new Promise((resolve, reject) => {
        let random = Math.random();
        if(random > 0.5){
            resolve(random);
        }
        else{
            reject(random);
        }
    });
}

randomPromise()
    .then(message => console.log("✓", message))
    .catch(error => console.error("✗", error));