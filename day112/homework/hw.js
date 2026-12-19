// let employees = [
//     { name: "Giorgi", salary: 2500, department: "IT" },
//     { name: "Nino", salary: 1800, department: "HR" },
//     { name: "David", salary: 3200, department: "IT" },
//     { name: "Maka", salary: 1500, department: "Sales" },
//     { name: "Saba", salary: 2800, department: "Sales" }
// ];

// 1. გამოიტანეთ ყველა თანამშრომლის სახელი და ხელფასი.
// 2. გამოიტანეთ მხოლოდ IT განყოფილების თანამშრომლები.
// 3. გამოიტანეთ იმ თანამშრომლების სახელები, რომელთა ხელფასი 2000-ზე მეტია.
// 4. დაითვალეთ, რამდენი თანამშრომელია Sales განყოფილებაში.
// 5. გამოთვალეთ ყველა თანამშრომლის ხელფასების ჯამი.

// 1
// employees.forEach(item => {
//     console.log(`User name: ${item.name}. User salary:${item.salary}`)
// })
// 
// let onlyIT = employees.filter(item => item.department == 'IT')

// console.log(onlyIT)

// 
// let moreThan2000 = employees.filter(item => item.salary > 2000).forEach(user => {
//     console.log(user.name)
// })

// 
// let salesEmployees = employees.filter(item => item.department == 'Sales').length
// console.log(salesEmployees)

// 
// let sumOfXelfas = employees.reduce((acc,curr) => {
//     return acc + curr.salary
// }, 0)

// console.log(sumOfXelfas)
// let books = [
//     { title: "Harry Potter", price: 35, pages: 320 },
//     { title: "The Hobbit", price: 28, pages: 280 },
//     { title: "Atomic Habits", price: 45, pages: 250 },
//     { title: "The Alchemist", price: 20, pages: 190 },
//     { title: "Clean Code", price: 55, pages: 450 }
// ];

// books.forEach(item =>{
//     console.log(item.title)
// })
// let moreThan30 = books.filter(item => item.price < 30)
// console.log(moreThan30)
// let gverdebi = books.filter(item => item.pages > 300)
// console.log(gverdebi)
// let morethan40 = books.filter(item => item.price > 40).length
// console.log(morethan40)
// let reducereduce = books.reduce((acc,curr)=>{
//     return acc + curr.price
// },0)
// let longBooks = books.filter(item => item.pages > 300)
// console.log(longBooks)



// // 1. გამოიტანეთ ყველა წიგნის სათაური.
// // 2. გამოიტანეთ იმ წიგნების სათაურები, რომელთა ფასი 30-ზე ნაკლებია.
// // 3. გამოიტანეთ იმ წიგნების სათაურები, რომელთა გვერდების რაოდენობა 300-ზე მეტია.
// // 4. დაითვალეთ, რამდენი წიგნია 40-ზე ძვირი.
// // 5. გამოთვალეთ ყველა წიგნის ფასების ჯამი.
// // 6. შექმენით ცარიელი მასივი longBooks და დაამატეთ წიგნები, რომლებსაც 300-ზე მეტი გვერდი აქვთ.

// let players = [
//     { name: "Sandro", sport: "Football", goals: 12 },
//     { name: "Elene", sport: "Tennis", goals: 8 },
//     { name: "Lasha", sport: "Football", goals: 19 },
//     { name: "Tako", sport: "Basketball", goals: 15 },
//     { name: "Data", sport: "Football", goals: 6 }
// ];
// players.forEach(item =>{
//     console.log(item.name,item.sport)
// })
// let onlyfootbalers = players.filter(item => item.sport == "Football").forEach(item =>{
//     console.log(item.name)
// })
// console.log(onlyfootbalers)
// let morethan10 = players.filter(item => item.goals > 10).forEach(item =>{
//     console.log(item.name)
// })
// let footbaler = players.filter(item => item.sport == "Football").length
// let golebissum = players.reduce((acc,curr)=>{
//     return acc +curr.goals
// },0)
// let topPlayers = players.filter(item => item.goals >=10)
// console.log(topPlayers)

