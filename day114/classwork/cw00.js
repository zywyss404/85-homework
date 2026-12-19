// let player = {
//     _name: "Shadow",
//     _level: 15,
//     _experience: 850,
//     _health: 75,
//     _isOnline: true,
//     get name_getter(){
//         if(this._name < 3){
//             return "Invalid name!"
//         }else{
//             return this._name
//         }
//     },
    
//     get level_getter(){
//         if(this._level >= 10){
//             return "Advanced Player"
//         }
//         else if(this._level >=5){
//             return "Intermediate Player"
//         }
//         else{
//             return "Beginner Player"
//         }
//     },
//     get status_getter(){
//         if(this._health = 0){
//             return "Player is dead"
//         }
//         else if(this._health < 30){
//             return "Critical condition"
//         }
//         else{
//             return "player is dead"
//         }
//     }
// };
// console.log(player.name_getter)
// console.log(player.level_getter)
// console.log(player.status_getter)





let user = {
    name: "bacho",
    _email: "gmail.com",
    _password: "12345",

    set email(newEmail) {
        this._email = newEmail
    },

    get email() {
        return this._email
    },

    set password(newPassword) {
        this._password = newPassword
    },

    get password() {
        return this._password
    }
};


user.email = "new@gmail.com"
user.password = "54321"


console.log(user.email)
console.log(user.password)
// შექმენით ობიექტის ადაც იქნება name _email და _password ფროფერთიები

// თქვენი დავალებაა შექმნა პაროლისთივსიდ და ემაილისთვის ცალ ცალკე სეტერებნი და გეთერები , 

// შეცვლაეთ ორივეს მნიშვნელობა და ასევე დააბრუნებთ მგანახლებული მნშვნელობები