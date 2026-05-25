const browserVersion = "Chrome"
function getBrowserVersion()
{
    if(browserVersion=="Chrome")
    {
        var browserVersion
        console.log("Value inside if block "+browserVersion)
    }
    //Due to hoisting, value is undefined
    console.log("Value outside if block "+browserVersion)
}
getBrowserVersion()
