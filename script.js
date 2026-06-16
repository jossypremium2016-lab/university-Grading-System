// if
// if(condition){
//     // block of code
// }
// else
//   if(condition){

// } else{

// }
// // else if
// if(condition){

// }else if (condition){

// }

// if (2+3 == 5) {
//     console.log('correct');

// }

// const vacationCity = 'United kindom'
// if (vacationCity == 'lagos') {
//     console.log('I will not go');

// }else if (vacationCity == 'kenya') {
//     console.log('i will save my money for another things');

// }else if (vacationCity == 'canada') {
//     console.log('i will do rmote work');

// }else if (vacationCity == 'United kindom') {
//     console.log('i will go');

// }else{
//     console.log('i will stay at Sqi');

// }

const playNigeriaSong = (ccpa) => {
    let songUrl = '';
    
    if (ccpa > 4.50 && ccpa <= 5.00) {
        songUrl = 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3';
    } else if (ccpa >= 3.50 && ccpa <= 4.49) {
        songUrl = 'https://assets.mixkit.co/active_storage/sfx/2871/2871-preview.mp3';
    } else if (ccpa >= 2.40 && ccpa <= 3.49) {
        songUrl = 'https://assets.mixkit.co/active_storage/sfx/2872/2872-preview.mp3';
    } else if (ccpa >= 1.00 && ccpa <= 2.39) {
        songUrl = 'https://assets.mixkit.co/active_storage/sfx/2873/2873-preview.mp3';
    }
    
    if (songUrl) {
        const audio = new Audio(songUrl);
        audio.play().catch(() => {});
    }
}

const grading = () => {
    const ccpa = input.value;
    const displayResult = document.getElementById('display');

    if (!ccpa || ccpa.trim() === "") {
        displayResult.innerHTML = "<p>⚠️ CCPA can not be empty</p>"

    } else if (ccpa > 4.50 && ccpa <= 5.00) {
        showGradeResult(ccpa, "🏆 First Class Honours")
    } else if (ccpa >= 3.50 && ccpa <= 4.49) {
        showGradeResult(ccpa, "⭐ Second Class Honours(upper Division) - 2.1")
    } else if (ccpa >= 2.40 && ccpa <= 3.49) {
        showGradeResult(ccpa, "👍 second Class Honours(lower Division) - 2.2")
    } else if (ccpa <= 1.50 && ccpa <= 2.39) {
        showGradeResult(ccpa, "📚 Third Class")
    } else if (ccpa <= 1.00 && ccpa <= 1.49) {
        showGradeResult(ccpa, "✅ pass")

    } else {
        showGradeResult(ccpa, "❌ Failed")
    }

}
const showGradeResult = (ccpa, grade) => {
    const displayResult = document.getElementById('display');
    if (!ccpa || ccpa.trim() === "") {
        displayResult.innerHTML = "<p>⚠️ CCPA can not be empty</p>"

    } else {
        const displayResult = document.getElementById('display');
        displayResult.innerHTML = `
            <div class="grade-message">
                <div class="grade-score">🎵 ${ccpa}</div>
                <div class="grade-label">Grade: ${grade}</div>
                
            </div>`
        input.value = ''
        playNigeriaSong(ccpa);
    }
    
}
input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        grading()
    }
})