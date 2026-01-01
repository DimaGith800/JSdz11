const bankAccount = {
    ownerName: "John Doe",
    accountNumber: "123456789",
    balance: 1000,
    deposit: function(amount) {
        this.balance += amount;
        console.log(`Deposited: $${amount}. New balance: $${this.balance}`);
    },
    withdraw: function(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient funds");
        }
    }
};
const amountToDeposit = +prompt("Enter amount to deposit:");
bankAccount.deposit(amountToDeposit);


const weather = {
    temperature: 24,
    humidity: 60,
    windSpeed: 10,
    compareTemperatureWithZero: function() {
        return this.temperature < 0 ? true : false;
    }
}
weather.temperature = +prompt("Enter the current temperature:");
const isBelowZero = weather.compareTemperatureWithZero();
console.log(`Is the temperature below zero? ${isBelowZero}`);


const user = {
    name: "Alice",
    email: "alice@example.com",
    password: "securepassword",
    login: function(inputEmail, inputPassword) {
        if (inputEmail === this.email && inputPassword === this.password) {
            console.log("Login successful");
        } else {
            console.log("Invalid email or password");
        }
    }
};
const inputEmail = prompt("Enter your email:");
const inputPassword = prompt("Enter your password:");
user.login(inputEmail, inputPassword);


const movie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8,
    isHighlyRated: function() {
        return this.rating > 8 ? true : false;
    }
}
console.log(`Movie name: ${movie.title}, Director: ${movie.director}, Year: ${movie.year}, Rating: ${movie.rating}, Is Highly Rated: ${movie.isHighlyRated()}`);