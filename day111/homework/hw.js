// let student = {
//     name: "Giorgi",
//     math: 85,
//     english: 92,
//     physics: 74,
//     chemistry: 88,
//     history: 60
// };

// მოთხოვნები:
// 1. for...in-ის გამოყენებით დაბეჭდე ყველა გასაღები და შესაბამისი მნიშვნელობა.
// 2. დაითვალე, რამდენ საგანში მიიღო მოსწავლემ 80 ან მეტი ქულა.
// 3. იპოვე ყველა საგნის ქულების ჯამი.
// 4. იპოვე ყველაზე დაბალი ქულა და დაბეჭდე მისი შესაბამისი საგნის სახელი.
// 5. დაითვალე, რამდენ საგანში მიიღო მოსწავლემ 70-ზე ნაკლები ქულა.
// let student = {
//     name: "Giorgi",
//     math: 85,
//     english: 92,
//     physics: 74,
//     chemistry: 88,
//     history: 60
// };
// let didiqulebi = 0
// let sum = 1
// let min = student.math
// let count = 0
// for(let i in student){
//    console.log(i,student[i])
//     if(i === "name"){
//     continue
//    }
//    if(student[i] >= 80){
//     didiqulebi+=1
//    }
//    sum +=student[i] 
//    if(min > student[i]){
//     min = student[i]
//    }
//    if(student[i] == min){
//     console.log(i)
//    }
//    if(student[i] < 70){
//     count+=1
//    }
// }
// console.log(count)
// console.log(min)
// console.log(sum)
// console.log(didiqulebi)



// მოთხოვნები:
// 1. დაბეჭდე ყველა პროდუქტის სახელი და ფასი.
// 2. დაითვალე, რამდენი პროდუქტი ღირს 500 ლარზე მეტი.
// 3. იპოვე ყველა პროდუქტის საერთო ღირებულება.
// 4. იპოვე ყველაზე ძვირადღირებული პროდუქტი და მისი ფასი.
// 5. შექმენი ახალი ცარიელი ობიექტი expensiveProducts და for...in-ის გამოყენებით დაამატე მასში მხოლოდ ის პროდუქტები, რომელთა ფასიც 500 ლარზე მეტია.

// let products = {
//     laptop: 2500,
//     phone: 1800,
//     headphones: 250,
//     keyboard: 150,
//     monitor: 900,
//     mouse: 80
// };

// let count = 0
// let sum = 0
// let yvelaze_dzviriani_produqti = 0
// let expensiveProducts = {}
// for(let i in products){
//     console.log(i,products[i])
//     if(products[i] > 500){
//         count+=1
//         expensiveProducts[i] = products[i]
//     }
//     sum += products[i]
//     if(yvelaze_dzviriani_produqti < products[i]){
//         yvelaze_dzviriani_produqti = products[i]
//     }
    
// }
// console.log(expensiveProducts)
// console.log(yvelaze_dzviriani_produqti)


// მოთხოვნები:
// 1. დაბეჭდე ყველა გასაღები და მნიშვნელობა.
// 2. დაითვალე, რამდენი მნიშვნელობაა ტიპით number.
// 3. დაითვალე, რამდენი გასაღების სახელი შეიცავს 5-ზე მეტ სიმბოლოს.
// 4. შექმენი ახალი ობიექტი numericInfo, რომელშიც მხოლოდ რიცხვითი მნიშვნელობები მოხვდება.
// იპოვე ყველა რიცხვითი მნიშვნელობის ჯამი.
// let user = {
//     username: "Goga123",
//     age: 19,
//     city: "Tbilisi",
//     score: 450,
//     active: true,
//     gamesPlayed: 35
// };
// let numericInfo = {}
// let sum = 0
// let countsimbol = 0
// let countnumber = 0
// for(let i in user){
//     console.log(i,user[i])
//     if(user[i] >1){
//         sum+=1
//         numericInfo[i] = user[i]
//         countnumber += user[i]
//     }
//     if(user.lenght > 5){
//         countsimbol =+1 
//     }
    
