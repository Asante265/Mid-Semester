let discount;
let finalPrice;
function calculateDiscount(price, customerType, isHoliday){
    if(price < 5000){
        console.log("No discount is Available")
    }
    else if (customerType === "Regular"){
        discount = 0.05
        finalPrice = price * discount;
    }
     else if (customerType === "Member"){
        discount = 0.1;
        finalPrice = price * discount;
    }
     else if (customerType === "VIP"){
        discount = 0.05
        finalPrice = price * discount;
    }
    else if (isHoliday === true){
        newDiscount = 0.05 + discount;
        finalPrice = price *newDiscount;
    }
    else{
        console.log("invalid selection");
    }
}

console.log(calculateDiscount(20000, "Member", true ))