// 1. გამოიტანეთ ყველა სპორტსმენის სახელი და სპორტის სახეობა.
// 2. გამოიტანეთ მხოლოდ ფეხბურთელების სახელები.
// 3. გამოიტანეთ იმ სპორტსმენების სახელები, რომლებსაც 10-ზე მეტი გოლი აქვთ.
// 4. დაითვალეთ, რამდენი სპორტსმენი თამაშობს ფეხბურთს.
// 5. გამოთვალეთ ყველა სპორტსმენის გოლების ჯამი.
// 6. შექმენით ცარიელი მასივი topPlayers და დაამატეთ მასში სპორტსმენები, რომლებსაც 10 ან მეტი გოლი აქვთ.

// let orders = [
//     { id: 101, customer: "Nika", total: 250, status: "delivered" },
//     { id: 102, customer: "Ana", total: 80, status: "pending" },
//     { id: 103, customer: "Gio", total: 420, status: "delivered" },
//     { id: 104, customer: "Mariam", total: 150, status: "cancelled" },
//     { id: 105, customer: "Luka", total: 310, status: "pending" }
// ];


// 1. გამოიტანეთ ყველა შეკვეთის ნომერი და მომხმარებლის სახელი.
// 2. გამოიტანეთ მხოლოდ დასრულებული (delivered) შეკვეთები.
// 3. გამოიტანეთ იმ შეკვეთების ნომრები, რომელთა ღირებულება 200-ზე მეტია.
// 4. დაითვალეთ, რამდენი შეკვეთაა pending სტატუსით.
// 5. გამოთვალეთ ყველა შეკვეთის საერთო ღირებულება.
// 6. შექმენით ცარიელი მასივი expensiveOrders და მასში დაამატეთ შეკვეთები, რომელთა ღირებულება 200-ზე მეტია და სტატუსი delivered არის.
// orders.forEach(item =>{
//     console.log(item.id)
//     console.log(item.customer)
// })
// let delivered = orders.filter(item => item.status == "delivered")
// let moreThan200 = orders.filter(item => item.total > 200)
// let pending = orders.filter(item => item.status === "pending").length
// let reduce = orders.reduce((acc,curr)=>{
//     return acc + curr.total
// })
// let expensiveOrders = orders.filter(item => item.total > 200 && item.status == "delivered")

// let products = [
//     { name: "Laptop", price: 2500, stock: 8, rating: 4.8 },
//     { name: "Mouse", price: 80, stock: 25, rating: 4.2 },
//     { name: "Keyboard", price: 180, stock: 12, rating: 4.7 },
//     { name: "Monitor", price: 900, stock: 0, rating: 4.9 },
//     { name: "Headphones", price: 350, stock: 15, rating: 4.6 },
//     { name: "Tablet", price: 1200, stock: 5, rating: 3.9 },
//     { name: "Webcam", price: 220, stock: 10, rating: 4.5 }
// ];


// // მოთხოვნები:
// // 1. filter()-ის გამოყენებით შექმენი ახალი სია, რომელშიც მოხვდებიან პროდუქტები, რომელთა ფასი 200-ზე მეტია, მარაგში მინიმუმ 5 ცალია და რეიტინგი 4.5 ან მეტია.
// // 2. მიღებულ სიაზე გამოიყენე forEach() და გამოიტანე თითოეული პროდუქტის სახელი, ფასი და რეიტინგი.
// // 3. თითოეული პროდუქტისთვის გამოიტანე შეტყობინება შემდეგი ფორმატით:
// // Laptop costs 2500 GEL, Rating: 4.8
// let filtered = products.filter(item => item.price > 200 && item.stock >=5 && item.rating >=4.5)
// filtered.forEach(item =>{
//     console.log(`leptop coast ${item.price}GEL, Rating${item.rating}`)
//     console.log(`mouse coast ${item.price}GEL, Rating${item.rating}`)
//     console.log(`Keyboard coast ${item.price}GEL, Rating${item.rating}`)
//     console.log(`monitor coast ${item.price}GEL, Rating${item.rating}`)
//     console.log(`headphones coast ${item.price}GEL, Rating${item.rating}`)
//     console.log(`tablet coast ${item.price}GEL, Rating${item.rating}`)
//     console.log(`webcam coast ${item.price}GEL, Rating${item.rating}`)
    
// })
// let products = [
//     { name: "Laptop", price: 2500, rating: 4.8 },
//     { name: "Mouse", price: 80, rating: 3.5 },
//     { name: "Keyboard", price: 180, rating: 4.6 },
//     { name: "Monitor", price: 900, rating: 4.2 },
//     { name: "Headphones", price: 350, rating: 4.9 },
//     { name: "Tablet", price: 1200, rating: 3.8 }
// ];
// let morethan100 = products.filter(item => item.price > 100)
// products.forEach(item =>{
//     console.log(item.name)
//     console.log(item.price)
//     console.log(item.rating >= 4.5 ?"Excellent" : "Good")
//     console.log(item.name,item.price,item.rating)
// })


