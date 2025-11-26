

function setup(){
    showHide("Home","Form")
    showHide("Home","Submitted")
}
function showHide(show,hide){
    document.getElementById(hide).style.display = "none"
    document.getElementById(show).style.display = "inline"
}
setup()

function startForm(){
    showHide('Form','Home')
    var music = document.getElementById("Music")
    music.play()
}

function submitForm(){

    var data = [];

    var fname = document.getElementById("fname");
    var lname = document.getElementById("lname");
    var email = document.getElementById("email");
    var bemail = document.getElementById("bemail");
    var wrongdoings = document.getElementById("wrongdoings");
    var date = document.getElementById("date");
    var severity = document.getElementById("severity");
    var anger = document.getElementById("anger");
    var forgive = document.getElementById("forgive");

    data.push(fname);
    data.push(lname);
    data.push(email);
    data.push(bemail);
    data.push(wrongdoings);
    data.push(date);
    data.push(severity);
    data.push(anger);
    data.push(forgive);

    rawData = [];
    for(var i = 0; i < data.length; i++){
        rawData.push(data[i].value)
    }

    //Parameter checks
    //1. All feilds filled out DONE
    //2. Emails aren't matching DONE
    //3. Date isnt in the future DONE

    //1.
    for(var i = 0; i < data.length; i++){
        if(data[i].value == ""){
            if(data[i].id != "forgive"){
                window.alert("Please fill out all fields!")
                return
            }
        }
    }
    //2. 
    if(data[2].value == data[3].value){
        window.alert("Emails cannot be matching!")
        return
    }

    //3.
    var date = new Date()
    var formDate = new Date(rawData[5])
    if(formDate > date){
        window.alert("Please enter a date before today!")
        return
    }

    //Constructing email
    var openingLine = "Hi " + rawData[0] + ","
    var openingParagraph = "This message is to inform you that a complaint has been filed against you by "+
                            rawData[1] + 
                            ". Please reveiw the following report before penalties are applied."
    var heading1 = "Incident Report."
    var dateLine = "In regards to the offense commited on: " + rawData[5]
    var crimeLine = "For the crimes of: " + rawData[4]

    //Severity
    //0-25 This is only a minor offence and
    //25-50 This is a serious offence and
    //50-75 This is a major offence and
    //75-100 You really fucked up this time bub
    
    var severityLine = ""
    if(rawData[6] < 25){
        severityLine = "This is only a minor offence."
    }
    else if(rawData[6] > 25 && rawData[6] < 50){
        severityLine = "This is a serious offence."
    }
    else if(rawData[6] > 50 && rawData[6] < 75){
        severityLine = "This is a major offence."
    }
    else if(rawData[6] > 75){
        severityLine = "You really fucked up this time bub."
    }
    else{
        severityLine = "This is bad."
    }

    //Anger
    //0-25 She is annoyed
    //25-50 She is angry
    //50-75 Her day is ruined 
    //75-100 You've ruined her life
    var angerLine = ""
    if(rawData[7] < 25){
        angerLine = "She is annoyed."
    }
    else if(rawData[7] > 25 && rawData[7] < 50){
        angerLine = "She is angry."
    }
    else if(rawData[7] > 50 && rawData[7] < 75){
        angerLine = "Her day is ruined."
    }
    else if(rawData[7] > 75){
        angerLine = "You've ruined her life."
    }
    else{
        angerLine = "She is mad."
    }

    //Forigveness
    //True = She has chosen to forgive you on the conditions: 
    //False = You made a real mess this time. Your relationship is done for.
    var forigvenessLine = ""
    if(rawData[8] == ""){
        forigvenessLine = "You made a real mess this time. Your relationship is done for. There is nothing you can do for her to forigve you."
    }
    else{
        forigvenessLine = "She has chosen to forgive you on the conditions: "  + rawData[8]
    }
    window.alert(openingLine+
                openingParagraph+
                heading1+
                dateLine+
                crimeLine+
                severityLine+
                angerLine+
                forigvenessLine)
    
    var params = {
        email : rawData[3],
        openingLine : openingLine,
        openingParagraph : openingParagraph,
        heading1 : heading1,
        dateLine : dateLine,
        crimeLine : crimeLine,
        severityLine : severityLine,
        angerLine : angerLine,
        forigvenessLine : forigvenessLine

    }

    emailjs.send("service_1d309s8","template_ks3upb6",params);

    for(var i = 0; i < data.length; i++){
        data[i].value = "";
    }

    //showHide("Submitted","Form")
    

}