const currentTime = document.getElementById("time-text");


function updateClock(){
    const clock = new Date();

    const hour = clock.getHours().toString().padStart(2,0);
    const minutes = clock.getMinutes().toString().padStart(2,0);
    const seconds = clock.getSeconds().toString().padStart(2,0);

    const presentTime = `${hour}:${minutes}:${seconds}`;

    currentTime.textContent=presentTime;


}

updateClock();
setInterval(updateClock,1000);