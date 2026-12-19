// შექმენით სია სადაც იქნება სახელები , გამოიტანეთ მხოლოდ ის სახელები რომლის სიგრძე მეტია 4 ზე
// let names = ["geltmen","ultron","bachiko","baco","gio","goga"]
// names.forEach((item)=>{
//     if(item.length>4){
//         console.log(item)
//     }
    
// }) 
    
// შექმენით სია სადაც მოცემული იქნება რიცხვები , თქვენი დავალებაა გამოიტანოთ მხოლოდ ისეთი რიცხვები რომელიც არის კენტი და დგას კენტ ინდექსზე
// let numbers = [1,3,2,5,6,7,8,9,10,2,3,456,53,33,21,23]
// numbers.forEach((item,index)=>{
//     if(item % 2 ===1 && index % 2 ===1 ){
//         console.log(item,index)
//     }
// })

// let scores = [45, 78, 32, 90, 56, 84, 67];

// გამოიყენე .map() და შექმენი ახალი სია newScores.

// წესები:

// თუ ქულა 60-ზე ნაკლებია, მას დაემატოს 10.
// თუ ქულა 60 ან მეტია, მას დაემატოს 5.
// ძველი scores სია არ უნდა შეიცვალოს.
// გამოიყენე ერთი .map().
let scores = [45, 78, 32, 90, 56, 84, 67]
let newScore = scores.map((item)=>{
    if(newScore < 60){
        return newScore + 10
    }else if(newScore >= 60){
        return newScore + 5
    }
}) 