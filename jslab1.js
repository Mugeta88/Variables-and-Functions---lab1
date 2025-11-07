function formatFullName (firstName, lastName) {
    if (firstName === "" || lastName === "") {
        console.log("Invalid name input");
    } 
    else {
        let first = firstName.charAt(0);
        let last = lastName.charAt(0);
    
        let firstCap = first.toUpperCase();
        let lastCap = last.toUpperCase();
    
        let first2 = firstName.slice(1);
        let last2 = lastName.slice(1);
    
    
        console.log(lastCap + last2, firstCap + first2);
        }

}

formatFullName("tom", "bates")