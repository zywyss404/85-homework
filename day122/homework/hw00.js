// class Vehicle {
//     constructor(brand,model,year) {
//         this.brand = brand
//         this.model = model
//         this.year = year
//     }

//     start() {
//         return ${this.brand} ${this.model} დაიქოქა
//     }

//     stop() {
//         return ${this.brand} ${this.model} გაჩერდა
//     }
// }


// class Car extends Vehicle {
//     constructor(brand,model,year,doors) {
//         super(brand,model,year)
//         this.doors = doors
//     }

//     drive() {
//         return მანქანა მოძრაობს
//     }

//     start() {
//        return super.start()
//     }
// }



// class Motorcycle extends Vehicle {
//     constructor(brand,model,year,engine) {
//         super(brand,model,year)
//         this.engine = engine
//     }
    
//     wheelie() {
//         return მოტოციკლი მოძრაობს ზადნით
//     }
    
//     motorcycleStart() {
//         return super.start()
//     }
// }


// const c1 = new Car('BMW','F10',1999,4)
// const m1 = new Motorcycle('Yamaha','T30',2014,5.5)

// console.log(c1)
// console.log(m1)


// console.log(c1.start())
// console.log(m1.wheelie())



// console.log(m1.start())


// 2)შექმენი მშობელი კლასი Person.

// კონსტრუქტორს გადაეცემა:
// - name
// - surname
// - age
// შექმენი მეთოდი introduce(), რომელიც გამოიტანს ადამიანის სრულ სახელსა და ასაკს.

// შექმენი ორი შვილი კლასი:

// Student
// - grade — კლასი, რომელშიც სწავლობს.
// - subject — საყვარელი საგანი.
// - მეთოდი study() — გამოიტანს, რომ მოსწავლე სწავლობს კონკრეტულ საგანს.
// Teacher
// - salary — ხელფასი.
// - subject — საგანი, რომელსაც ასწავლის.
// - მეთოდი teach() — გამოიტანს, რომ მასწავლებელი ასწავლის კონკრეტულ საგანს.
// დავალება:
// 1. გამოიყენე extends და super.
// 2. ორივე კლასში დაამატე საკუთარი თვისებები.
// 3. შექმენი ორი მოსწავლე და ორი მასწავლებელი.
// 4. გამოიძახე ყველა ობიექტის introduce() მეთოდი.
// 5. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.
class Person{
    constructor(name,surname,age){
        this.name = name
        this.surname = surname
        this.age = age
    }
    introduce(){
        console.log(`${this.name} ${this.surname} ${this.age} wlis`)
    }
}
class Student extends Person{
    constructor(name,surname,age,grade,subject){
        super(name,surname,age)
        this.grade = grade
        this.subject = subject
    }
    study(){
        console.log(`${this.name} swavlobs ${this.subject} s`)
    }

}

class Teacher extends Person{
    constructor(name,surname,age,salary,subject){
        super(name,surname,age)
        this.salary = salary
        this.subject = subject
    }
    teach(){
        console.log(`${this.name} aswavlis ${this.subject}`)
    }
}

let moswavle1 = new Student("bacho","kvaratskhelia",13,8, "math")
let moswavle2 = new Student("ana","lejava",20,12,"english")

let maswavlebeli1 = new Teacher = ("nino","chavchavadze", 40, 2300,"sporti")
let maswavlebeli2 = new Teacher = ("nino","wiloswani" ,40 ,3000, "english")


moswavle1.introduce()
moswavle2.introduce()
maswavlebeli1.introduce()
maswavlebeli2.introduce()

moswavle1.study()
moswavle2.study()
 
maswavlebeli1.teach()
maswavlebeli2.teach()



