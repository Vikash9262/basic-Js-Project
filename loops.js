//Conditional statements
   //if-else statements
   // var temp = 25;
   // if(temp>20){
   //  console.log('nice day');
   // }
   // else{
   //  console.log('hazy day');
   // }


   // var temp = 15;
   // if(temp>20){
   //  console.log('nice day');
   // }
   // else if (temp>20 && temp<10){
   //  console.log('hazy day');
   // }
   // else{
   //    console.log('lot jao');
   // }


// write a program to check the number is even or odd .

   // var num = 5;
   // if(num % 2 == 0){
   //    console.log('Number is even');
   // }
   // else{
   //    console.log('Number is odd');
   // }

 // write a program to check the number is positive ,negative and zero.  
//  var num = -2;
//  if(num>0){
//    console.log('Number is postive');
//  }
//  else if(num = 0){
//    console.log('Number is Zero');
//  }
//  else{
//    console.log('Number is Negative');
//  }


// SWITCH CASE
   //  var day ="monday";
   //  switch(day){
   //    case"monday":
   //    console.log("Today is Monday");
   //    break;

   //    case"friday":
   //    console.log("Today is Friday");
   //    break;

   //    case"sunday":
   //    console.log("Today is sunday");
   //    break;

   //    default:
   //       console.log("sorry");
   //       break;
   //  }

   // var areaofshape = "circle";
   // var a = 5;
   // var b = 6;
   // var result;
   // switch(areaofshape){
   //    case"square":
   //    result = a*a;
   //    console.log(result);
   //    break;

   //    case"rectangle":
   //    result = a*b;
   //    console.log(result);
   //    break;

   //    case"circle":
   //    var r = 2;
   //    result = 3.14* (r*r);
   //    console.log(result);
   //    break;

   //    default:
   //       console.log('No shape match');
   // }


   // While loop

     // Write a program to print from 1 to 10.
      //  var num = 1;
      //  while(num<=10){
      //    console.log(num);
      //    num++;
      //  }

   // Do-while   
      // Write a program to print from 1 to 10.
      //  var num = 1;
      //  do{
      //    console.log(num);
      //    num++;
      //  }
      //  while(num <=10){
      //    console.log(num);
      //    num++;
      //  }


// Create a table .   
//  var num = 1;
//  while(num <=10){
//    console.log('5 * ' + num +  ' = '  + (5*num));
//    num++;
//  }   

// let userinput;
// let postivenumber ;
// do{
//    userinput = prompt("Enter any positive number");
//    postivenumber = parseFloat(userinput);
// }
// while(isNaN(postivenumber ) || postivenumber< 0 );
// console.log("you enter a valid positive number:", postivenumber);

// calculate the sum of number from 1 to 10 using a loop.
// var sum = 0;
// for( var num = 1; num<=10;num++){
//    var sum = sum + num;
// }
// console.log(sum);

// calculate the sum of number is prime or not.
// var num = 13;
// var isprime = true;
// for(var i = 2;i<num; i++){
//    if (num % i == 0){
//       isprime = false;
//       break;
//    }
// }
// if(isprime){
//    console.log("Num is prime");
// }
// else{
//    console.log("Num is Not prime");
// }


// Drawing the pattern
for(var i = 1;i <= 5;i++){
   var pattern = "";
   for(var j=1;j<=i;j++)
   {
      pattern = pattern + " *";
   }
    console.log(pattern); 
}