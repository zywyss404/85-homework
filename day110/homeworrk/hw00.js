// 
// დავალება 1. მოთამაშის მართვა
// შექმენი ობიექტი player, რომელსაც ექნება შემდეგი თვისებები:
// let player = {
//     name: "Shadow",
//     health: 100,
//     energy: 80,
//     level: 1
// };

// დაამატე შემდეგი მეთოდები:
// 1. showInfo() — გამოიტანს მოთამაშის სახელს, ჯანმრთელობას, ენერგიასა და დონეს.
// 2. takeDamage(amount) — შეამცირებს ჯანმრთელობას გადაცემული რიცხვით.
// 3. heal(amount) — გაზრდის ჯანმრთელობას გადაცემული რიცხვით.
// 4. levelUp() — მოთამაშის დონეს გაზრდის ერთით.
// 5. useEnergy(amount) — შეამცირებს ენერგიას გადაცემული რიცხვით.

// მაგალითი --- მაგალითს სხვა დავალებებს აღარ დავურთავ თქვენით შეასრულებთ:
// player.takeDamage(20);
// player.heal(10);
// player.levelUp();
// player.showInfo();


// let player = {
//     name: "Shadow",
//     health: 100,
//     energy: 80,
//     level: 1,

//     showInfo() {
//         console.log(this.name)
//         console.log(this.health)
//         console.log(this.energy)
//         console.log(this.level)
//     },

//     takeDamage(amount) {
//         this.health -= amount
//     },
//     heal(amount) {
//         this.health += amount
//     },
//     levelUp() {
//         this.level++
//     },
//     useEnergy(amount) {
//         this.energy -= amount
//     }
// }
// player.takeDamage(20)
// player.heal(10)
// player.levelUp()
// player.useEnergy(15)
// player.showInfo()
// let bankAccount = {
//     owner: "Goga",
//     balance: 1500,
//     currency: "GEL"
// };

// დაამატე შემდეგი მეთოდები:
// 1. showBalance() — გამოიტანს ანგარიშის მფლობელსა და ბალანსს.
// 2. deposit(amount) — ანგარიშზე დაამატებს მითითებულ თანხას.
// 3. withdraw(amount) — ანგარიშიდან გამოიტანს მითითებულ თანხას, თუ საკმარისი თანხაა.
// 4. showInfo() — გამოიტანს ანგარიშის ყველა თვისებას.
// პირობა: თუ ანგარიშზე საკმარისი თანხა არ არის, გამოიტანე შეტყობინება "Not enough money!".

// let bankAccount = {
//     owner: "Goga",
//     balance: 1500,
//     currency: "GEL",
//     showBalance(){
//         console.log(this.owner)
//         console.log(this.balance)
//     },
//     deposit(amount){
//         this.balance += amount

//     },
//     withdraw(amount){
//         if(this.balance >= amount){
//             this.balance -= amount
//         }else{
//             console.log("Not enough money!")
//         }
//     }
    
// }
// 3)შექმენი ობიექტი product:
// let product = {
//     name: "Laptop",
//     price: 2500,
//     quantity: 10
// };

// დაამატე შემდეგი მეთოდები:
// 1. showInfo() — გამოიტანს პროდუქტის ინფორმაციას.
// 2. calculateTotal() — დააბრუნებს ყველა პროდუქტის საერთო ღირებულებას.
// 3. sell(amount) — შეამცირებს პროდუქტის რაოდენობას.
// 4. restock(amount) — გაზრდის პროდუქტის რაოდენობას.
// 5. changePrice(newPrice) — შეცვლის პროდუქტის ფასს.
// პირობა: sell()-ის გამოყენებისას პროდუქტის რაოდენობა არ უნდა გახდეს ნულზე ნაკლები.

// let product = {
//     name: "Laptop",
//     price: 2500,
//     quantity: 10,
//     showInfo(){
//         console.log(this.product)
//     },
//     calculateTotal(){
//         this.price * this.quantity
//     },
//     sell(amount){
//         if(this.quantity >= amount){
//             this.quantity -= amount
//         }
//     },
//     restock(amount){
//         this.amount += price
//     },
//     changePrice(newPrice){
//         this.price = newPrice
//     }
// }

// 4
// შექმენი ობიექტი car:
// let car = {
//     brand: "BMW",
//     model: "M5",
//     speed: 0,
//     fuel: 60
// };

// დაამატე შემდეგი მეთოდები:
// 1. showInfo() — გამოიტანს ავტომობილის ინფორმაციას.
// 2. accelerate(amount) — გაზრდის ავტომობილის სიჩქარეს.
// 3. brake(amount) — შეამცირებს სიჩქარეს, მაგრამ ნულზე ნაკლები არ უნდა გახდეს.
// 4. drive(distance) — შეამცირებს საწვავს გავლილი მანძილის მიხედვით.
// პირობა: ყოველ გავლილ 10 კილომეტრზე საწვავი შემცირდეს 1 ერთეულით.

// თუ საწვავი არ არის საკმარისი, გამოიტანე შესაბამისი შეტყობინება.
// let car = {
//     brand: "BMW",
//     model: "M5",
//     speed: 0,
//     fuel: 60,
//     showInfo(){
//         console.log(this.car)
//     },
//     accelerate(amount){
//         this.amount += this.fuel
//     },
//     brake(amount){
//         if(this.amount < 0){
//             this.speed =0
//         }
//     },
//     drive(distance){
//         if(this.fuel >= distance / 10 ){
//             this.fuel -= distance / 10
//         }else{
//             console.log("arasakmarisi sawvavi ")
//         }
//     }
// };

// let student = {
//     name: "Nika",
//     scores: [85, 90, 70, 100]
// };

// დაამატე შემდეგი მეთოდები:
// 1. showScores() — გამოიტანს ყველა ქულას.
// 2. addScore(score) — დაამატებს ახალ ქულას მასივში.
// 3. calculateAverage() — გამოთვლის ქულების საშუალო არითმეტიკულს და დააბრუნებს შედეგს.
// 4. getHighestScore() — დააბრუნებს ყველაზე მაღალ ქულას.
// 5. getLowestScore() — დააბრუნებს ყველაზე დაბალ ქულას.

// let student = {
//     name: "Nika",
//     scores: [85, 90, 70, 100],
//     showScores(){
//         console.log(this.scores)
//     },
//     addScore(score){
//         this.scores.push(score)
//     },
//     calculateAverage(){
//         let newscores = this.scores.reduce((acc,curr)=>{
//             return acc + curr
//         },0)
//     },
//     getHighestScore(){
//         let maxx = student.Math.floor(Math.max())
//     },
//     getLowestScore(){
//         let min = student.Math.floor(Math.min())
//     }
// };