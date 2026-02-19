//for (let k = 2; k <=100 ; k++ )
//    console.log(k)


// for (let k = 2; k <=50 ; k++ ) //even number
// if (
//    k % 2 === 0)
// console.log(k)
//  for (let k = 2; k <= 10; k++)  //odd number
//     if(
//         k % 2==1
//     )
//     console.log(k)
 


                             // function in java
//    function sum (a,b ){
//     // console.log(a+b)
// 
//    }
//    console.log sum(22,24)
                    //   Parameters
// function multipaly(a,b,c){

//     console.log(a*b*c)
// }
// multipaly(2,4,9)     /Arguments/

// function divide(a,b){
//   console.log(a/b)
// }
    //    function invoction/call
// divide(150,5)



// const kunal = function (a,b,){
//     console.log(a+b)
// }
// kunal(10,20)
//  function divide(a,b){ 
//     // console.log(a/b)
//     return (a/b)
// }
//     //    function invoction/call
//  let kunal = divide(150,5)
//  console.log(kunal)



// const person = {
//   name: "motu",
//   greet: () => {
//     return motu;
//   }
// }; console.log(this.person)
                                    


// let kunal=function(a,b){
// return a+b;
// }
// console.log(kunal)




// const third = (a, b) =>  a/b;
//   var mohan = third  (22,2)
// console.log(mohan)




// let yash = (a, b) =>  a+b;
// var ravi = yash (36,12)
// console.log(ravi)


// var double = (a, b) =>  a*b;
// console.log(double(3,12))


// console.log(typefunction)


// let arr1 = [ 1,2,3,4]
// let new1=arr1.push(7)          // [ *push add element in array last* return a new array length ]
// console.log(new1)

// console.log(arr1)



// let arr1= [ 1,2,3,4,5]
// let new1=arr1.pop()
// console.log(new1)            //[ *use push to remove last element in array* retuen a value he poped out  ]
// console.log(arr1)


// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// let rahul = fruits.shift()
// console.log(rahul)                                   //   [ *use shift to remove first element in array* return shifted element ]
// console.log( fruits)


// const list = ["ravi", "raj", "mohan", "akki"];
//  let kunal = list.unshift("kunal");             //[ *use unshift to add a element in starting in array* return a new array length ]
//  console.log(kunal)
//  console.log(list)


// const showroom = ["car", "bike", "scooty", "pikup"];
// let addinginlast =  showroom [showroom.length] = "truck";
// //                                                              [ *add a new element in array last* ]
// console.log(addinginlast)
//  console.log(showroom)






// const choose = ["king", "queen", "prince", "prime"];
//    let kunal = delete choose[1];
                                       //      [ delete a array element but show empty hole not a proper way]
// console.log(kunal)
// console.log(choose)

// let arr = [1, 2, 3,4,5,6];
//   let kunal = arr.splice(1,2,"a","b");
//                                        [change in orginal array an add element / remove element]
//   console.log(kunal)
// console.log(arr); 


// let arr = [1, 2, 3,4,5,6];
//   let kunal = arr.slice(1,3);
///                               [does'not change orignal arrray / return a new array]
//   console.log(kunal)
// console.log(arr); 





// const arr1 = ["Cecilie", "Lone"];
// const arr2 = ["Emil", "Tobias", "Linus"];
// const arr3 = ["Robin", "Morgan"];                     [ multipal array marge and seprat ]
// const myChildren = arr1.concat(arr2, arr3);
// console.log(myChildren )


// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.copyWithin(2, 0);

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
//            fruits.copyWithin(1, 0);
//   console.log(fruits)
 

//  const arr1 =[1,2,3,4,5,]            //*[index number]
//  console.log(arr1.indexOf(4))


// const arr1 =[1,2,3,4,5,]
// console.log(arr1.indexOf(2))        //*[element find]

  


