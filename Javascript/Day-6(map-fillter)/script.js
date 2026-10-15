
// map..............................................

const numbers1= [1, 2, 3];

// map naya array return karega
const doubled = numbers1.map(num => num * 2); 

console.log(doubled); // Output: [2, 4, 6] (Naya Array)
console.log(numbers1); // Output: [1, 2, 3] (Original safe hai)


//  for each..................................

const numbers = [1, 2, 3];

// forEach sirf action perform karega
const result = numbers.forEach(num => {
    console.log(num * 2); // Output: 2, 4, 6 (sirf print hoga)
});

console.log(result); // Output: undefined (kuch return nahi hua)
