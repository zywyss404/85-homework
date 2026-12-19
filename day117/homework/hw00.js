// // let student = {
// //     name: "Nika",
// //     age: 17,
// //     grade: 11,
// //     scores: [90, 85, 95]
// // };


// // let { name, age, scores } = student


// // let [score1, score2, score3] = scores


// // console.log(name)
// // console.log(age)
// // console.log(score1)
// // console.log(score2)
// // console.log(score3)


// // let sum = score1 + score2 + score3

// // console.log( sum)
// // let character = {
// //     username: "Shadow",
// //     level: 15,
// //     stats: [100, 80, 45],
// //     weapons: ["Sword", "Bow", "Dagger"]
// // };
// // let {username,level,stats,weapons} = character

// // let [health,energy,damage] = stats

// // let [gun1,gun2,,] = weapons
// // console.log(character)
// // if(health < 50){
// //     console.log("low health")
// // }else{
// //     console.log("characther is ready")
// // }


// // დავალება:
// // 1. Object Destructuring-ით მიიღეთ username, level, stats და weapons.
// // 2. Array Destructuring-ით stats მასივიდან მიიღეთ:
// //    - health
// //    - energy
// //    - damage
// // 3. Array Destructuring-ით weapons მასივიდან მიიღეთ პირველი ორი იარაღი.
// // 4. გამოიტანეთ პერსონაჟის სრული ინფორმაცია.
// // 5. თუ health 50-ზე ნაკლებია, გამოიტანეთ "Low Health!", სხვა შემთხვევაში "Character is Ready!"

// // let product = {
// //     title: "Gaming Laptop",
// //     price: 2500,
// //     specifications: ["16GB RAM", "512GB SSD", "RTX 4060"],
// //     colors: ["Black", "White", "Gray"]
// // };
// // let {title,price,specifications,colors} =product
// // let [spec1,spec2,spec3] = specifications
// // let [color1,color3] = colors
// // console.log(product)
// // if(price > 2000){
// //     console.log("expensive product")
// // }else{
// //     console.log("affordable product")
// // }


// // დავალება:
// // 1. Object Destructuring-ით მიიღეთ title, price, specifications და colors.
// // 2. specifications მასივიდან ცალკე ცვლადებში შეინახეთ სამივე მახასიათებელი.
// // 3. colors მასივიდან შეინახეთ პირველი და მესამე ფერი.
// // 4. კონსოლში გამოიტანეთ პროდუქტის სრული ინფორმაცია.
// // 5. თუ ფასი 2000-ზე მეტია, გამოიტანეთ "Expensive Product", სხვა შემთხვევაში "Affordable Product"
// // let school = {
// //     schoolName: "Future Academy",
// //     location: "Tbilisi",
// //     students: [
// //         ["Nika", 16, 90],
// //         ["Ana", 17, 95],
// //         ["Gio", 15, 75]
// //     ],
// //     subjects: ["Math", "English", "Programming"]
// // };

// // let {schoolName,location,student,subjects} = school
// // let [sagani1,sagani2,sagani3] = subjects
// // let [name1,age1,point1] = student[0]
// // let [name2,age2,point2] = student[1]
// // console.log(schoolName)
// // console.log(location)
// // console.log(student)
// // if(point1 > 80){
// //     console.log("metia 80ze")
// // }else{
// //     console.log("naklebia 80ze")
// // }
// // 1. Object Destructuring-ით მიიღეთ schoolName, location, students და subjects.
// // 2. Array Destructuring-ით subjects მასივიდან შეინახეთ სამივე საგანი ცალკე ცვლადში.
// // 3. students მასივიდან Array Destructuring-ის გამოყენებით მიიღეთ პირველი მოსწავლის სახელი, ასაკი და ქულა.
// // 4. იგივე გააკეთეთ მეორე მოსწავლისთვის.
// // 5. გამოიტანეთ სკოლის სახელი, მდებარეობა და ორივე მოსწავლის ინფორმაცია.
// // 6. შეამოწმეთ, აქვს თუ არა პირველ მოსწავლეს 80-ზე მეტი ქულა.
// let company = {
//     companyName: "Google",
//     address: "USA",
//     employees: [
//         {
//             fullName: "Nika",
//             position: "Developer",
//             details: [25, 4000, "JavaScript"]
//         },
//         {
//             fullName: "Gio",
//             position: "Designer",
//             details: [23, 2500, "UI/UX"]
//         }
//     ],
//     departments: ["IT", "Design", "Marketing"]
// };


// let {companyName, address, employees, departments } = company

// let [dep1, dep2, dep3] = departments


// let {fullName: name1, position: position1, details: details1 } = employees[0]


// let [age1, salary1, specialization1] = details1


// let { fullName: name2, position: position2, details: details2 } = employees[1]

// let [age2, salary2, specialization2] = details2


// console.log(companyName, address)

// console.log(name1, position1, age1, salary1, specialization1)
// console.log(name2, position2, age2, salary2, specialization2)


// if (salary1 > salary2) {
//     console.log(name1 )
// } else if (salary2 > salary1) {
//     console.log(name2)
// } else {
//     console.log()
// }

// if (salary1 > 3000) {
//     console.log(name1,)
// }

// if (salary2 > 3000) {
//     console.log(name2, )
// }


