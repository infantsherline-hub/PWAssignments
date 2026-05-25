//variable declaration
let browserName = "Safari"
let testType ="smok"
//calling function
launchBrowser()
runTests()
//function with if
function launchBrowser()
{
    if(browserName=="Chrome")
    {
        console.log("Chrome is the browser name")
    }
    else if(browserName=="Firefox")
    {
        console.log("Firefox is the browser name")
    }
    else if(browserName=="Safari")
    {
       console.log("Safari is the browser name") 
    }
    else
    {
        console.log("Browser name undefined")
    }
}
//function with switch
function runTests()
{
    switch(testType)
    {
        case "smoke":
            console.log("Test run type is Smoke")
            break
        case "regression":
            console.log("Test run type is Regression")
            break
        case "sanity":
            console.log("Test run type is Sanity")
            break
        default:
            console.log("Not a valid test run type")
            break
    }
}
