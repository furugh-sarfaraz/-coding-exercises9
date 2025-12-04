// تمرین 1
console.log("جواب تمرین 1")
let array1 = [1, 4, 7, 2, 9, 12]
let odds = []
for (let i = 0; i < array1.length; i++) {
  if (array1[i] % 2 !== 0) {
    odds.push(array1[i])
    array1.splice(i, 1)
    i--
  }}
console.log(" زوج‌ها:", array1)
console.log(" فردها:", odds)



// تمرین 2
console.log("")
console.log(" جواب تمرین 2")
let array2 = [5, 0, 2, 0, 8, 1]
let count = 0;
for (let i = 0; i < array2.length; i++) {
  if (array2[i] !== 0) {
    array2[count] = array2[i]
    count++
  }}
for (let i = count; i < array2.length; i++) {
  array2[i] = 0
}
console.log(" صفرها در انتها:", array2)



// تمرین 3
console.log("")
console.log(" جواب تمرین 3")
let array3 = [50, 1200, 300, 80, 1500, 500]
for (let i = 0; i < array3.length; i++) {
  if (array3[i] < 100) {
    array3.splice(i, 1)
    i--
  } else if (array3[i] > 1000) {
    array3[i] *= 0.8
  }}
let sum = 0
for (let p of array3) sum += p
console.log(" قیمت‌های جدید:", array3)
console.log("جمع قیمت‌ها:", sum)



// تمرین 4
console.log("")
console.log(" جواب تمرین 4")
let array4 = [10, 20, 10, 30, 20, 40]
let reversed = []
while (array4.length > 0) {
  reversed.push(array4.pop())
}
console.log(" معکوس شده:", reversed)



// تمرین 5
console.log("")
console.log("جواب تمرین 5")
let array5 = [10, 20, 10, 30, 20, 40]
let cleaned = []
for (let i = 0; i < array5.length; i++) {
  if (!cleaned.includes(array5[i])) {
    cleaned.push(array5[i])
  }}
console.log(" بدون تکراری‌ها:", cleaned)
