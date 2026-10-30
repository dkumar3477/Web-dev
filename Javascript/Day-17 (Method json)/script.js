const employes = [{
    name : "Rahul kumar",
    age : 28,
    gender : "Male",
    salary : 3000 ,
    project : [{ProjectName : "abcd" , timeline: 2, role:"xyz"}],
},
{
    name : "Manishaa" ,
    age : 24,
    gender : "female",
    salary : 35000,
}
]

console.log(employes);

const student = [
    {
        name : "Nitik kumar",
        class : "12th" ,
        assingnment : [
            {Sub: "Math" , submitted : "Yes"},
            {Sub: "English" , submitted : "Yes"},
            {Sub: "Hindi" , submitted : "No"},
            {Sub: "Physic" , submitted : "Yes"},
        ]
    },

     {
        name : "Dheeraj kumar",
        class : "12th" ,
        assingnment : [
            {Sub: "Math" , submitted : "Yes"},
            {Sub: "English" , submitted : "Yes"},
            {Sub: "Hindi" , submitted : "No"},
            {Sub: "Physic" , submitted : "Yes"},
        ]
    }
]

// Print the data ....
console.log(student[0].assingnment[2].submitted);

// Here name will automatically change....
student[1].name = "Harshit";
 
// here  change the data .........
student[0].assingnment[2].submitted = "yes";

// print same data  with change...
console.log(student[0].assingnment[2].submitted);


var studentName = "Dheeraj";
var marks = 100;

console.log()