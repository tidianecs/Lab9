function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1: Preparing ingredients");
            resolve("Ingredients ready");
        }, 1000);
    });
}

function step2(step1) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2: Cooking");
            resolve("Food cooked");
        }, 1000);
    });
}

function step3(step2) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 3: Plating");
            resolve("Meal ready!");
        }, 1000);
    });
}

step3(step2(step1())).then(message => console.log(message))
                    .catch(error => console.error(error));