//  let arr1=[1,2,3]
//  let arr2=[4,5,6]
//  let arr3=[9,8,7]
//  let arr4=arr1.concat(arr2,arr3);
// //  arr4.sort((a,b)=>a-b);                 [Ascending]
//  console.log(arr4)

 
//  let arr1=[1,2,3]
//  let arr2=[4,5,6]
//  let arr3=[9,8,7]
//  let arr4=arr1.concat(arr2,arr3);   
// arr4.sort((a,b)=>b-a);                 //[Descending]
//  console.log(arr4)


// const vikash =["kunal","vikash","bro", "amit"];
// vikash.sort((a, b) => a.localeCompare(b));       [alag function use hota hai sort karne ke liye ]
// console.log(vikash)




// const jaipur = ["vikash", "kunal", "amit"];
// console.log(jaipur.join("    "));                   [separator/array to string]




// const arr = ["a", "b", "c"];
//                                 [join() = function// = string ]
// console.log(typeof arr.join);



// const kunal = [ "arvind","rahul","kunal","arvind"];
//                                                     //  [ find multipal item in index// not found an element retuen (-1) ]
// console.log(kunal.lastIndexOf("arvind"));




  
// const kunal = [1,2,3,4]
//                               [same value in array elements ]
//   console.log(kunal.fill(2))


// const java =[2,3,4,5,6]
//                         [finde indexlast index number]
// console.log(java.findLastIndex(x => x == 6));


// const java = [1,2,[3,4,],5];
//                               [multiplay array in one array sepret ]
// console.log(java.flat());  


// let arr1 = Array.of(1,"true","kunal","a");
//   console.log(arr1)

// const arr2 =Array.of("kunal","rahul",1,"harshit","arvind")
// console.log(arr2)


// let numbers = [1, 2, 3, 4,6];
// let result = numbers.map(num => num * 2);

// console.log(result); // [2, 4, 6, 8]


// const kunal = [1,2,3,4,5]
// console.log(kunal.map(a => a + 2  ))


//  let arr1 = [10, 20, 30, 40];
// let result = arr1.map(a => a - 5);

// console.log(result); 



//  let arr2 = [10, 20, 30, 40];
// let result = arr2.map(a => a / 5);

// console.log(result); 

// [ map() method एक array के हर element पर function apply करता है और एक नया array return करता है ]
//        [ जिसमें transformed (badle hue) elements होते हैं।           ]

//  let arr2 = [10, 20, 30, 40];
// let result = arr2.map(a => a * 5);

// console.log(result); 
  




// let arr1 = [1,2,3,4,5,6]
// let newarr = []
// arr1.forEach((value,index)=>{                       //[does not change original array, work with array only ]
//     console.log("value;",value , "index;", index)
    
//     newarr.push(value+2)
    
    
// })
// console.log(arr1)
// console.log(newarr)





// const numbers = [5, 10, 15, 20];

// const filtered = numbers.filter((element, index, array) => {
//   return element > 9;
// });

// console.log(filtered); 
// console.log(numbers)

// [filter() method एक array के हर element पर एक callback function लागू करता है और एक नया array return करता है]
// [ जिसमें केवल वही elements होंगे जो callback function की condition को satisfy करते हैं।   ]


// const filtred = [2,3,4,6,7,8,9,11,12,]
// const arr1 = filtred.filter((element,index,array)   => {

//     return element > 10;
// })

// console.log(arr1)

// let kunal = [1,2,3,4,5,6]
// let evennum =kunal.filter((num)=>{
     
//     return  num % 2 === 1 ;


// })

// console.log(evennum)





// let arr = [10, 25, 5, 40];

// let max = arr.reduce((a, b) => a > b ? a : b);

// console.log(max); // 40




//  const arr1 = [1,2,3,4,5,6,7,8]
//  let kunal = arr1.reduce((total, num) => total + num, 0);

//  console.log(kunal)


// const arr1 = [1,2,-3,-4,-5,6]

// let count = 0;
// for (
// let i = 0; i < arr1.length; i++){
   
//        if(arr1[i] < 0 ){
//           count = count +1 ; 

// return count
//        }
//    return -1
// }

