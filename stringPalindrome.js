function isPalindrome(str)
{
    str = str.toUpperCase() // Convert the string to uppercase to make the palindrome check case-insensitive
    console.log(`Original string: ${str}`)
    // Reverse the string by splitting it into an array of characters, reversing the array, and joining it back into a string
    let strRev = str.toUpperCase().split("").reverse().join("") 
    console.log(`Reversed string: ${strRev}`)
    return str===strRev
}
console.log(isPalindrome("madam"))
console.log(isPalindrome("racecar"))
console.log(isPalindrome("apple"))