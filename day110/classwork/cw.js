// შექმენით ობიექტი სახელად product სადაც შეინახავ შემდეგ ქიებს(მნიშვნელობა თქვენით მოუფიქრეთ) --> productName , price , quantity , inStock(მიანჭეთ ბულეანი) , 

// ქვემოთ შექმენით მეთოდი სახელად allProdPrice() რომელიც დააბრუნებს ობიექტში მყოფ მთლიანი პროდუქტების ფასის ჯამს(დაფიქრდით ამისთვის რაუნდა გააკეთოთ)

//  შემდეგ შექმენი შემდეგი მეთოდი isStock() რომელიც ტერნარი ოპერატორით შეამოწმებს თუ inStock არის true მაშინ დააბრუნოს "yes we have this nproduct" სხვა შემთვევაში "no we dont have this product" გამოიძახეთ ორივე მეთოდი და ნახეთ შედეგი
// let product = {
//     productName : "kokakola",
//     price : 2,
//     quantity : 300,
//     inStock : true,
//     allProdPrice(){
//         console.log(this.quantity * this.price)
//     },
//     inStock(){
//         console.log(this.inStock ? "yes we have this nproduct" : "no we dont have this product")
//     }

// }

// console.log(product.allProdPrice())
// console.log(product.inStock())



// --- გამოიტანე კონსოლში რიცხვი 10
// --- შეცვალე Tbilisi --> Qutaisi ით
// --- წაშალე floor : 6 ფროფერთი მთლიანად
// --- გამოიტანე Python 
// --- subject სიის ბოლოში დაამატე c++
// --- "luka" შეცვალე შენი სახელით
// --- წაშალე programming : ["JavaScript Basics", "Learn Python"] books ობიექტიდან
// --- გამოიტანე databases სიიდან ისეთი ელემენტები რომლის სიგრძე მეტია 10 ზე(გამოიყენე for)


let university = {
    name: "Tbilisi University",
    address: {
        city: "Tbilisi",
        building: {
            number: 10,
            floors: 6
        }
    },
    department: {
        name: "Computer Science",
        students: ["Nika", "Ana", "Gio", "Mariam"],
        teacher: {
            name: "Luka",
            subjects: ["JavaScript", "Python", "React"]
        }
    },
    library: {
        books: {
            programming: ["JavaScript Basics", "Learn Python"],
            databases: ["SQL Guide", "MongoDB Basics"]
        }
    }
};
console.log(university.address.building.number)
university.address.city = "Qutaisi"
delete university.address.building.floors
university.address.department.teacher.subjects[1]
university.address.department.teacher.subjects.push(c++)
university.department.teacher.name = "bacho"
delete university.library.books.programming
for(let i = 0; i < university.library.books.databases.length; i++){
    if (university.library.books.databases[i].length > 10){
        console.log(university.library.books.databases[i])
    }
}