// console.log(count)

// const arr1 = [1, 2, -3, -4, -5, 6];

// let count = 0;

// for (let i = 0; i < arr1.length; i++) {
//   if (arr1[i] < 0) {
//     count = count + 1;
    
//   }
//  return count ;
// }

// console.log(count); 


// const arr1 = [1,2,-3,-4,-5,6]


// function countNegative(arr1) {
//   let count = 0;

//   for (let num of arr1) {
//     if (num < 0) count++;
//   }

//   return count;
// }

// console.log(countNegative(arr1));



// let arr1 = [1,2,3,-3,-5,-1,5]
//   let kunal = arr1.indexOf(3)     // [find element to index number ]
// console.log(kunal)


// let arr1 = [1,2,3,4,5,]

// arr1.reduce(acc,curr)=> {
// return acc+curr;
// }
// console.log(arr1)




                  //string in js

//   let kunal = "ankit"  
//  var newarr = kunal.at(2)     //[ *findindex in string* ]
//   console.log(newarr)        


// let text = "HELLO WORLD";
// let char = text.charAt(0);    //[*find specified index*]
// console.log(char)




// let newone = "kunal"

// var newmethod = newone.length    //[ *string length check* ]

// console.log(newmethod)


// let kunal = "rahul"
// let kunalone = kunal.slice(4,5)       //    [*remove string items*]

// console.log(kunalone)


// let kunal = "vikash"
// let kunaltwo = kunal.substring(1,4)            //  [*remove element in string but different parameters(start index / end index no.)*]
// console.log(kunaltwo)
// console.log(kunal)



// let vikas = "kunal"
// let last = "rahul"                    //[  *merge two string in one*  ]
// console.log(vikas.concat(last))

// let ankit = "ravi"
// let kunaltree = ankit.repeat(5)              //[*repeat string elements*]

//  console.log(kunaltree)               


// let kunal = "ravi"
//  let kunalfour  = kunal.split("")           //[ *convert a string in array * ]
                                     
//  console.log(kunalfour)               


// let kunal = "              hello world    "
//  let kunalto =   kunal.trim(kunal.length);
// //  kunal.length                                [*remove whitespace from both side*]
// // console.log(kunalfive)
// console.log(kunalto)




// let kunal = "HELLO WORLD"
// let kunalsix = kunal.toLocaleLowerCase()      // [*convert in string to small letter*]

// console.log(kunalsix)





// let kunal = "hello world"
// let kunalsix =kunal.toLocaleUpperCase()       [*convertstring in capital letter*]

// console.log(kunalsix)





// let kunal = "hello world"
// let kunalsix =kunal.toUpperCase()           //[*capital*]
                                              
// console.log(kunalsix)




// let kunal = "HELLO WORLD"
// let kunalsix =kunal.toLowerCase()         //[*small*]

// console.log(kunalsix)



// let text = "Hello world!22";
// let result = text.isWellFormed();                 //[**]
// console.log(result)


// let str = "Apple";
// let part = str.substr(1,3);                        //[*remeove string latters but diffrent parameters(start index / end charter length no.)*]
// console.log(part)


// let text = "HELLO WORLD";
// let char = text.charCodeAt(2);               //  [**]
//  console.log(char)



// let kunal = "java script are simple but hard"

// let kunalchange = kunal.replace("hard" , "easy" )      //[*replace string item*]
//  console.log(kunalchange)



//    let kunal = "22"
//console.log(kunal.padStart(6,4))
                  
//[*JavaScript में padStart() एक string method है, जो string की शुरुआत (start) में characters जोड़ने के लिए इस्तेमाल होता है,*]


// let kunal = "ku"
// console.log(kunal.padEnd(5,"nal"))

//[*JavaScript में padend() एक string method है, जो string की शुरुआत (end) में characters जोड़ने के लिए इस्तेमाल होता है,*]




//                                             //Object

