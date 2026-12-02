const olympicTimer = setInterval(()=> {
    const timerDisplay = document.getElementById("timer")
    const olympicTime = new Date(2028,7,14).getTime();
    const currentTime = new Date();
    let timeLeft = olympicTime - currentTime;

    if (timeLeft <= 0) {
        timerDisplay.textContent = "OLYMPIC GAMES HAVE STARTED 🎉🎉";
        clearInterval(olympicTimer);
    }
    else {
        let day = Math.floor(timeLeft/(1000*60*60*24));
        timeLeft %= (1000*60*60*24);
        let hour = Math.floor(timeLeft/(1000*60*60));
        timeLeft %= (1000*60*60);
        let min = Math.floor(timeLeft/(1000*60));
        timeLeft %= (1000*60);
        let sec = Math.floor(timeLeft/1000);

        timerDisplay.textContent = `${day} DAYS ${hour} HOURS ${min} MINUTES ${sec} SECONDS`;
    }

}, 1000)