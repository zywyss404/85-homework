// // შექმენით კლასი Product, რომელსაც ექნება:
// // - constructor-ში მიიღოს name, price, category.
// // - შექმენით Private Property #stock, რომლის საწყისი მნიშვნელობა იქნება 10.
// // - შექმენით Getter stock, რომელიც დააბრუნებს პროდუქტის რაოდენობას.
// // - შექმენით Setter stock, რომელიც შეცვლის რაოდენობას, მაგრამ არ უნდა დაუშვას უარყოფითი მნიშვნელობის მინიჭება.
// // - შექმენით მეთოდი sell(quantity), რომელიც შეამცირებს პროდუქტის რაოდენობას.
// // - შექმენით მეთოდი restock(quantity), რომელიც გაზრდის პროდუქტის რაოდენობას.
// // - შექმენით მეთოდი showInfo(), რომელიც გამოიტანს პროდუქტის სრულ ინფორმაციას.
// // შექმენით მეორე კლასი DiscountProduct, რომელიც იქნება Product კლასის მემკვიდრე.
// // - გამოიყენეთ extends და super.
// // - დაამატეთ ახალი Property discount.
// // - შექმენით მეთოდი getFinalPrice(), რომელიც დააბრუნებს ფასს ფასდაკლების გათვალისწინებით.
// // - გადააწერეთ showInfo() მეთოდი ისე, რომ დამატებით ფასდაკლებაც გამოიტანოს.
// // შექმენით მინიმუმ 2 პროდუქტი და გამოიძახეთ ყველა მეთოდი.
// class Product{
//     #stock = 10
//     constructor(name,price,category){
//         this.name = name
//         this.price = price
//         this.category = category
//     }
//     get stock(){
//         return this.#stock
//     }
//     set stock(newstock){
//         if(newstock <= 0){
//             this.#stock = newstock
//         }
//     }
//     sell(quantity) {
//         this.#stock -= quantity
//     }
//     restock(quantity){
//         this.#stock += quantity
//     }
//     showinfo(){
//         console.log(this.name,this.price,this.category,this.#stock)
//     }
// }
// class DiscountProduct extends Product{
    
//     constructor(discount){
//     super(name,price,category)
//         this.discount = discount
//     }
//    getFinalPrice() {
//     return this.price - this.price * this.discount / 100
// }
//     showinfo(){
//         console.log(this.discount)
//         console.log(this.getFinalPrice())
//     }
    
// }
// let newprod1 = new Product("iphone11",1000,"mini",40)
// let newprod2 = new Product("samsung",1500,"phone",1000)
// newprod1.showinfo()
// newprod1.sell(3)
// newprod1.restock(7)
// newprod1.stock(9)


// newprod2.showinfo()
// newprod2.sell(6)
// newprod2.restock(2)
// newprod2.stock(3)

// შექმენით კლასი Person.

// მას უნდა ჰქონდეს:
// - constructor(name, age, city).
// - Private Property #age, რომლის საწყისი მნიშვნელობა იქნება constructor-იდან მიღებული ასაკი.
// - Getter age, რომელიც დააბრუნებს ასაკს.
// - Setter age, რომელიც შეცვლის ასაკს, მაგრამ არ დაუშვებს 0-ზე ნაკლებ მნიშვნელობას.
// - მეთოდი introduce(), რომელიც გამოიტანს ადამიანის ინფორმაციას.
// შექმენით კლასი Student, რომელიც იქნება Person კლასის მემკვიდრე.
// - გამოიყენეთ extends და super.
// - დაამატეთ university და course.
// - შექმენით Private Property #grade, რომლის საწყისი მნიშვნელობა იქნება 0.
// - შექმენით Getter და Setter grade.
// - Setter-მა უნდა დაუშვას მხოლოდ 0-დან 100-ის ჩათვლით ქულები.
// - შექმენით მეთოდი addGrade(points), რომელიც გაზრდის სტუდენტის ქულას.
// - შექმენით მეთოდი showStudentInfo(), რომელიც გამოიტანს სტუდენტის სრულ ინფორმაციას.
// შექმენით 3 სტუდენტი, შეუცვალეთ ასაკი და ქულები, გამოიძახეთ მეთოდები და გამოიტანეთ მათი ინფორმაცია.


// class Person {
//     #age

//     constructor(name, age, city) {
//         this.name = name
//         this.#age = age
//         this.city = city
//     }

