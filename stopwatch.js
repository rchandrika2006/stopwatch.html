let timerDisplay = document.querySelector(".timerDisplay");
let stopBtn = document.getElementById('stopBtn');
let startBtn = document.getElementById('startBin');
let resetBtn = document.getElementById('resetBin');

let msec = 0;
let secs = 0;
let mins = 0;

let timerId = null;
startBtn.addEventListener('click', function(){
    if(timerId  !== null){
        clearInterval(timerId);
    }
    timerId = setInterval(starttimer,10);
    });

    stopBtn.addEventListener('click',function(){
        clearInterval(timerId);
    });

    resetBtn.addEventListener('click',function(){
        clearInterval(timerId);
        timerDisplay.innerHTML = '00:00:00';
        msec = secs = mins = 0;

    });
    function starttimer(){
        msec++;
        if(msec == 100){
            msec = 0;
            secs++;
            if(secs == 60){
                secs = 0;
            mins++;

            }
        } 
        let msecString = msec <10 ?'0$(msec)':msec;
        let secsString = msec <10 ?'0$(secs)':msec;
        let minsString = mins <10 ?'0$(mins)':msec;
        timerDisplay.innerHTML = '$(minsString) :  $(secString) :  $(msecString)';
    }
    
    
    


    






        







    
        
    
