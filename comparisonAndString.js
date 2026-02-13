console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);

// +++++++++++++++++++++++++++++++++++++

const name = "sehej"
const repos = 50


console.log(`Hello my name is ${name} and my repo count is ${repos}`);

console.log(name.charAt(2));
console.log(name.indexOf('t'));

const newstr = name.substring(0, 4)
console.log(newstr);

const anotherstr = name.slice(-8, 4)
console.log(anotherstr);

const newstr1 = "   sehej    "
console.log(newstr1);
console.log(newstr1.trim());

const url = "https://sehej.com/sehej%20ciena"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))

console.log(name.split('-'));
