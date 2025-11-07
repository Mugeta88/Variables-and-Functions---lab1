//Task 1: Flexible String Manipulation with Functions:
// function formatFullName (firstName, lastName) {
//     if (firstName === "" || lastName === "") {
//         console.log("Invalid name input");
//     } 
//     else {
//         let first = firstName.charAt(0);
//         let last = lastName.charAt(0);
    
//         let firstCap = first.toUpperCase();
//         let lastCap = last.toUpperCase();
    
//         let first2 = firstName.slice(1);
//         let last2 = lastName.slice(1);
    
    
//         console.log(lastCap + last2, firstCap + first2);
//         }

// }

// formatFullName("tom", "bates")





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
// function checkEligibility(age, isEmployed) {
//     if (age > 18 && isEmployed === true) {
//         console.log("You are eligible");
//     } else if (age > 18 && isEmployed === false) {
//         console.log("You are conditionally eligible")
//     } else {
//         console.log("You are not eligible")
//     }
// }
// checkEligibility(16, true)




//Task 4: Refactoring for Reusability:






function calculateTotalCost (price, quantity, taxRate, discount) {
    if (typeof(price) === "number" && typeof(quantity) === "number" && typeof(taxRate) === "number" ) {
        if (typeof(discount) === "number") {
            cost = (price * quantity) - discount;
            totalCost = cost * (1 + taxRate)   
            console.log(`Total cost: $${totalCost}`);
        } else {
            totalCost = (price * quantity) * (1 + taxRate)   
            console.log(`Total cost: $${totalCost}`);

        }
    } 
    else {
        console.log("Invalid input")
    }
}
calculateTotalCost(5, 10, .05, 10)