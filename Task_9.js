let arr = [1, 2, 3, 4, 5, 6]
let sum = 0;
let average;

for(i = 0; i < arr.length; i++){
    sum += arr[i]
}
average = sum / arr.length;

console.log(average);
