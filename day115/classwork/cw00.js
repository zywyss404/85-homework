// 1)შექმენით factory ფუნქცია რომელიც დააბრუნებს ობიექტს შემდეგი property ებით --> name , surname , age , adress , hobby

// გადაეცით ამავე რაოდენობის პარამეტრი ფუქნციას რომ გადასცეთ ქიებს მნიშვნელობებად , ამ ობიექტს დაამატეთ ასევე მეთოდი სახელად displayUsersName() რომელიც დააბრუნებს მომხმარრებლის სახელს გვარს და მისამართს

// შექმენი ასეთი 4 ობიექტი სხვადასხვა მნიშვენლობებით და 4 ივე მათგანზე გამოიძახეთ displayUsersName() მეთოდი , ასევე თითოეული ობიექტი შეინახეთ ცვლადებში და თვითონ ეს ცვლადებიც(ობიექტები) ც გამოიტანეთ კონსოლში
function me(name,surname,age,addres,hobby){
   return{
    name:name,
    age:age,
    surname:surname,
    addres:addres,
    hobby:hobby,
    displayusername(){
        return this.name, this.surname,this.addres,this.hobby
    }
   } 
      
}

let iuzeri1 = me("bacho,kvaracxelia")
let iuzeri2 = me("toko farqosadze")
let iuzeri3 = me("sandro saxurria")
let iuzeri4 = me("vato xeladze")

console.log(iuzeri1.displayusername())
console.log(iuzeri2.displayusername())
console.log(iuzeri3.displayusername())
console.log(iuzeri4.displayusername())