// let data = [
// {
//    fulname : "kunal verma",            //[✅ Unordered होता है (क्रम मायने नहीं रखता)
                                         //     ✅ Dynamic होता है (कभी भी बदल सकते हैं)
                                         //  ✅ Properties add / update / delete कर सकते हैं]
//    age     : 20,
//    iseligibal : true,
                                      //  * [1. Shallow Copy (ऊपरी कॉपी)
                                    //   👉 सिर्फ first level (top level) copy होता है
                                     //  👉 nested object/array same reference share करते हैं *  
// },


// {
//    fulname : "prem",
//    age     : 21,                   * 2. Deep Copy (पूरी कॉपी)

                                        //👉 पूरा object + nested object भी copy
                                        //👉 memory अलग होती है
                                        //👉 original change नहीं होता  *
//    iseligibal : true,

// },



// {
//    fulname : "ravi",
//    age     : 22,
//    iseligibal : true,

// },
// ]

// console.log(data)
//console.log(data.at(1).fulname)
// console.log(data[1].fulname)



// let obj1 = {
//    fulname : "ravi",
//    age     : 22,
//    iseligibal : true,              //  *[practice]

// }

// let obj2 = obj1;

// obj1.fulname.kunal




// let kunal = {

// fname : "kunal verma",
// age   :  19,
// itisavoter : true

// }
// kunal.age = 20
// kunal.city = "jaipur"
// console.log(kunal.city)
// kunal.fname = "mahar"
// console.log(kunal.fname)


// let obj1 = {
//   name: "Rahul",
//   address: { city: "Delhi" }
// };
// obj1.address.city = "JAIPUR"
// let obj2 = structuredClone(obj1);                              // [*deep copy* bestb way$]  

// obj2.address.city = "Mumbai";

// console.log(obj1.address.city); // Delhi ✅





// let kunal = {
// fname   :  "kunal",
// lname   :   "verma",
// address : { city : "jaipur"}
// }
// kunal.address.city="delhi"
// kunal.address.city="mumbai"

// // let kunal2 = {...kunal}                          //[*{...obj1 spread oprter ussing copy object and array*}
// // console.log(kunal)
// console.log(kunal2)


// let kunal20 = kunal

// console.log(kunal20)
// console.log(kunal)

// let rahul = Object.assign({} , kunal)                            //[*object.assign({},object name and copy)*]

// console.log(rahul)

// let kunal200  = JSON.parse(JSON.stringify(kunal));
// let kunal12  = JSON.parse(JSON.stringify(kunal));           //[*JSON.parse(JSON.stringify(obj))* copy object in js]

// console.log(kunal200)
// console.log(kunal12)


// let arrr2 =["kunal"]
// let vikash = arrr2.reverse()
// console.log(vikash)
// // console.log(arr2)





//                        //date object
// let date = new Date ()
// console.log(date.getDay())                   [*prebulit method*]
// console.log(date.getDate())
// console.log(date.getHours())
// console.log(date.getFullYear())




//                        //math object

//  console.log(Math.PI)                           
//  console.log(Math.SQRT2)
//  console.log(Math.max(2,3,4,5,6,7,8,9,89,))
//  console.log(Math.min(12,3,4,5,6,67,8,9,))


// console.log(Math.floor(67.40))
// console.log(Math.floor(123456*2))
// console.log(Math.ceil(2.1))
// console.log(Math.round(2.5))

// console.log(Math.trunc(4.1));                   // 4


// console.log(Math.abs(-6)); 
// console.log(Math.sqrt(25));                   //[*squre*]





// console.log(Math.ab(-29));

// console.log(Math.floor(rondom*1000000))



                            //prebulit method

// setTimeout(() => {
//     console.log("kunal vs karina");
    
// }, 6000);



// setInterval(() => {
//     console.log ("kunal verma")
// },5000);



let school = new Promise((resolve,reject)=>{

let students = 25

if (students>30) {
    resolve("school on")
}


else{
    reject("school off")
}

})
school.then(()=>{console.log("go school");
})

.catch(()=>{console.log("no class today ");
})
































































