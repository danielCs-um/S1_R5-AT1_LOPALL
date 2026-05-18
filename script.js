let num
let tabu
do {
    num = Number(prompt(`Insira um numero`))
} while (isNaN(num) || num < 1);
for (let i = 1; i <= 10; i++){
   tabu = num*i
    alert(`${num}X${i}=${tabu}`)
  }
  