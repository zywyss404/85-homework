// შექმენი class სახელად BankAcc

// კონსტრუქტორში უნდა გქონდეთ მომხმარებლის სახელი და აქაუნთის ნომერი

// 1. შექმენით Private Property #balance, რომლის საწყისი მნიშვნელობა იქნება 1000.
// 2. შექმენით Getter balance, რომელიც დააბრუნებს ანგარიშზე არსებულ თანხას.
//    - თუ თანხა 0 ია დააბრუნოს "broke"
//    - სხვა შემთხვევაშ დააბრუნოს თანხა
// 3. შექმენით Setter balance, რომელიც მიიღებს ახალ თანხას, მაგრამ:
//    - თუ თანხა 0-ზე ნაკლებია, დაბეჭდოს "Invalid balance!".
//    - სხვა შემთხვევაში განაახლოს ანგარიშის ბალანსი.
// 4. შექმენით მეთოდი deposit(amount), რომელიც ანგარიშზე დაამატებს თანხას.
// 5. შექმენით მეთოდი withdraw(amount), რომელიც ანგარიშიდან თანხას გამოიტანს, მაგრამ თუ ანგარიშზე საკმარისი თანხა არ არის, დაბეჭდოს "Not enough money!".
// 6. შექმენით მეთოდი showAccountInfo(), რომელიც დაბეჭდავს:
//    - მფლობელის სახელს;
//    - ანგარიშის ნომერს;
//    - მიმდინარე ბალანსს.
// შექმენით ორი ანგარიში და ორივე ანგარიშზე გამოიძახეთ ყველა მეთოდი რაც ამ კლასს გააჩნია
class BankAcc{
    #balance = 1000
    constructor(name,accountnumber){
        this.name = name
        this.accountnumber = accountnumber
    }
    get balance() {
        if(this.#balance == 0){
            return "broke"
        }else{
            return this.#balance
        }
    }
    set balance(newbalance){
        if(this.#balance < 0){
            console.log("invalid balance")
        }else{
            this.balance = newbalance
        }
    }
    deposit(amount){
        this.#balance+=amount
    }
    withdraw(amount){
        if(amount >= this.#balance){
            return "not enought money"
        }
    }
    showaccountinfo(){
        console.log(this.name)
        console.log(this.accountnumber)
        console.log(this.balance)
    }
}

let account1 = new BankAcc("bacho",7777,)
let account2 = new BankAcc("vato", 9999)
console.log(account1.balance)
account1.balance = 8000
account1.deposit(700)
account1.withdraw(900)
account1.showaccountinfo()


account2.balance = 8000
account2.deposit(1000)
account2.withdraw(200)
account2.showaccountinfo()
