let html = 90;
let css = 91;
let js = 92;

function calculateTotal(html,css,js){
   return html +css+ js;
}

console.log("starting marks calculation");
let total = calculateTotal(html, css ,js);
console.log(total);

//  here calculateTotal is a syncronoue functino thats why it execute syncroniously....


// second answer.

console.log("Couse Activity started");

setTimeout(() => {
    console.log("Loading course informatin");
},2000);

console.log("Student can continue browsing");


setTimeout(() => {
    console.log("Diffrent Loading course informatin");
},3000);

// second example 

setTimeout(() => {
    console.log("1sst");
    console.log("2nd");
    console.log("3rd");
},1500);

// jiska time kaam rahega wo pahle hi execute hoga ....
