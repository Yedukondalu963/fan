let wings = document.getElementById("wings");
function setSpeed(val)
{
    if(val==0)
        wings.style.animation = "none";
    else if(val==1)
        wings.style.animation = "rotfan 1s linear infinite";
    else if(val==2)
        wings.style.animation = "rotfan 0.5s linear infinite";
    else if(val==3)
        wings.style.animation = "rotfan 0.2s linear infinite";
}