//     get age() {
//         return this.#age
//     }

//     set age(newage) {
//         if (newage >= 0) {
//             this.#age = newage
// //         }
//     }

//     introduce() {
//         console.log(this.name, this.age, this.city)
//     }
// }

// class Student extends Person {
//     #grade = 0

//     constructor(name, age, city, university, course) {
//         super(name, age, city)

//         this.university = university
//         this.course = course
//     }

//     get grade() {
//         return this.#grade
//     }

//     set grade(newgrade) {
//         if (newgrade >= 0 && newgrade <= 100) {
//             this.#grade = newgrade
//         }
//     }

//     addGrade(points) {
//         this.grade = this.#grade + points
//     }

//     showStudentInfo() {
//         this.introduce()
//         console.log(
//             this.university,this.course,this.grade)
//     }
// }

// let stud1 = new Student("Nika", 20, "Tbilisi", "TSU", "IT")
// let stud2 = new Student("Ana", 19, "Batumi", "GTU", "Design")
// let stud3 = new Student("Gio", 21, "Kutaisi", "Ilia", "Math")


// stud1.age = 22
// stud2.age = 20
// stud3.age = 23


// stud1.addGrade(80)
// stud2.addGrade(95)
// stud3.addGrade(70)


// stud1.showStudentInfo()
// stud2.showStudentInfo()
// stud3.showStudentInfo()



// class BankAccount{
//     #balance = 1000
//     constructor(owner,accountnumber){
//         this.owner = owner
//         this.accountnumber = accountnumber

//     }
//     get balance(){
//         return
//     }

//     set balance(newbalance){
//         if(newbalance >= 0){
//             return this.#balance = newbalance
//         }
//     }
//     deposit(amount){
//         return this.#balance += amount
//     }
//     withdraw(amount){
//         if(amount >= 0 && amount <= this.#balance){
//             return this.#balance -= amount
//         }
//     }
//     showaccountinfo(){
//         console.log(this.owner,this.accountnumber,this.balance)
//     }
// }

// class Premiumaccount extends BankAccount{
//     #bonusbalance = 0
//     constructor(owner,accountnumber,cashbachpercent){
//         super(this.owner,this.accountnumber)
//         this.cashbachpercent = cashbachpercent

//     }
//     get bonusBalance(){
//         return
//     }
//     set bonusBalance(newbonusbalance){
//         if(newbonusbalance >=0){
//             return this.#bonusbalance = newbonusbalance
//         }
//     }
//     withdraw(amount){
//         super.withdraw(amount){
//             this.#bonusbalance += amount * this.cashbachpercent / 100
//         }
//     }
    
// }

// 3)შექმენით კლასი BankAccount.
// - constructor(owner, accountNumber).
// - Private Property #balance, საწყისი მნიშვნელობით 1000.
// - Getter balance.
// - Setter balance, რომელიც არ დაუშვებს უარყოფითი თანხის მინიჭებას.
// - მეთოდი deposit(amount), რომელიც დაამატებს თანხას.
// - მეთოდი withdraw(amount), რომელიც გამოიტანს თანხას, თუ საკმარისი ბალანსია.
// - მეთოდი showAccountInfo(), რომელიც გამოიტანს ანგარიშის ინფორმაციას.
// შექმენით კლასი PremiumAccount, რომელიც მემკვიდრეობით მიიღებს BankAccount კლასს.
// - გამოიყენეთ extends და super.
// - დაამატეთ cashbackPercent.
// - შექმენით Private Property #bonusBalance, საწყისი მნიშვნელობით 0.
// - შექმენით Getter და Setter bonusBalance.
// - Setter-მა არ უნდა დაუშვას უარყოფითი ბონუსის მინიჭება.
// - გადააწერეთ withdraw(amount) მეთოდი ისე, რომ ყოველი წარმატებული თანხის გამოტანის შემდეგ მომხმარებელს დაერიცხოს Cashback.
// - შექმენით მეთოდი useBonus(amount), რომელიც გამოიყენებს დაგროვილ ბონუსს.
// - გადააწერეთ showAccountInfo() მეთოდი და გამოიტანეთ როგორც ძირითადი ბალანსი, ასევე ბონუსი.
// შექმენით მინიმუმ 2 ჩვეულებრივი ანგარიში და 2 Premium ანგარიში. შეასრულეთ თანხის შეტანა, გამოტანა და ბონუსების გამოყენება.


