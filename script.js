const tvShows = ["One Piece", "Breaking Bad", "Attack On Titan", "Sons of Anarchy", "Dexter", "The Sopranos", "Lost", "Better Call Saul", "Snowfall", "Prison Break"];

tvShows.sort();

for (let i = 0; i < tvShows.length; i++) {
    document.getElementById('output').innerHTML += "<li>" + (i + 1) + ". " + tvShows[i] + "</li>";
}
