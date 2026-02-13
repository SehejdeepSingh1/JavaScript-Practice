const arr = [0, 1, 2, 3, 4, 5]
const heros = ["shaktiman", "naagraj"]

const newarr = new Array(1, 2, 3, 4)
console.log(arr[1]);

// Array methods

arr.push(6)
arr.push(7)
arr.pop()

arr.unshift(9)
arr.shift()

console.log(arr.includes(9));
console.log(arr.indexOf(3));

const newArr = arr.join()

console.log(arr);
console.log( newArr);


// slice, splice

console.log("A ", arr);

const myn1 = arr.slice(1, 3)

console.log(myn1);
console.log("B ", arr);


const myn2 = arr.splice(1, 3)
console.log("C ", arr);

console.log(myn2);


const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)

// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros);

const all_new_heros = [...marvel_heros, ...dc_heros]

// console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);
