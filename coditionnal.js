
// //conditional statement
// // let MyAge = 18;
// // if(MyAge >18){
// //     console.log("wad codayinkarta");
    
// // }else{
// //     console.log("maye ma codaynaysid");
    
// // }
// //else if
//  let myAge =15;
//  if(myAge ==10){
//     console.log("wey is legyihin");
    
//  }else if (myAge >15){
//     console.log("caruurbad tahy");
    
//  }else if (myAge <20){
//     console.log("dhlinyaro ayad tahay");
// }else{
//     console.log("nin dhex ayad tahy");
    
// }

let sentence = "my name is khadar";
let count = 0;
let vowels = "aeiou";

for (let i = 0; i < sentence.length; i++) {
  let char = sentence[i].toLowerCase();
  if (vowels.includes(char)) {
    count++;
  }
}

console.log("Number of vowels:", count);