// მოთხოვნები:
// 1. filter()-ით შეარჩიე პროდუქტები, რომელთა ფასი 100 ლარზე მეტია.
// 2. forEach()-ით თითოეული შერჩეული პროდუქტის სახელი და ფასი გამოიტანე.
// 3. Ternary operator-ის გამოყენებით შეამოწმე რეიტინგი: თუ რეიტინგი 4.5 ან მეტია, გამოიტანე "Excellent", სხვა შემთხვევაში — "Good".
// 4. თითოეული პროდუქტისთვის გამოიტანე სახელი, ფასი და შეფასება.

// let students = [
//     { name: "Nika", score: 95, attendance: 92 },
//     { name: "Mariam", score: 65, attendance: 85 },
//     { name: "Giorgi", score: 82, attendance: 70 },
//     { name: "Ana", score: 45, attendance: 95 },
//     { name: "Luka", score: 90, attendance: 88 },
//     { name: "Elene", score: 75, attendance: 96 }
// ];

// let filteredStudents = students.filter(item => item.score >= 70)

// filteredStudents.forEach(item => {

//     console.log(item.name, item.score)

//     let result = item.score >= 90 ? "Excellent" : "Passed"

   
//     let attendanceStatus = item.attendance >= 90? "Good attendance": "Low attendance"

    
//     console.log(`${item.name} - Score: ${item.score} - ${result} - ${attendanceStatus}`)
// })



// მოთხოვნები:
// 1. filter()-ით შეარჩიე სტუდენტები, რომელთა ქულა 70 ან მეტია.
// 2. forEach()-ით თითოეული სტუდენტისთვის გამოიტანე სახელი და ქულა.
// 3. Ternary operator-ით განსაზღვრე შედეგი:
//    - თუ ქულა 90 ან მეტია — "Excellent";
//    - სხვა შემთხვევაში — "Passed".
// 4. მეორე ternary operator-ით განსაზღვრე დასწრების სტატუსი:
//    - თუ დასწრება 90 ან მეტია — "Good attendance";
//    - სხვა შემთხვევაში — "Low attendance".
// 5. გამოიტანე ყველა ინფორმაცია ერთ შეტყობინებაში.
// მაგალითი:
// Nika - Score: 95 - Excellent - Good attendance
// Giorgi - Score: 82 - Passed - Low attendance



// let employees = [
//     { name: "Nika", department: "IT", salary: 3500, experience: 4 },
//     { name: "Ana", department: "HR", salary: 2200, experience: 2 },
//     { name: "Giorgi", department: "IT", salary: 2800, experience: 5 },
//     { name: "Mariam", department: "Finance", salary: 4000, experience: 6 },
//     { name: "Luka", department: "IT", salary: 4200, experience: 1 },
//     { name: "Elene", department: "HR", salary: 3000, experience: 4 }
// ];
// let filtered = employees.filter(item  => item.department === "IT" && item.salary > 2500)
// filtered.forEach(item =>{
//     console.log(item.name,item.department,item.salary,item.experience)
//     let bonus = item.experience >=3 ? "Bonus eligible" : "No bonus"
//     if(item.salary >=4000){
//         console.log( "High salary")
//     }else{
//         console.log( "Regular salary")
//     }
//     console.log(`${item.name} - ${item.salary} - ${bonus} - ${item.salary}`)
// })




