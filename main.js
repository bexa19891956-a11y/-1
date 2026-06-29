const colors = ["red", "green", "blue"];
colors.push("yellow");
console.log(colors);
colors.unshift("purple");
console.log(colors); 
const lastColor = colors.pop();
console.log(lastColor);
console.log(colors);



function findItem(arr, item) {
  const index = arr.indexOf(item);
  
  if (index !== -1) {
    return index;
  } else {
    return "Элемент не найден";
  }
}
const fruits = ["apple", "banana", "orange"];
console.log(findItem(fruits, "banana"));
console.log(findItem(fruits, "kiwi")); 




const numbers = [4, 8, 15, 16, 23];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log(sum);