(function startApp(){
    document.getElementById("screen1").style.display = "block";
    document.getElementById("screen2a").style.display = "none";
    document.getElementById("screen2b").style.display = "none";
    document.getElementById("screen3").style.display = "none";
    document.getElementById("howManyPlayers").addEventListener("change", createTextInput);
})();

function createTextInput(){
    var selected = document.getElementById("howManyPlayers").selectedIndex;
    var numberOfPlayers = document.getElementById("howManyPlayers").options[selected].value;
    document.getElementById("howManyPlayers").style.display = "none";
    document.getElementById("question").innerHTML = "Enter names of players:"
    var docfragment = document.createDocumentFragment();
    var inputElement;
    var myButton;
    for (i = 0; i < numberOfPlayers; i = i + 1) {
        inputElement = document.createElement("input");
        inputElement.setAttribute("type", "text");
        inputElement.setAttribute("class", "nameInput");
        inputElement.setAttribute("id", "playerName" + i);
        inputElement.setAttribute("value", "Name of Player " + (i + 1));
        inputElement.onclick = function (){
            this.value = "";
        }; 
        docfragment.appendChild(inputElement);
        docfragment.appendChild(document.createElement("br"));
        docfragment.appendChild(document.createElement("br"));
    }
    myButton = document.createElement("input");
    myButton.setAttribute("type", "button");
    myButton.setAttribute("value", "Submit Names");
    myButton.setAttribute("id", "submitNames");
    myButton.onclick = function (){
        storePlayers(numberOfPlayers);
    };
    docfragment.appendChild(myButton);
    document.querySelector("#screen1").appendChild(docfragment);
}

function storePlayers(numberOfPlayers){
    function Player(name){
        this.name = name;
    } 
    Player.prototype.setTime = function(bestTime, totalTime, numberOfRounds){
        this.bestTime = bestTime;
        this.averageTime = totalTime / numberOfRounds;
    }
    var i, players = [];
    for (i = 0; i < numberOfPlayers; i++) {
        players[i] = new Player(document.getElementById("playerName" + i).value);
    }
    createGame(players, 10);
}

function createGame(players, roundsPerPlayer){
    document.getElementById("screen1").style.display = "none";
    document.getElementById("screen2a").style.display = "block";
    document.getElementById("screen2b").style.display = "block";
    showAsButton("Start Game");
    var timesClicked = 1, oneSet = roundsPerPlayer + 1,
    createdTime, reactionTime, totalTime = 0, bestTime = 0,
    numberOfPlayers = players.length,
    playerNumber = 0,
    status = "button";
    document.getElementById("answer").onclick = function (){
        switch (status) {
            case "button":

            case "shape":

        }
    };
}