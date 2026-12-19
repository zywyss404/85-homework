// // შექმენი ობიექტი player, რომელსაც ექნება შემდეი თვისებები:
// let bankAccount = {
//     // 1
//    _owner : "goga",
//    _balance : 2500,
//    _pin : "1234",
//    _isBlocked : false,


// //    1
//    get giveName() {
//     return this._owner
//    },

//    set changeName(newName) {
//     if(this._owner.length > 0 && typeof(newName) === 'string') {
//         this._owner = newName
//     }
//     else {
//         console.log('Invalid owner name!')
//     }
//    },

// //   2
//    get giveBalance() {
//     return this._balance
//    },

//    set changeBalance(newBalance) {
//      if(typeof(newBalance) === 'number' && newBalance > 0) {
//         this._balance = newBalance
//      }
//      else {
//         console.log('invalid balance')
//      }
//    } ,

// //    3
//    get showPin() {
//     console.log('Pin is Hidden')
//    },

//    set changePin(newPin) {
//     if(newPin.length > 4) {
//         this._pin = newPin
//     }
//     else {
//        console.log('PIN must contain exactly 4 digits!') 
//     }
//    },


//    get showStatus() {
//     if(this._isBlocked == true) {
//         console.log('blocked')
//     }
//     else {
//         console.log('active')
//     }
//    },

//    set deposit(money) {
//     if(this._isBlocked === true) {
//         console.log('account is blocked')
//     }
//     else if(money > 0 && typeof(money) === 'number') {
//         this._balance += money
//     }

//     else {
//         console.log("Invalid deposit amount!")
//     }

//    },

//    set withdraw(amount) {
//     if(this._isBlocked === true) {
//         console.log('Tanxas ver gaitan')
//     }
//     else if(amount > 0 && this._balance <= amount) {
//         this._balance -= amount
//     }

//     else {
//         console.log("Insufficient balance!")
//     }

//    }

// }
let player = {
    _name:"Shadow",
    _health:100,
    _energy:80,
    _level:1,
    _experience:0,
    _isAlive:true,


    get givename(){
        return this._name
    },
    set changename(newname){
        if(typeof(newname) ==="string" && newname.length > 3){
            this._name = newname
        }
        else{
            return "Name must contain at least 3 characters!"
        }
    },
    get givehealt(){
        return this._health
    },
    set changehealt(newhealt){
        if(newhealt >= 100 && newhealt == 0) {
            this._health = newhealt
        }
        else if(newhealt == 0) {
            this._isAlive = false
        }
        else if(newhealt > 0) {
            this._isAlive = true
        }
        else {
            console.log('invalid health')
        }
    },
    get giveenergy(){
        return this._energy
    },
    set changeenergy(newenergy){
        if(newenergy >=100 && newenergy == 0){
            this._energy = newenergy
        }else{
            return "Invalid health!"
        }
    },
    get  giveexperriance(){
        return this._experience
    },
   set getLevelsForExperience(xp) {
        if(xp > 0) {
            this._level += xp
        }
        else if(this._level >= 100) {
            this._level -= 100
            this._experience += 1
        }
    },
    
}


// შექმენი შემდეგი getter-ები და setter-ები.
// 1. name
// - Getter-მა დააბრუნოს მოთამაშის სახელი.
// - Setter-მა სახელი შეცვალოს მხოლოდ მაშინ, თუ მნიშვნელობა სტრიქონია და სიგრძე მინიმუმ 3 სიმბოლოა.
// - სხვა შემთხვევაში გამოიტანოს "Name must contain at least 3 characters!"
// 2. health
// - Getter-მა დააბრუნოს ჯანმრთელობა.
// - Setter-მა მიიღოს ახალი ჯანმრთელობა მხოლოდ 0-დან 100-ის ჩათვლით.
// - თუ ჯანმრთელობა 0 გახდება, _isAlive ავტომაურად უნდა გახდეს false.
// - თუ ჯანმრთელობა 0-ზე მეია, _isAlive უნდა გახდეს true.
// - სხვა მნიშვნელობის შემთხვევაში გამოიტანოს "Invalid health!"
// 3. energy
// - Getter-მა დააბრუნოს ენერგია.
// - Setter-მა ენერგია შეცვალს მხოლოდ 0-დან 100-ის ჩათვით.
// - არასწორი მნიშვნელობის შემთხვევაში გამოიტანოს "Invalid energy!"
// 4. experience
// - Getter-მა დააბრუნოს მიმდინარე გამოცდილება.
// - Setter-მა მიიღოს მხოლოდ 0 ან მეტი რიცხვი.
// - როდესაც გამოცდილება 100-ს ან მეტს მიაღწევს, მოთამაშის დონე უნდა გაიზარდოს 1-ით და გამოცდილებას უნდა გამოაკლდეს 100.
// - თუ დარჩენილი გამოცილებაც 100-ს ან მეია, დონე კვლავ უნდა გაიზარდოს. მაგალითად, 250 გამოცდილების მიღებისას მოთამაშემ უნდა მოიმატოს 2 დონე და დარჩეს 50 გამოცდილება.
// 5. level — მხოლოდ Getter
// - დააბრუნოს მოთამაშის მიმდინარე დონე.
// - დონის პირდაპირ შეცვლა Getter-ის საშუალებით შეუძლებელი უნდა იყოს.
// 6. status — მხოლოდ Getter
// - თუ მოთამაშე ცოცხალია და ენერგია 0-ზე მეტია, დააბრუნოს "Ready".
// - თუ მოთამაშე ცოცხალია, მაგრამ ენრგია 0 აქვს, დააბრუნოს "Exhausted".
// - თუ ჯანმელობა 0 აქვს, დააბრუნოს "Dead".
// 7. attack — მხოლოდ Setter
// - Setter-მა მიიღოს შეტევის ენერგიის ღირებულება.
// - თუ მოთამაშე მკვდარია, შეტევა არ უნდა შესრულდეს.
// - თუ ენერგია მოთხოვნილ ღირებულებაზე ნაკლებია, გამოიტანოს "Not enough energy!"
// - წინააღმდეგ შემთვევაში ენერგია უნდა შემცირდეს შეტევის ღირებულებით და გამოიტანოს "Attack successful!"
// - შეტევა უნდა მიიღებოდეს მხოლოდ დადებთი რიცხვის შემთხვვაში.
