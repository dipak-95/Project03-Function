let choice;

do {
    choice = parseInt(prompt(
        "Choose an option:\n" +
        "1. EVEN ODD \n" +
        "2. PROFILE DETAILS\n" +
        "3. RETURN A SQUARE \n" +
        "4. ARROW FUNCTION\n" +
        "5. CHECK PRIME \n" +
        "0. Exit"
    ));

    switch (choice) {
        case 1:
            function checkEvenOdd(num) {
                if (num % 2 === 0) {
                    alert(num + " is Even");
                } else {
                    alert(num + " is Odd");
                }
            }
            let number = prompt("Enter a number:");
            checkEvenOdd(Number(number));
            break;

        case 2:
            (function () {
                let name = prompt("Enter your Name:");
                let age = prompt("Enter your Age:");
                let address = prompt("Enter your Address:");
                let status = prompt("Enter your Status:");

                let profile = "Profile Details:\n";
                profile += "Name: " + name + "\n";
                profile += "Age: " + age + "\n";
                profile += "Address: " + address + "\n";
                profile += "Status: " + status;

                alert(profile);
            })();
            break;

        case 3:
            function square(num) {
                return num * num;
            }
            let num1 = prompt("Enter a number:");
            alert("Square of " + num1 + " is " + square(Number(num1)));
            break;

        case 4:
            const concatStrings = (str1, str2) => str1 + " " + str2;

            let first = prompt("Enter first string:");
            let second = prompt("Enter second string:");
            alert("Concatenated String: " + concatStrings(first, second));
            break;

        case 5:
            (function () {
                let num = parseInt(prompt("Enter a number:"));
                let isPrime = true;

                if (num <= 1) {
                    isPrime = false;
                } else {
                    for (let i = 2; i <= Math.sqrt(num); i++) {
                        if (num % i === 0) {
                            isPrime = false;
                            break;
                        }
                    }
                }

                if (isPrime) {
                    alert(num + " is a Prime Number");
                } else {
                    alert(num + " is NOT a Prime Number");
                }
            })();
            break;

        case 0:
            alert("Exiting program... Goodbye!");
            break;

        default:
            alert("Invalid Choice! Please enter between 0 to 5.");
    }

} while (choice !== 0);
