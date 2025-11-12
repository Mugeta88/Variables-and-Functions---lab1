// Task 1: Flexible String Manipulation with Functions:
function formatFullName (firstName, lastName) {
    if (firstName === "" || lastName === "") {      //checks if either name inputs is an empty string then prints a statement
        console.log("Invalid name input");
    } 
    else {
        let first = firstName.charAt(0);   //charAt(0) gets the first character of a string
        let last = lastName.charAt(0);
    
        let firstCap = first.toUpperCase();  //.toUpperCase() converts a string to uppercase
        let lastCap = last.toUpperCase();
    
        let first2 = firstName.slice(1);    //.slice(1) means “take everything after the first character”
        let last2 = lastName.slice(1);
    
    
        console.log(`${lastCap}${last2}, ${firstCap}${first2}`);   //combine the capitalized first letter with the rest of the name
        }

}
formatFullName("tom", "bates")





//Task 2: Mathematical Operations with Multiple Parameters:
// function calculateTotalCost (price, quantity, taxRate) {
//     if (typeof(price) === "number" && typeof(quantity) === "number" && typeof(taxRate) === "number" ) {
//         totalCost = (price * quantity) * (1 + taxRate) 
//         console.log(`Total cost: $${totalCost}`);
//     } 
//     else {
//         console.log("Invalid input")
//     }
// }
// calculateTotalCost(5, 3, .05)




//Task 3: Functions with Conditional Logic:
function checkEligibility(age, isEmployed) {
    if (age > 18 && isEmployed === true) {            //checks if person is older than 18 and has a job
        console.log("You are eligible");
    } else if (age > 18 && isEmployed === false) {    //only runs if first condition is false; checks if older than 18 and no job
        console.log("You are conditionally eligible")
    } else {                                          //if neither of the above conditions is true, this one runs.
        console.log("You are not eligible")
    }
}
checkEligibility(16, true)




//Task 4: Refactoring for Reusability:
function calculateTotalCost (price, quantity, taxRate, discount) {
    if (typeof(price) === "number" && typeof(quantity) === "number" && typeof(taxRate) === "number" ) {   //This line checks that price, quantity, and taxRate are all numbers
        if (typeof(discount) === "number") {                       //checks if discount is a number, if it is then the discount is subtractd from the cost
            let cost = (price * quantity) - discount;                 
            let totalCost = cost * (1 + taxRate);  
            console.log(`Total cost: $${totalCost}`);
            return totalCost;
        } else {                                                   //if discount is not a number then this else block is run and the cost is calculated w/ just price, quantity, and tax rate
            let totalCost = (price * quantity) * (1 + taxRate)   
            console.log(`Total cost: $${totalCost}`);
            return totalCost;
        }
    } 
    else {
        console.log("Invalid input")           //if any of the main values (price, quantity, or taxRate) aren't numbers, it prints this
    }
}
calculateTotalCost(5, 10, .05, 10)