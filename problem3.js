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