// მოთხოვნები:
// 1. filter()-ით შეარჩიე IT დეპარტამენტის თანამშრომლები, რომელთა ხელფასი 2500 ლარზე მეტია.
// 2. forEach()-ით გამოიტანე თითოეული შერჩეული თანამშრომლის ინფორმაცია.
// 3. Ternary operator-ით განსაზღვრე ბონუსის სტატუსი:
//    - თუ გამოცდილება 3 ან მეტი წელია — "Bonus eligible";
//    - სხვა შემთხვევაში — "No bonus".
// 4. if/else-ის გამოყენებით დამატებით შეამოწმე ხელფასი:
//    - თუ ხელფასი 4000 ან მეტია, გამოიტანე "High salary";
//    - სხვა შემთხვევაში — "Regular salary".
// მაგალითი:
// Nika - Salary: 3500 - Bonus eligible - Regular salary
// Luka - Salary: 4200 - No bonus - High salary  
// let characters = [
//     { name: "Shadow", level: 15, health: 85, damage: 70 },
//     { name: "Blaze", level: 8, health: 95, damage: 45 },
//     { name: "Storm", level: 20, health: 60, damage: 90 },
//     { name: "Frost", level: 12, health: 80, damage: 65 },
//     { name: "Titan", level: 25, health: 100, damage: 55 },
//     { name: "Raven", level: 18, health: 40, damage: 85 }
// ];
// let filtered = characters.filter(item => item.level >10 && item.damage >= 60)
// filtered.forEach(item =>{
//     console.log(item.health >= 70 ?"Healthy":"Weak")
//     console.log(item.damage >= 80? "Healthy":"Normal")
//     if(health < 50){
//         console.log("Warning: Low health!")
//     }else{
//         console.log("Health is stable")
//     }
//     console.log(`${item.name} - ${item.health}`)
// })


// მოთხოვნები:
// 1. filter()-ით შეარჩიე პერსონაჟები, რომელთა დონე მინიმუმ 10-ია და ზიანი 60 ან მეტია.
// 2. forEach()-ით გამოიტანე თითოეული შერჩეული პერსონაჟის ინფორმაცია.
// 3. Ternary operator-ით განსაზღვრე ჯანმრთელობის სტატუსი:
//    - თუ ჯანმრთელობა 70 ან მეტია — "Healthy";
//    - სხვა შემთხვევაში — "Weak".
// 4. მეორე ternary operator-ით განსაზღვრე ძალის სტატუსი:
//    - თუ ზიანი 80 ან მეტია — "Powerful";
//    - სხვა შემთხვევაში — "Normal".
// 5. თუ პერსონაჟის ჯანმრთელობა 50-ზე ნაკლებია, if/else-ის გამოყენებით გამოიტანე "Warning: Low health!", სხვა შემთხვევაში — "Health is stable".
// მაგალითი:
// Shadow - Healthy - Normal - Health is stable
// Storm - Weak - Powerful - Health is stable
// let athletes = [
//     { name: "Nika", sport: "Swimming", age: 21, medals: 5, score: 92 },
//     { name: "Mariam", sport: "Tennis", age: 19, medals: 3, score: 85 },
//     { name: "Giorgi", sport: "Swimming", age: 24, medals: 7, score: 88 },
//     { name: "Ana", sport: "Running", age: 17, medals: 2, score: 95 },
//     { name: "Luka", sport: "Tennis", age: 22, medals: 6, score: 78 },
//     { name: "Elene", sport: "Swimming", age: 20, medals: 4, score: 96 },
//     { name: "Saba", sport: "Running", age: 25, medals: 8, score: 82 },
//     { name: "Data", sport: "Tennis", age: 23, medals: 5, score: 91 }
// ];
// let filter = athletes.filter(item => item.sport == "Swimming" && item.medals >4)
// filter.forEach(item=>{
//     console.log(item.name,item.age,item.medals.item.score)
    
// })


// მოთხოვნები:
// 1. filter()-ით შეარჩიე სპორტსმენები, რომლებიც ცურვაში ("Swimming") მონაწილეობენ და აქვთ მინიმუმ 4 მედალი.
// 2. forEach()-ით გამოიტანე თითოეული შერჩეული სპორტსმენის სახელი, ასაკი, მედლების რაოდენობა და ქულა.
// 3. Ternary operator-ით განსაზღვრე შედეგი:
//    - თუ ქულა 90 ან მეტია — "Excellent";
//    - თუ ქულა 80 ან მეტია — "Good";
//    - სხვა შემთხვევაში — "Needs improvement".
//    ამისთვის გამოიყენე ჩაშენებული ternary operator.
// 4. if/else-ით შეამოწმე, აქვს თუ არა სპორტსმენს 5 ან მეტი მედალი. შესაბამისი შეტყობინება გამოიტანე.
// 5. forEach()-ის შიგნით ცვლადში დააგროვე ყველა გაფილტრული სპორტსმენის ქულების ჯამი.
// 6. ბოლოს გამოიტანე:
//    - გაფილტრული სპორტსმენების რაოდენობა;
//    - მათი ქულების ჯამი.