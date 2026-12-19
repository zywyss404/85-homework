// 1)მოცემულია:

// let prices = [25, 40, 15, 80, 100, 35];

// .map()-ის გამოყენებით შექმენი ახალი სია, სადაც თითოეული ფასი 20-ით გაზრდილი იქნება.

// შედეგი:

// [45, 60, 35, 100, 120, 55]
// 1
// let prices = [25, 40, 15, 80, 100, 35];
// let prricetwo = prices.map((item)=>{
//     return item  + 20
// })
// console.log(prricetwo)
// 2
// let scores = [45, 72, 91, 38, 64, 87];

// .map()-ით შექმენი ახალი სია.

// თუ ქულა 50-ზე ნაკლებია → დაამატე 10
// სხვა შემთხვევაში → ქულა დატოვე უცვლელი

// შედეგი უნდა იყოს:

// [55, 72, 91, 48, 64, 87]
// let scores = [45, 72, 91, 38, 64, 87];

// let newscore = scores.map((item) => {
//     if (item < 50) {
//         return item + 10
//     } else {
//         return item
//     }
// })

// console.log(newscore)

// // 3
// let names = ["nika", "ana", "gio", "mariam", "luka"];

// .map()-ით შექმენი ახალი სია, სადაც ყველა სახელი იქნება დიდი ასოებით.

// ["NIKA", "ANA", "GIO", "MARIAM", "LUKA"]
// let names = ["nika", "ana", "gio", "mariam", "luka"];
// let newname = names.map(item => names.toUpperCase()) 
// console.log(newname)
// 4
// let numbers = [2, 5, 7, 10, 12];

// .map()-ის გამოყენებით შექმენი ახალი სია, სადაც თითოეული რიცხვი თავის თავზე იქნება გამრავლებული.

// let numbers = [2, 5, 7, 10, 12]
// let newnumbers = numbers.map((number)=>{
//     return number * number
    
// })
// console.log(newnumbers)
// 5
// let numbers = [12, 7, 20, 15, 8, 31, 44];
// numbers.forEach((item)=>{
//     if(item % 2 ===0){
//         return item
//     }
// })
// // .forEach()-ის გამოყენებით დაბეჭდე მხოლოდ ლუწი რიცხვები.
// // 6
// let prices = [100, 250, 80, 450, 120];

// .forEach()-ით თითოეული ფასი დაბეჭდე შემდეგ ფორმატში:

// Product price: 100
// Product price: 250
// ...

// let prices = [100, 250, 80, 450, 120];
// prices.forEach((price)=>{
//     console.log(`Product price:${price}`)
// })

// let scores = [95, 67, 42, 81, 55, 30];

// .forEach()-ით თითოეულ ქულაზე დაბეჭდე:

// 95 - Excellent
// 67 - Good
// 42 - Failed

// წესი შენ თვითონ განსაზღვრე, მაგალითად:

// 80+ → Excellent
// 60–79 → Good
// 50–59 → Average
// 50-ზე ნაკლები → Failed


// let scores = [95, 67, 42, 81, 55, 30];
// scores.forEach((qula)=>{
//     if(qula >= 80){
//         console.log("excelent")
//     }else if(qula >=60){
//         console.log("good")
//     }else if(qula >= 50){
//         console.log("avarage")
//     }else if(qula < 50){
//         console.log("failed")
//     }
// })
// // let prices = [100, 200, 350, 80, 500];

// პირველ ეტაპზე .map()-ით თითოეულ ფასს დაუმატე 50.

// შემდეგ მიღებული ახალი სია .forEach()-ით დაბეჭდე.

// მაგალითად:

// New price: 150
// New price: 250
// New price: 400
// ...
// let prices = [100, 200, 350, 80, 500];
// let newprices = prices.map((price)=>{
//     return price + 50
// })

// newprices.forEach(() =>{
//     console.log(`New price: ${newprices}`)
// })

// let scores = [45, 60, 72, 38, 90];
// პირველი ეტაპი — .map()

// თუ ქულა 50-ზე ნაკლებია, დაუმატე 15.

// თუ 50 ან მეტია, დაუტოვე უცვლელი.

// მეორე ეტაპი — .forEach()

// დაბეჭდე:

// Score: 60
// Score: 60
// Score: 72
// Score: 53
// Score: 90

// let scores = [45, 60, 72, 38, 90]


// let newscore = scores.map((item) => {
//     if (item < 50) {
//         return item + 15
//     } else {
//         return item
//     }
// })


// newscore.forEach((item) => {
//     console.log(`Score: ${item}`)
// })

// let names = ["nika", "ana", "gio", "mariam", "luka"];

// .map()-ით ყველა სახელი გადაიყვანე uppercase-ში.

// შემდეგ .forEach()-ით დაბეჭდე:

// Student: NIKA
// Student: ANA
// Student: GIO
// ...
// let names = ["nika", "ana", "gio", "mariam", "luka"]


// let uppername = names.map((name) => {
//     return name.toUpperCase()
// })


// uppername.forEach((name) => {
//     console.log(`Student: ${name}`)
// })

// let numbers = [12, 5, 20, 7, 30, 11, 8];

// შეასრულე:

// 1. .map()

// თუ რიცხვი ლუწია → გაამრავლე 2-ზე
// თუ კენტია → გაამრავლე 3-ზე

// 2. .forEach()

// დაბეჭდე მიღებული თითოეული რიცხვი:

// Result: ...

// let numbers = [12, 5, 20, 7, 30, 11, 8]
// let newnumber = numbers.map((number)=>{
//     if(number % 2 === 0){
//         return number * 2
//     }else if(number % 2 ===1){
//         return number * 3
//     }
// })

// newnumber.forEach((number)=>{
//     console.log(`result ${number}`)
// })

// let prices = [120, 450, 80, 300, 50, 700];

// .map()-ით:

// თუ ფასი 100-ზე ნაკლებია → დაუმატე 20
// თუ ფასი 100-დან 500-მდეა → დაუმატე 50
// თუ ფასი 500-ზე მეტია → დაუმატე 100

// შემდეგ .forEach()-ით დაბეჭდე:

// Old price → New price

// მაგალითად:

// 120 → 170
// 450 → 500
// 80 → 100

// let prices = [120, 450, 80, 300, 50, 700]
// let newprices = prices.map((price)=>{
//     if(price < 100){
//         return price + 20
//     }else if(price > 100 && price<500){
//         return price + 50
//     }else if(price > 500){
//         return price + 100
//     }
// })
// prices.forEach((price)=>{
//     console.log()
// })