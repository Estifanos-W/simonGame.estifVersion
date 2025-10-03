var gamePattern = []
var userClickedPattern = []
level = 0
var colors = ["red", "blue", "green", "black", "yellow"]
var started = false
function nextStep() {
    userClickedPattern = []
    randomNo = Number(Math.floor(Math.random() * 5))
    randomColor = colors[randomNo]
    gamePattern.push(randomColor)
    console.log(gamePattern)
    level++
    $(".btn-success").text("Level:" + level)
    $("#" + randomColor).fadeOut(100).fadeIn(100);
    playSound(randomColor)
    animatePress(randomColor)
}
$(".btn-success").on("click", function () {
    if (!started) {
        $(".body").removeClass("wrong")
        $("#info").hide()
        nextStep()
        started = true
    }
})

$(".btnn").on("click", function () {
    if (!started) { return }
    var clickedColor = $(this).attr("id")
    $("#" + clickedColor).fadeOut(100).fadeIn(100);
    userClickedPattern.push(clickedColor)
    console.log(userClickedPattern)
    playSound(clickedColor)
    animatePress(clickedColor)
    checkAnswer(userClickedPattern.length - 1)
})
function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        if (gamePattern.length === userClickedPattern.length) {
            setTimeout(nextStep, 1000)
            userClickedPattern = []
        }
    } else {
        wrong()
        startOver()
        return
    }
}

function playSound(sound) {
    var audio = new Audio("sounds/" + sound + ".mp3");
    audio.play()
}
function animatePress(currentColour) {
    $("#" + currentColour).addClass("pressed");
    setTimeout(function () {
        $("#" + currentColour).removeClass("pressed")
    }, 100)
}
function wrong() {
    $(".body").addClass("wrong")
    playSound("wrong")
    $("#title").text("Game Over,You have reached level-" + level)
    $(".btn-success").text("Play again")
}
function startOver() {
    started = false
    level = 0
    gamePattern = []
    userClickedPattern = []
    $("#info").show()
}
$("#info").on("click", function () {
    alert("Simon Game Instructions:\n\n1. Press Start.\n2. Watch the pattern.\n3. Repeat the pattern by clicking the buttons.\n4. Each round adds one more step.\n5. If you mess up, the game ends.");
});