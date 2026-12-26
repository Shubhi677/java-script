const name = "shubhi"
const repoCount = 50

//console.log( name + repoCount + "value" ); //don't use this type . It is outdated . Now nobody writes the code in that manner

console.log(`My Name is ${name} and my total repo are ${repoCount}`);

const gameName = new String("shubhii-tyagi")

console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(5));
console.log(gameName.indexOf('u'));

const newString = gameName.substring(0, 4)
console.log(newString);
// substring m hum negative value nhi de skte hai

const anotherString = gameName.slice(-6, 4)
console.log(anotherString);
// slice m hum negative value de skte hai

const newStringOne = "     shubhi     "
console.log(newStringOne);
console.log(newStringOne.trim());


const url = "https://shubhi.com%20tyagi"
console.log(url.replace('%20' , '-'));

console.log(newStringOne.includes('shubhi'));
console.log(url.includes('https'));

console.log(gameName.split('-'));





