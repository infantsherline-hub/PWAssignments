function returnLastStringLength(str)
{
    //Trim the string to remove spaces and splitting based on space to get words stored in array
    let str1 = str.trim().split(" ")
    console.log(`After split string Array: ${str1}`)
    let lastString = str1[str1.length-1]
    console.log(`Last string: ${lastString}`)
    console.log(`Last string length: ${lastString.length}`)
}
returnLastStringLength("Hello world")
returnLastStringLength(" fly me to the moon ")