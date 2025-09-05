//Iteration of array
 let fruits=["fig","apple","banana"];
for(let fruit of fruits) {
    console.log(fruit);
}
//sum of array
let numbers=[1,2,3,4,5];
let sum=0;
for(let number of numbers) {
    sum+=number;
}
console.log(sum);

//filtering the elements
let scores=[10,20,30,40,50];
let highScores=[];
for(let score of scores) {
    if(score>=30) {
        highScores.push(score);
    }
}
console.log(highScores);
