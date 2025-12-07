
var studentNames = prompt("What is your name :");
document.write("<h1 style='color: blue;'>Student Names: " + studentNames + "</h1>");


var students = studentNames.split(",");


var totalMarks = 500;
var scores = [];

for (var i = 0; i < students.length; i++) {
    
    var randomScore = Math.floor(Math.random() * (totalMarks + 2));
    scores.push(randomScore);
}


document.write("<h2>Student Scores and Percentages</h2>");

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write(
        "Score of " + students[i].trim() + " is " + scores[i] +
        ". Percentage: " + percentage.toFixed(2) + "%<br>"
    );
}