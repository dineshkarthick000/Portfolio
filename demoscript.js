// function ab()
// {
//     document.getElementById("here").style.fontSize = "120px";
//     const cre = document.createElement("p");
//     cre.textContent = "hello";
//     console.log(cre);
// };
// function changeimage(){
    
// }    
// let arr =[2,3,4];
// arr.unshift(5);
// console.log(arr);

// function greetuser(name,callback){
//     console.log("hello ",  {name});
//     callback();
// }
// greetuser("john",function(){
//     console.log("this is callback function...")
// }
// );
// let per ={
//     name:"dk",
//     age :25
// }
// console.log(per);
// per.add="kkp";
// console.log(per);
// delete per.age;
// console.log(per);
// let a = [1,2,3];
// let b = [4,5,6];
// let c = b.concat(a);
// console.log(c);
// let ss =[10,20,30,40,50];
// let sss = ss.slice(1);
// console.log(sss);
// let arra = [10,20,30,40,50,30];
// arra.splice(2,3);
// console.log(arra);
// let arrs = ["apple","banana","orange"];
// console.log(arrs.indexOf("banana"));
// for(let key in per)
// {
//     console.log(key,per[key]);
// }
// class person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     greet(){
//         console.log(`hello  my name is ${this.name} and i am ${this.age} years old.`);
//     }
// }
// let person1 =new  person("dinesh karthick" , 25 );
// person1.greet();
// class bankaccound{
//     #amount;
//     constructor(holdername,amount)
//     {
//         this.holdername = holdername;
//         this.#amount = amount;
//     }
//     getbalance(){
//         return this.#amount;
//     }
//     depositamount(amount)
//     {
//         this.#amount += amount;
//         console.log(`balance amount ${this.#amount}`);
//     }
// }
// let account = new bankaccound("john",1000);
// console.log(account.getbalance());
// account.depositamount(500);
// console.log(account.getbalance());
// // start
// let sampleArray = [7,2,2,3,1,2,4,5,3];
// sampleArray.sort();
// let single =[];
// let double = [];
// // 1 2 2 2 3 3 4 5 7
// for(let  i = 0 ; i < sampleArray.length ; i++)
// {
//     if(single.includes(sampleArray[i]))
//     {
//         double.push(single.pop());
//         double.push(sampleArray[i]);
//     }
//     else if(double.includes(sampleArray[i]))
//         {
//             double.push(sampleArray[i]);
//         }
//     else{
//         single.push(sampleArray[i]);
        
//     }
// }

// sampleArray = single.concat(double);
// console.log(sampleArray);
// // end

// setTimeout(() => console.log("hello after 2s"),2000);

// let count = 1;
// const inter = setInterval(()=>{
//     console.log("counter",count);
//     count++;
//     if(count>3){clearInterval(inter);}
// },2000);

// function alr(){
//     alert("window alret...");
// }
// function getvalue(){
//     let inputfiled = document.getElementById("in");
//     let val = inputfiled.value;
//     document.getElementById("value").innerText=`hello ${val}`;
//     console.log(val);
// }
// function locat(){
//     location.href = "www.w3schools.com/jsref/tryit.asp?filename=tryjsref_loc_href_set";

// }


// function colorfun(){
//     document.getElementById("stylecolor").style.color = "red";
//     document.getElementById("stylecolor").style.background = "yellow"
// }
// stylecolor.innerText ="dk";
// document.getElementById("stylecolor").style.color = "red";

function changeimagess(im){
    document.querySelector('.getimg').src=im;  
    
}
function empty(){
    document.querySelector('.getimg').src="";
}