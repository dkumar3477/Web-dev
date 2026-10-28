const ob = {
    name:"Dheeraj",
    gender:"male",
    collage:"sam",
    year:4,
    cgpa:8.2
}

console.log(ob);
console.log(Object.key);
console.log(Object.value);

console.log(Object.entries(ob));


const arr = [10,20,30,40];
console.log(...arr);

const {name,year,cgpa}=ob;
console.log(ob.gender);
console.log(year);

const ar2 = [24,56,47,21,...arr];
console.log(ar2);

const ar3 = [24,...ar2,10,20,30];
console.log(ar3);

function sum(...n){
   return n.reduce((result=0,num)=>(result+=num));
}

const answer = sum(2,3,4,5,6,7,8,9);
console.log(answer);    
 
// const data = [
//   {
//     title: "MyPhone 18",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "MyPhone 16",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "Ramsungs Fold 7",
//     description: "Feel the Book Style Phone which can fold",
//     button1: "₹85000",
//     button2: "buynow",
//   },
//   {
//     title: "audiocon 18",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "Blueyou 17",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "twominus 18",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "something 4",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "fakeYou 16x",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
//   {
//     title: "kyakiya lumia 825",
//     description: "very good phone is deep beetroot Color",
//     button1: "₹25000",
//     button2: "buynow",
//   },
// ];

// console.log(...data);
