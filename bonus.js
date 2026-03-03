var createCounter = function(init) {
    let originalInit = init;
    function increment() {
        return ++init;
    };
    function decrement() {
        return --init;
    };
    function reset() {
        return init = originalInit;
    };
    return {increment, reset, decrement};
};


const counter = createCounter(5)
console.log(counter.increment()); // 6
console.log(counter.reset()); // 5
console.log(counter.decrement()); // 4
