
// splice
let arr =[ "i","go","home"]
delete arr[1];
 arr.splice(1,0,"went ","to");
 arr.push("yesterday");
 arr.unshift("romiz")
 console.log(arr);

let arr2=["you","come","school"]
arr2.splice(1,0,"have","to")
arr2.pop("")
arr2.shift("")
arr2.unshift("ali")
arr2.push("to school  today")
console.log(arr2);  
// slice
let myslice=["apple","banana","mango","orange"]
console.log(myslice);
let newarray=myslice.slice(1,3)
console.log(newarray);
// splice
let mysplice=["apple","banana","mango","orange"]
console.log(mysplice);
mysplice.splice(1,0,"grapes","kiwi")
console.log(mysplice);
// sort
let mysort=[15,3,8,1,6]
console.log(mysort);
mysort.sort()
let srt=mysort.sort((a,b)=>a-b)
console.log(srt);
console.log(mysort);
mysort.reverse()
console.log(mysort);
// concat
let arr4=["hello","world","javascript"]
console.log(arr4);
let arr5=["is","great"]
console.log(arr5);
let arr6=arr4.concat(arr5)
console.log(arr6);
// join and toString
let arr7=["a","b","c","d","e"]
console.log(arr7);
let joined=arr7.join("")
console.log(joined);

let arr8=["x","y","z"]
console.log(arr8);
let toString=arr8.toString()
console.log(toString);


// split to join

let mystring="https://javascript.info/"
console.log(mystring.split("/").join("/"));

let mysplit="apple,banana,mango,orange"
console.log(mysplit.split(","));
// forEach
let fordata=["my","name","is","irfan"]
fordata.forEach((item)=>{
    console.log(item);  
})
let numbers=[1,2,3,4,5]
let sum=100;  
numbers.forEach((num)=>{
    sum+=num;
})
console.log(sum);
// map
let mapdata=["1","2","3","4","5"]
mapdata.map((item)=>{
    console.log(Number(item)+10);
})