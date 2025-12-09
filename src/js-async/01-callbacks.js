/**
 * Invoke the callback and return the amount of time in miliseconds it took to execute
 */

let cb = function(){

   let testValue = 5+2+7/3.42; 
     console.log("A random function to be executed")
    
}

exports.profileFunc = function (cb) {

    const startTime = performance.now()
    cb();
    const endTime = performance.now()
    let time = endTime - startTime
    return time
};

/**
 * Invoke the async callback with the provided value after some delay
 */
exports.returnWithDelay = function (value, delay , cb)  {    


};






/**
 * Invoke the async callback with an error after some delay
 */
exports.failWithDelay = function (delay, cb) {};







/**
 * Return a promise that resolves after the specified delay
 * or rejects if the delay is negative or non-existent
 */
exports.promiseBasedDelay = function (delay) {};
