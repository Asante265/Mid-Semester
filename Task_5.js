// using Switch statement

let color = "red";

switch(color){
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Inavlid color");
}

//using if statement

if (color === "red"){
    console.log("Stop");
}
else if (color === "yellow"){
    console.log("Ready");
}
else if (color === "green"){
    console.log("Go");
}
else{
    onsole.log("Inavlid color");
}