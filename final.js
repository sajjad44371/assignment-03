/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var amountOfLand = area / 2;
console.log(amountOfLand);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if(money >= 25000) {
    console.log("Laptop");
} else if(money >= 10000) {
    console.log("Cycle");
} else {
    console.log("Chocolate ");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here

for(var i = 1; i <= lastDay; i++) {
    if(i % 3 === 0) {
        var medicineDate = i;
        console.log(medicineDate + " " + "-" + " " + "medicine");
    } else {
        var restDate = i;
        console.log(restDate + " " + "-" + " " + "rest");
    }
}



/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

if(fileName.includes(".pdf") || fileName.includes(".docx") || fileName[0].includes("#")) {
    console.log("Store");
} else {
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { 
    name: "jhanku" , 
    roll: 1014 ,
    department: "cse" 
};
//write your code here
console.log(student.name.toLowerCase() + student.roll + "." + student.department.toLowerCase() + "@ph.ac.bd");


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var currentSalary = startingSalary;

for(var i = 1; i <=experience; i++) {
    currentSalary = currentSalary + currentSalary * 5 / 100;
}

console.log(currentSalary.toFixed(2));
