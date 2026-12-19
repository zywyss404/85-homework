// შექმენით ობიექტი სახელად person 

// ამ ობიექტში უნდა გქონდეთ შემდეგი property - ები 

// ====მარტივი ქიებით შექმენით===
// სახელი
// გვარი
// ასაკი
// ჰობი
// ====რთული ქიებით შექმენით===
// საყვარელი საჭმელი
// ფავორიტი ავტომობილი
// სასწავლო საგანი

// შენი დავალებაა რომ კონსოლში გამოიტანო ამ ობიექტის ყველა მნიშვნელობა

// მარტივი მნიშვნელობები გამოიტანეთ dot notation ით
// რთული მნიშვნელობები გამოიტანეთ bracket notation ით
// ბოლოს დაპრინტეთ მთლიანი ობიექტიც
let person = {
    name : "bacho",
    lastname : "kvaratskhelia",
    age : 13,
    hub : "footbal,programing",
    "favorite food" : "burger,shawarma",
    "favorite car" : "lambargumbar",
    "favorite subjact" : "programing"
}
console.log(person.name)
console.log(person.lastname)
console.log(person.age)
console.log(person["favorite food"])
console.log(person["favorite car"])
console.log(person["favorite subjact"])
console.log(person)