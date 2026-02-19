// console.log("true" == true); [Jab == me string vs boolean hota hai
//  boolean ko number me convert kiya jata hai  ]



// let num1 = 10;
// let  = (num1++)
// console.log(num1++)

// console.log(0 == undefined) [value (0) or (undefined) change or null ke alava sab ke sath false]
// console.log(1 == undefined)    [value=1/undefined = false ]


// console.log(0 == null);   [value = 0/null =false]
// console.log(0 == null)            ^
// console.log(1 == null) \
// console.log(null >= 0     )
 
// console.log(null == null) [value=null/null=true]
// console.log(null === null)   [value=null/type=objet=true]
// [null object nahi hai, lekin backward compatibility ki wajah se aisa hi raha.]
 
// console.log(undefined == undefined)  ^
// console.log(undefined == undefined)  ^
// console.log(undefined == undefined)  [value = undefined/value undefined]
// console.log(undefined === undefined) [value = undefined/type undefined]

// console.log(1 || 1)
// console.log(1 || 0) = [agar left side me truthy value hoti hai to usse hi return kar dega // or falsy value hoti hai to right me jo value hoti hai vo show karta hai //]
// console.log(0 || 1) 
// console.log(0 || 0)

//  let  Name = "kunal" (नया और बेहतर तरीका इसे update कर सकते हैं, लेकिन दोबारा declare नहीं इसका scope block level होता है)
//  var  age = "18"     (पुराना तरीका है variable बनाने का इसे दोबारा declare और update दोनों कर सकते हैं इसका scope function level होता है)
//  const city = "jaipur" (value fix (constant) रहती है न update, न re-declare कर सकते है block level scope)



//  Keyword	     Re-declare	  Update	    Scope            Hoisting
// var	             ✅	       ✅	    globle             undifined
// let	             ❌	       ✅	    Block              error
// const	         ❌	       ❌	    block              error

 
     
    // Name = "avinash"   
    // age = "21"
      
    // redecler
    // Name = "kunal"   
    // age = "18"
    // city = "jaipur"

//  console.log( Name ,age ,city)  

 
      
    //   Condition vs Loop (Simple Table)
//    Condition	                      Loop
// Decision ke liye	      ||      Repeat karne ke liye
// if, else, switch	for,  ||      while, do-while
// Ek ya limited baar     ||	  Baar-baar run hota hai
//    True/False check    ||      Counter ya condition ke sath repeat
 

              

                //   type
// Condition                      loop
// if                              for                                                                  
// if-else                         do-while
// else-if                         while     
// switch



//  let students = 19 ;

// if (students === 50) {
//     console.log("class start");
// }
// else if (students === 25) {
//     console.log("class start");
// }
// else if (students === 20) {
//     console.log("class start");
// }
// else {    ("class off");
// }



                //  loop in java
//      for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }



                                   //   difference in loops
                                       
// Point	                     for loop	                while loop	                                do-while loop
// Condition cheak               Pehle	                   Pehle	                                       Baad me
// Minimum run              	0 baar	                      0 baar	                                    1 baar
// Use kab kare	              Fixed times                   Condition based   	                   	     At least once
// Syntax short	                ✅	                         ❌                                             Medium
// Common use                Counting               	     Input check	                                 Menu / retry
  

// for (let i = 2; i <= 10; i += 2) {
//     console.log(i);
// }

// for (let i = 1; i <= 50;) {
    // console.log(i+2);
// }
    
// for (let i = 0; i <=20 ; i++) {
    // console.log(i*2);
// }

 

// for (let k = 2; k <=100 ; k++ )
//    console.log(k)




// while loop 
// add(5, 3);
// function add(a, b) {
    // console.log(a + b);
// }

