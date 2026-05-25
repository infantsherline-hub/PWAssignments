const browserVersion = "Chrome"
function getBrowserVersion()
{
    if(browserVersion=="Chrome")
    {
        let browserVersion
        console.log("Value inside if block "+browserVersion)
    }
    //Let is block scoped so global variable value is taken
    console.log("Value outside if block "+browserVersion)
}
getBrowserVersion()