// }
// console.log(countnumber)
// console.log(numericInfo)
// console.log(sum)
// let exam = {
//     Nika: 95,
//     Ana: 68,
//     Giorgi: 82,
//     Mariam: 45,
//     Luka: 73,
//     Saba: 30,
//     Elene: 88
// };

// მოთხოვნები:
// 1. for...in-ის გამოყენებით დაბეჭდე თითოეული მოსწავლის სახელი და ქულა.
// 2. თუ მოსწავლის ქულა 70 ან მეტია, დაბეჭდე "ჩააბარა", სხვა შემთხვევაში — "ვერ ჩააბარა".
// 3. დაითვალე ჩაბარებული და ვერჩაბარებული მოსწავლეების რაოდენობა.
// 4. იპოვე ყველაზე მაღალი ქულა და იმ მოსწავლის სახელი, რომელმაც ეს ქულა მიიღო.
// // 5. გამოთვალე ყველა მოსწავლის ქულების საშუალო არითმეტიკული.
// let exam = {
//     Nika: 95,
//     Ana: 68,
//     Giorgi: 82,
//     Mariam: 45,
//     Luka: 73,
//     Saba: 30,
//     Elene: 88
// };
// let chabarebuli  = 0
// let chawrili = 0
// let max = 0
// let sum = 0
// let moswavleebi = 0
// let kaimoswavle = ''

// for(let i in exam){
//     console.log(i,exam[i])

    
//     if(exam[i] >= 70){
//         console.log("ჩააბარა")
//         chabarebuli += 1
//     }else{
//         console.log("ვერ ჩააბარა")
//         chawrili +=1
//     }


    
//     if(max < exam[i]){
//         max = exam[i]
//     }

    
//     if(exam[i] === max){ 
//         kaimoswavle = i
//     }
//     sum += exam[i]
//     moswavleebi += 1
// }
// console.log(Math.floor(sum / moswavleebi))
// console.log(max)
// console.log(kaimoswavle)

// let student = {
//     math: 85,
//     english: 92,
//     physics: 67,
//     chemistry: 78,
//     history: 55,
//     biology: 90
// };

// მოთხოვნები:
// 1. Object.keys()-ის გამოყენებით მიიღე ყველა საგნის სახელი და შეინახე ცალკე მასივში.
// 2. Object.values()-ის გამოყენებით მიიღე ყველა ქულა და შეინახე სხვა მასივში.
// 3. დაბეჭდე საგნების რაოდენობა.
// 4. დაითვალე, რამდენ საგანში მიიღო მოსწავლემ 80 ან მეტი ქულა.
// 5. გამოთვალე ყველა ქულის ჯამი.
// 6. იპოვე ყველაზე მაღალი ქულა და დაბეჭდე შესაბამისი საგნის სახელიც.
// let student = {
//     math: 85,
//     english: 92,
//     physics: 67,
//     chemistry: 78,
//     history: 55,
//     biology: 90
// };


// let key = Object.keys(student)
// let value = Object.values(student)
// let sagani = ''
// let max = Math.max(...value) 
// console.log(key.length)


// let moreThan80 = 0
// let sum = 0

// for(let i of value) {
//     if(i > 80) {
//         moreThan80 += 1
//     }

//     sum += i
// }


// for(let st in student) {
//     if(max == student[st]) {
//         sagani = st
//     }
// }
// console.log(moreThan80)
// console.log(sum)
// console.log(sagani)
// console.log(max)

