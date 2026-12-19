

// let products = [
//   { id: 1, name: "Laptop", category: "Electronics", price: 2500, rating: 4.8, inStock: true },
//   { id: 2, name: "Phone", category: "Electronics", price: 1800, rating: 4.5, inStock: false },
//   { id: 3, name: "Headphones", category: "Accessories", price: 300, rating: 4.2, inStock: true },
//   { id: 4, name: "Keyboard", category: "Accessories", price: 450, rating: 3.9, inStock: true },
//   { id: 5, name: "Monitor", category: "Electronics", price: 1200, rating: 4.9, inStock: false },
//   { id: 6, name: "Mouse", category: "Accessories", price: 150, rating: 4.6, inStock: true },
//   { id: 7, name: "Tablet", category: "Electronics", price: 900, rating: 3.7, inStock: true }
// ];



// products.forEach(item => {
//   console.log(`${item.name} costs ${item.price} GEL`)
// })

// products.forEach(item => {
//   if (item.inStock === true) {
//     console.log(item.name)
//   }
// })


// let electronics = products.filter(item => item.category === "Electronics")
// console.log(electronics)

// let dzviri = products.filter(item => item.price > 500 && item.rating > 4.5)
// console.log(dzviri)

// let araristokshi = products.filter(item => item.inStock === false)
// console.log(araristokshi)

// let produqtissaxeli = products.map(item => `${item.name}  ${item.price} GEL`)
// console.log(produqtissaxeli)

// let mapped = products.map(item => item.price + 100)

// let monitorisindeqsi = products.findIndex(item => item.name === "Monitor")

// let reitingisindeqsi = products.findIndex(item => item.rating < 4)


// let iafiprroduqti = products.some(item => item.price > 2000)
// console.log(iafiprroduqti)

// let unavailableProduct = products.some(item => item.inStock === false)
// console.log(unavailableProduct)


// let mtlianiprice = products.every(item => item.price > 100)
// console.log(mtlianiprice)

// let yvelarating = products.every(item => item.rating > 3.5)
// console.log(yvelarating)


// let prroduqtebi = products.filter(item => item.inStock === true)

// let produqtisinforrmacia = prroduqtebi.map(item => `${item.name}  ${item.price} GEL`)

// produqtisinforrmacia.forEach(item => {
//   console.log(item)
// })

// მოთხოვნები
// 1. forEach()
// - დაბეჭდე თითოეული პროდუქტის სახელი და ფასი შემდეგი ფორმატით:
//   "Laptop costs 2500 GEL"
// - ცალკე დაბეჭდე მხოლოდ იმ პროდუქტების სახელები, რომლებიც მარაგშია (inStock: true).
// 2. filter()
// - შექმენი ახალი სია, სადაც იქნება მხოლოდ Electronics კატეგორიის პროდუქტები.
// - შექმენი ახალი სია, სადაც მოხვდება პროდუქტები, რომელთა ფასი 500-ზე მეტია და რეიტინგი 4.5-ზე მაღალია.
// - შექმენი ახალი სია, სადაც იქნება მხოლოდ ის პროდუქტები, რომლებიც მარაგში არ არის.
// 3. map()
// - შექმენი ახალი სია, რომელშიც თითოეული პროდუქტი წარმოდგენილი იქნება შემდეგი ფორმით:
//   "Laptop - 2500 GEL"
// - შექმენი ახალი სია, სადაც ყველა პროდუქტის ფასი გაზრდილი იქნება 100 ლარით. შეინარჩუნე თითოეული პროდუქტის დანარჩენი ინფორმაცია.
// 4. findIndex()
// - იპოვე იმ პროდუქტის ინდექსი, რომლის სახელია "Monitor".
// - იპოვე პირველი პროდუქტის ინდექსი, რომლის რეიტინგიც 4-ზე ნაკლებია.