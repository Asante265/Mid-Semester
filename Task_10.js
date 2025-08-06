let nums = [-1, 2, -3, 4, -5, 6]
let count = 0;
for(i = 0; i <= nums.length; i++){
    if(nums[i] == "-" + nums[i]){
        count++
    }
}
console.log(count)