// მოთხოვნები:
// 1. მიიღე თანამშრომლების სახელების მასივი და ხელფასების მასივი.
// 2. დაბეჭდე თანამშრომლების საერთო რაოდენობა.
// 3. დაითვალე, რამდენი თანამშრომლის ხელფასია 3000 ლარზე მეტი.
// 4. გამოთვალე ხელფასების საშუალო არითმეტიკული.
// 5. იპოვე ყველაზე დაბალი ხელფასი.
// 6. იპოვე იმ თანამშრომლის სახელი, რომელსაც ყველაზე მაღალი ხელფასი აქვს.

// let employees = {
//     Nika: 2500,
//     Ana: 3200,
//     Luka: 1800,
//     Mariam: 4000,
//     Saba: 2200,
//     Elene: 3500
// };
// let key = Object.keys(employees)
// console.log(key.length)
// let value = Object.values(employees)
// let morethan3000 = 0
// let xelfasebisjami = 0
// let momxmareblisraodenoba = key.length
// let min = Math.min(...value)
// let max = Math.max(...value)
// let saxeli = ""
// for(let i of value){
//     if(i > 3000){
//         morethan3000+=1
//     }
//     xelfasebisjami+=i
// }
// for(let i in employees){
//     if(employees[i] === max){
//         saxeli = i
//     }
// }
// console.log(saxeli)
// console.log(max)
// console.log(min)
// console.log(Math.floor(xelfasebisjami / momxmareblisraodenoba))



// მოთხოვნები:
// 1. Object.keys()-ით მიიღე ყველა გასაღები.
// 2. Object.values()-ით მიიღე ყველა მნიშვნელობა.
// 3. დაითვალე, რამდენი გასაღების სახელი შეიცავს 5-ზე მეტ სიმბოლოს.
// 4. დაითვალე, რამდენი მნიშვნელობაა ტიპით number.
// 5. დაითვალე, რამდენი მნიშვნელობაა ტიპით boolean.
// 6. შექმენი ახალი ობიექტი numberInfo, რომელშიც მხოლოდ რიცხვითი მნიშვნელობები მოხვდება.

// let user = {
//     username: "Shadow123",
//     age: 21,
//     city: "Tbilisi",
//     score: 750,
//     active: true,
//     gamesPlayed: 45,
//     premium: false
// };


// let key = Object.keys(user)
// let value = Object.values(user)


// let xutzemetisimbolo = 0
// let number =0
// let boolean = 0


// for(let i of key){
//     if(i > 5){
//         xutzemetisimbolo += 1
//     }
// }

// for(let i of value) {
//     if(typeof (i) ==="number"){
//         number+=1
//     }
//     if(typeof (i) ==="boolean"){
//         boolean+=1

//     }
// }
// console.log(number)
// console.log(boolean)
// let company = {
//     marketing: 12000,
//     development: 35000,
//     design: 9000,
//     support: 7000,
//     sales: 18000,
//     research: 15000
// };

// მოთხოვნები:
// 1. მიიღე განყოფილებების სახელების მასივი და ბიუჯეტების მასივი.
// 2. გამოთვალე კომპანიის მთლიანი ბიუჯეტი.
// 3. დაითვალე, რამდენ განყოფილებას აქვს 15000 ლარი ან მეტი.
// 4. იპოვე ყველაზე დიდი ბიუჯეტის მქონე განყოფილება.
// 5. იპოვე ყველაზე პატარა ბიუჯეტის მქონე განყოფილება.
// let company = {
//     marketing: 12000,
//     development: 35000,
//     design: 9000,
//     support: 7000,
//     sales: 18000,
//     research: 15000
// };
// let keys = Object.keys(company)
// let value = Object.values(company)
// let budget = 0
// let sum = 0
// let max = Math.max(...value)
// let min = Math.min(...value)
// let big = ""
// let small = ""

// for(let i of value){
//     if(i >= 15000){
//         budget +=1
//     }

// }
// for(let i in company ){
//     if(company[i] == max){
//         big = i
//     }
//     if(company[i] == min){
//         small = i
//     }
// }
// console.log(big)
// console.log(small)
// console.log(budget)



