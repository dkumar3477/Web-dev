
let course = "hindi";

function ancourse(){
    let course1 = "eng" ;

    console.log(course1);
    console.log(course);
}

ancourse();

//   2nd question.........

let country = "ind"; 

function outer(){
    let city = "siwan";

    function inner(){
        let name = "dheeraj";

        console.log(country);
        console.log(city);
        console.log(name);
    }
    inner();
}
outer();