// შექმენი ფუნქცია calculateScores(), რომელსაც ექნება შემდეგი პარამეტრები:
//   studentName — მოსწავლის სახელი.
//   subject — საგანი.
//   ...scores — მოსწავლის ყველა მიღებული ქულა.

// პირობები:
// 1. ფუნქციამ უნდა დაითვალოს ქულების ჯამი.
// 2. გამოთვალოს ქულების საშუალო არითმეტიკული.
// 3. თუ საშუალო ქულა 90 ან მეტია, დააბრუნოს "Excellent".
// 4. თუ საშუალო ქულა 70 ან მეტია, დააბრუნოს "Good".
// 5. სხვა შემთხვევაში დააბრუნოს "Needs Improvement".

// გამოიყენეთ for of ლუპი და resttt ოპპერატორიი.

// გამოიძახეთ ფუნქცია სამჯერ სხვადასხვა არგუმენტებით და ნახე კონსოლი
// function calculateScores(studentName,subject,...scores){
//     let sum = 0
//     for(let i of scores){
//         sum+=i
//     }
//     let aritmetikuli = sum / scores.length
//     if(aritmetikuli >=90){
//         return "Excellent"
//     }
//     else if(aritmetikuli >= 70){
//         return "good"
//     }else{
//         return "Needs Improvement"
//     }
// }
// console.log(calculateScores("nika","sporti",100))
// console.log(calculateScores("bacho","sporti",90))
// console.log(calculateScores("vato","sporti",50))

// const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"]

// const [pirvelimoswavle, meoremoswavle, ...otherStudents] = students

// console.log(pirvelimoswavle);
// console.log(meoremoswavle);
// console.log(otherStudents);

// const axalimoswavleebi = [...otherStudents, "Saba"]

// console.log(axalimoswavleebi)

// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით პირველ ცვლადში შეინახე პირველი მოსწავლის სახელი.
// 2. მეორე ცვლადში შეინახე მეორე მოსწავლის სახელი.
// 3. დანარჩენი ყველა მოსწავლის სახელი შეინახე ...otherStudents ცვლადში.
// 4. დაბეჭდე სამივე შედეგი.
// 5. otherStudents სიაში დაამატე ახალი მოსწავლე "Saba" Spread Operator-ის გამოყენებით.

const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
};
let{name,position,...otherinfo} = employee
console.log(name)
console.log(position)
console.log(otherinfo)
let updatedEmployee = {...otherinfo,departament :"IT"}
console.log(updatedEmployee)
// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და position.
// 2. დანარჩენი ყველა property შეინახე ...otherInfo ცვლადში.
// 3. დაბეჭდე name და position.
// 4. დაბეჭდე otherInfo.
// 5. შექმენი ახალი ობიექტი updatedEmployee, რომელშიც Spread Operator-ის გამოყენებით გადაიტან otherInfo-ს ყველა property-ს და დაამატებ ახალ property-ს department: "IT".

