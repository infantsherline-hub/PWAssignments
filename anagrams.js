//with strict equality operator "==="
function areAnagrams(str1, str2)
{
    // Convert both strings to lowercase, split into characters, sort, and join back and trim the spaces
    str1 = str1.toLowerCase().split("").sort().join("").trim()   
    console.log(`First string: ${str1}`)
    str2 = str2.toLowerCase().split("").sort().join("").trim()
    console.log(`Second string: ${str2}`)
    if(str1 === str2)
    {
        console.log("The strings are anagrams.")
    }
    else
    {
        console.log("The strings are not anagrams.")
    }
}
areAnagrams("Listen", "Silent") // The strings are anagrams.
areAnagrams("COnverSation", "voices rant on")   // The strings are anagrams.
areAnagrams("Hello", "World") // The strings are not anagrams.  
areAnagrams("", "abc") // The strings are not anagrams.
//with includes
function areAnagrams1(str1, str2)
{
    // Convert both strings to lowercase, split into characters, sort, and join back and trim the spaces
    str1 = str1.toLowerCase().split("").sort().join("")   
    console.log(`First string: ${str1}`)
    str2 = str2.toLowerCase().split("").sort().join("")
    console.log(`Second string: ${str2}`)
    //Trying to use trim inside includes
    if(str1.includes(str2.trim()))
    {
        console.log("The strings are anagrams.")
    }
    else
    {
        console.log("The strings are not anagrams.")
    }
}
areAnagrams1("Listen", "Silent") // The strings are anagrams.
areAnagrams1("COnverSation", "voices rant on")   // The strings are anagrams.
areAnagrams1("Hello", "World") // The strings are not anagrams.  
areAnagrams("", "abc") // The strings are not anagrams.
