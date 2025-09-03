console.log("Javascript conected!");

// var pets= ["parrot","batar","monkey","ox"]

// console.log(pets);

// pets[4]="cow";
// console.log(pets);

// for(var i=0; i<pets.length; i++){

//     console.log(pets[i]);
    
// }

// var famousCity=["karachi","lahor","peshawar","sawat","multan"]

// var checkCity =prompt("Please inter your city");

// for(var i =0; i<famousCity.length; i++){

//     if(checkCity===famousCity[i]){
//         console.log("Welcome the city of light");
        
//     }else{
//         console.log("Your city not match");
        
//     }
// }

// var famousCity=["karachi","lahor","peshawar","sawat","multan"]

// for(var i= famousCity.length-1; i>=0; i--){
//     console.log(i,famousCity[i]);
    
// }

// var num= [20,30,45,60,80]

// var sum=0;

// for(var i=0;i<num.length;i++){
// sum += num [i];

// console.log(sum,"sum");
// console.log(i, "i" , num[i]);
// console.log(i);


// }

//  var nums = [10,20,30,40,45];

// var sum = 0;

// for(var i = 0; i < nums.length;i++){


//     sum += nums[i];

//     // console.log(i, "i" , nums[i]);
//     console.log(sum , "Sum");
    
    
//     // console.log(i);
    
// }

// // console.log(sum);

// for(var i =1; i <=20; i++ ){
// if(i % 2===0){
//     console.log(i +  " This is an even");
    
// }else{
//     console.log(i +" This is odd");
    
// }

// }

 var cleanestCities = ["Cheyenne", "Santa Fe", "Tucson", "Great Falls", "Honolulu"];

var cityToCheck = "Karachi";

var matchFound = false;


for(var i = 0; i < cleanestCities.length;i++){


    if(cityToCheck === cleanestCities[i]){
        matchFound = true
        console.log("This is One of the Cleanest Cities");
        break;
    }
}

if(matchFound===matchFound){
    console.log("It's not on the list!");
    
}













