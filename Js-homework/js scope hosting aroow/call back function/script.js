
function greet(){
    console.log("Dheeraj");
}

function puser(callback){
    callback();
}

puser(greet);

// second answer..............

function calculate(a, b, callback) {
    callback(a + b);
}

const showResult = (result) => {
    console.log("Result: " + result);
};

calculate(15, 5, showResult);