const mark = 25
let grade
switch(true)
{
    case(mark>=90):
        grade = "A"
        break
    case(mark>=80):
        grade = "B"
        break
    case(mark>=70):
        grade = "C"
        break
    case(mark>=60):
        grade = "D"
        break
    case(mark>=50):
        grade = "E"
        break
    default:
        grade = "F"
        break
}   
console.log(grade)