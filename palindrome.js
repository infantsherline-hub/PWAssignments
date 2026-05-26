let str = "Mada"
let strRev
let lower = str.toLowerCase()
isPalindrome()
function isPalindrome()
{
    strRev = lower.split("").reverse().join("")
    console.log("Reversed string "+strRev)
    if(lower==strRev)
    {
        console.log("Is Palindrome")
    }
    else
    {
        console.log("Not palindrome")
    }
}