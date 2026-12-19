// const scores = [45, 82, 67, 100, 34, 91, 76, 58, 100, 23, 88, 64];


// შეასრულე შემდეგი მოქმედებები:
// 1. filter() — შექმენი ახალი მასივი, რომელშიც იქნება მხოლოდ 60-ზე მეტი ან ტოლი ქულები.
// 2. map() — თითოეულ ქულას დაუმატე 5 ქულა.
// 3. filter() — ახალი მასივიდან დატოვე მხოლოდ ის ქულები, რომლებიც 80-ზე მეტია.
// 4. reduce() — გამოთვალე საბოლოო მასივში დარჩენილი ქულების ჯამი.
// 5. findIndex() — იპოვე თავდაპირველ მასივში პირველი 100-ქულიანი შედეგის ინდექსი.
// 6. some() — შეამოწმე, არის თუ არა თავდაპირველ მასივში 30-ზე ნაკლები ქულა.
// 7. every() — შეამოწმე, არის თუ არა ყველა ქულა 20-ზე მეტი.
// 8. forEach() — დაბეჭდე თითოეული საბოლოო ქულა ცალკე ხაზზე.

// const scores = [45, 82, 67, 100, 34, 91, 76, 58, 100, 23, 88, 64];
// let newscore = scores.filter(item => item >= 60).map(i => i +5).filter(j =>j >= 80).reduce((acc,curr)=>{
//     return acc + curr
// } ,0)
// let index = i => i >= 100
// console.log(scores.findIndex(index))
// let somescore = scores.some(h =>{
//     if(h <= 30){
//         console.log(h) 
//     }
// })
// let everyscore = scores.every(f =>{
//     if(f > 20){
//         console.log(f)
//     }
// })
// scores.forEach(a =>{
//     console.log(a)
// })

// const prices = [120, 450, 80, 700, 250, 1200, 90, 550, 300, 1500, 60];


// 1. filter() — დატოვე მხოლოდ 200-ზე მეტი ფასები.
// 2. map() — თითოეულ ფასს გამოაკელი 50.
// 3. map() — მიღებული ფასებიდან შექმენი ახალი მასივი, რომელშიც თითოეული ფასი გაორმაგებული იქნება.
// 4. reduce() — გამოთვალე გაორმაგებული ფასების ჯამი.
// 5. findIndex() — იპოვე თავდაპირველ მასივში პირველი 500-ზე მეტი ფასი.
// 6. some() — შეამოწმე, არის თუ არა რომელიმე ფასი 1000-ზე მეტი.
// 7. every() — შეამოწმე, არის თუ არა ყველა ფასი 50-ზე მეტი.
// 8. forEach() — დაბეჭდე საბოლოო ფასები.
// const prices = [120, 450, 80, 700, 250, 1200, 90, 550, 300, 1500, 60];
// let newprice = prices.filter(item >= item  >200).map(h =>h - 50).map(i => i * 2).reduce((acc,curr)=>{
//     return acc + curr
// } ,0)
// let index = i => i > 500
// console.log(prices.findIndex(index))
// let somescore = prices.some(h =>{
//     if(h >1000){
//         console.log(h)
//     }
// })
// let everyscore = prices.every(d =>{
//     if(d > 50){
//         console.log(d)
//     }
// })
// prices.forEach(a =>{
//     console.log(a)
// })
// const numbers = [12, 7, 24, 9, 36, 15, 42, 5, 18, 27, 30, 11];


// 1. filter() — დატოვე მხოლოდ ლუწი რიცხვები.
// 2. map() — თითოეული რიცხვი გაამრავლე 3-ზე.
// 3. filter() — მიღებული მასივიდან დატოვე მხოლოდ 50-ზე მეტი რიცხვები.
// 4. reduce() — იპოვე დარჩენილი რიცხვების ჯამი.
// 5. findIndex() — იპოვე თავდაპირველ მასივში პირველი რიცხვის ინდექსი, რომელიც 20-ზე მეტია.
// 6. some() — შეამოწმე, არის თუ არა თავდაპირველ მასივში 40-ზე მეტი რიცხვი.
// 7. every() — შეამოწმე, არის თუ არა ყველა რიცხვი დადებითი.
// 8. forEach() — დაბეჭდე საბოლოო მასივის თითოეული რიცხვი.
const numbers = [12, 7, 24, 9, 36, 15, 42, 5, 18, 27, 30, 11]
let newnumber = numbers.filter(f => f % 2 === 0).map(s >= s * 3).filter(l >= l > 50).reduce((acc,curr)=>{
    return acc+ curr
},0)
let index = i => i > 20
console.log(numbers.findIndex(index))
let somenumber = numbers.some(p =>{
    if(p >40){
        console.log(p)
    }
})
let everyscore = numbers.every(k =>{
    if(k > 0){
        console.log(k)
    }
})

numbers.forEach(q =>{
    console.log(q)
})
