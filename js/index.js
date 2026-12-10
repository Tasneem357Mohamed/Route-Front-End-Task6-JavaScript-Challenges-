// Q1
// var personName = window.prompt("Enter your name");
// var personAge = +window.prompt("Enter your age");
// var yearBorn = 2026 - personAge;
// console.log("Hello " + personName + "! You are " + personAge + " years old and you were born around " + yearBorn);


// Q2
// var egpAmount = Number(window.prompt("Enter the amount in egp"));
// var usd = egpAmount / 47.22;
// var eur= egpAmount / 54.35;
// var gbp= egpAmount / 61.95;
// console.log(egpAmount + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");


// Q3
// var num = Number(window.prompt("Enter number: "));
// if(num % 2 === 0)
// {
//     console.log(num + " is an even number");
// }
// else
// {
//     console.log(num + " is an odd number");
// }


// Q4
// var num = +window.prompt("Enter number: ");
// var hour = ((num % 24) + 24) % 24;
// if(hour >= 0 && hour <= 11)
// {
//     console.log("Good morning!");
// }
// else if(hour >= 12 && hour <= 17)
// {
//     console.log("Good afternoon!");
// }
// else
// {
//     console.log("Good evening!");
// }


// Q5
// var num1 = +window.prompt("Enter first number: ");
// var num2 = +window.prompt("Enter second number: ");
// var num3 = +window.prompt("Enter third number: ");
// var avg = (num1 + num2 + num3) / 3;
// if(avg >= 50)
// {
//     console.log("Average: " + avg.toFixed(2) + ", Status: Pass");
// }
// else
// {
//     console.log("Average: " + avg.toFixed(2) + ", Status: Fail");
// }


// Q6
// var num1 = Number(window.prompt("Enter first number: "));
// var num2 = Number(window.prompt("Enter second number: "));
// var operator = window.prompt("Enter the operator: ");
// switch (operator)
// {
//     case "+":
//         console.log(num1 + " + " + num2 +  " = " +  (num1 + num2));
//         break;
//     case "-":
//         console.log(num1 + " - " + num2 +  " = " +  (num1 - num2));
//         break;
//     case "*":
//         console.log(num1 + " * " + num2 +  " = " +  (num1 * num2));
//         break;
//     case "/":
//         switch(num2)
//         {
//             case 0:
//                 console.log("Cannot divide by zero");
//                 break;
//             default:
//                 console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//                 break;
//         }
//         break;
//     default:
//         console.log("Enter a valid operator");
//         break;
// }


// Q7
// var num = Number(window.prompt("Enter number: "));
// for(var i = 1 ; i <= 10 ; i++)
// {
//     console.log(num + " x " + i + " = " + +(num * i));
// }


// Q8
// var result = "";
// for(var i = 2 ; i <= 10 ; i++)
// {
//     if(i % 2 === 0)
//     {
//         result += i;
//     }
// }
// console.log(result);


// Q9
// var result = 1;
// for(var i = 5 ; i >= 1 ; i--)
// {
//     result *= i;
// }
// console.log(result);


// Q10
// var i = 0;
// while(true)
// {
//     if((i * i) > 50)
//     {
//         console.log(i);
//         break;
//     }
//     i++;
// }


// Q11
// var num1 = Number(window.prompt("Enter first number: "));
// var num2 = Number(window.prompt("Enter second number: "));
// num1 += num2;
// num2 = num1 - num2;
// num1 -= num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);


// Q12
// var age = Number(window.prompt("Enter your age"));
// var hasTicket = window.prompt("Do you have a ticket? (yes/no)").trim().toLowerCase();
// if(age >= 18 || hasTicket === 'yes')
// {
//     console.log("Access granted: true");
// }
// else
// {
//     console.log("Access granted: false");
// }


// Q13
// var num1 = +window.prompt("Enter first number: ");
// var num2 = +window.prompt("Enter second number: ");
// var num3 = +window.prompt("Enter third number: ");
// if(num1 >= num2)
// {
//     if(num1 >= num3)
//     {
//         console.log("Largest number is: " + num1);
//     }
//     else
//     {
//         console.log("Largest number is: " + num3);
//     }
// }
// else if(num2 >= num1)
// {
//     if(num2 >= num3)
//     {
//         console.log("Largest number is: " + num2);
//     }
//     else
//     {
//         console.log("Largest number is: " + num3);
//     }
// }


// Q14
// var workingHours = Number(window.prompt("Enter your working hours: "));
// var hourlyRate = Number(window.prompt("Enter your hourly rate: "));
// if(workingHours > 40)
// {
//     var overTime = workingHours - 40;
//     var regular =  40 * hourlyRate;
//     hourlyRate *= 1.5;
//     var totalSalary = regular + (hourlyRate * overTime);
//     console.log("Regular: $" + regular + ", Overtime: $" + (hourlyRate * overTime) + ", Total: $" + totalSalary);
// }
// else
// {
//     console.log("Regular: $" + (workingHours * hourlyRate) + ", Overtime: $" + 0 + ", Total: $" + (workingHours * hourlyRate));
// }


// Q15
// var weight = Number(window.prompt("Enter your weight(kg): "));
// var height = Number(window.prompt("Enter your height(m): "));
// var bmi = weight / (height * height);
// if(bmi < 18.5)
// {
//     console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
// }
// else if(bmi < 25)
// {
//     console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
// }
// else if(bmi < 30)
// {
//     console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
// }
// else
// {
//     console.log("BMI: " + bmi.toFixed(2) + " - Obese");
// }


// Q16
// var amount = Number(window.prompt("Enter the amount: "));
// var tax = amount * (10 / 100);
// var discount = 0;
// if(amount > 100)
// {
//     discount = amount * (5 / 100);
// }
// var totalPrice = (amount + tax) - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + totalPrice);


// Q17
// var operation = Number(window.prompt("Enter the operation: "));
// switch (operation)
// {
//     case 1:
//         var currentBalance = +window.prompt("Enter your current balance: ");
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         var amount = +window.prompt("Enter your amount: ");
//         var currentBalance = +window.prompt("Enter your current balance: ");
//         var newBalance = currentBalance - amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + newBalance);
//         break;
//     case 3:
//         var amount = +window.prompt("Enter your amount: ");
//         var currentBalance = +window.prompt("Enter your current balance: ");
//         var newBalance = currentBalance + amount;
//         console.log("Deposited $" + amount + ". New balance: $" + newBalance);
//         break;
//     default:
//         console.log("Enter a valid operation");
//         break;
// }


// Q18
// var result = ""
// for(var i = 1 ; i <= 100 ; i++)
// {
//     if(i % 3 === 0 && i % 5 !== 0)
//     {
//         result += " Fizz";
//     }
//     else if(i % 5 === 0 && i % 3 !== 0)
//     {
//         result += " Buzz";
//     }
//     else if(i % 5 === 0 && i % 3 === 0)
//     {
//         result += " FizzBuzz";
//     }
//     else
//     {
//         result += " ";
//         result += i;
//     }
// }
// console.log(result);


// Q19
// var rowsNumber = Number(window.prompt("Enter number of rows: "));
// for(var i = 1 ; i <= rowsNumber ; i++)
// {
//     var row = "";
//     for(var j = 1 ; j <= i ; j++)
//     {
//         row += "*";
//     }
//     console.log(row);
// }


// Q20
// var num = window.prompt("Enter number: ");
// var sum = 0;
// for(var i = 0 ; i < num.length ; i++)
// {
//     sum += Number(num[i]);
// }
// console.log("Sum of digits: " + sum);