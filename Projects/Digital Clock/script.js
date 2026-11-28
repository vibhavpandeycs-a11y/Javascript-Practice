const clock = document.getElementById("current-time")

setInterval(()=> {
    const currentDate = new Date();
    const currentTime = currentDate.toLocaleTimeString();
    clock.textContent = currentTime;
}, 1000);
