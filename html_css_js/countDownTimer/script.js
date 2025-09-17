const endDate= new Date("25 jan ,2025 17:00:00").getTime();
const startDate=new Date().getTime();

let x = setInterval(function updateTimer() {
    const now = new Date().getTime();

    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    //calculate days,hours,minutes,seconds
    //1day=24*60*60*1000ms
    const oneDayInMillis = (24*60*60*1000);
    const oneHourInMillis= (60*60*1000);
    const oneMinInMillis = (60*1000);
    const oneSecInMillis = (1000);

    const days = Math.floor( distancePending/(oneDayInMillis));

    const hrs = Math.floor((distancePending % (oneDayInMillis)/(oneHourInMillis)));

    const mins = Math.floor((distancePending % (oneHourInMillis))/(oneMinInMillis));
    
    const secs = Math.floor((distancePending % (oneMinInMillis))/(oneSecInMillis));

//populate in ui
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hrs;
    document.getElementById("minutes").innerHTML = mins;
    document.getElementById("seconds").innerHTML = secs;

// calculating progress bar using percentage
    const totalDitance=endDate-startDate;
    const percentageDistance = (distanceCovered/totalDitance)*100;
    

//set width for progress bar

    document.getElementById("progress-bar").style.width = percentageDistance + "%";

    if(distancePending<0){
        clearInterval(x);
        document.getElementById("countdown").innerHTML="EXPIRED";
        document.getElementById("progress-bar").style.width="100%";
    }

}
,1000);
