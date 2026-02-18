document.getElementById("stylehead").style.color = "blue";

function stopClock(){

    alert("Clock stopped");
    clearInterval(clockst);

    setTimeout(() => {
        clockst = setInterval(updateTime, 1000);
    }, 5000)

}
function updateTime(){
    const now = new Date();
    const timeString = now.toLocalTimeString();
    const timeElement = doccument.getElementById("time");
    timeElement.textContent = timeString;
}
clockst = setInterval(updateTime, 1000);

function goToFacebook(){
    const windowObj = window.open("https://www.facebook.com/", "_blank");
    setTimeout(() => {
        windowObj.location.replace("http://127.0.0.1:5500/fakepage.html");
    }, 5000)
}
function Dad(){
    const d=new Date();
    let H=d.getHours();
    let greeting;
    if (H < 12) {
        greeting = "Good Morning, hope you have a nice day!";
    } else if (H < 18) {
        greeting = "Good Afternoon, keep it up!";
    } else if (H < 22) {
        greeting = "Good Evening, you did it well!";
    } else {
        greeting = "Good Night, have a sweat dream!";
    }

    document.getElementById("R").innerHTML= greeting;
}