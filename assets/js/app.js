"use strict";

document.addEventListener("DOMContentLoaded", function() {

    // album cards

    const albumCards = document.querySelectorAll('.album-card');

    // album cards for hover

    const playButton = document.querySelector('.play-overlay');

    // now playing bar

    const currTitle = document.getElementById('current-title');
    const currArtist = document.getElementById('current-artist');
    const currImg = document.getElementById('current-img');
    const mainPlayBtn = document.getElementById('current-btn');

    let isPlaying = false;

    let currentSong = null;

    // hover in: show play button animation

    const playBtn = card.querySelector('.play-overlay');
    const img = card.querySelector('img');

    card.addEventListener('mouseenter', function() {
        card.classList.add('hovered');

        playBtn.style.opacity = '1';
        playBtn.style.transform = 'translateY(0)';

        img.style.filter = 'brightness(0.7)';
    });

    // hover out: hide play button

    card.addEventListener('mouseleave', function() {
        // remove hover class
        card.classList.remove('hovered');
        playBtn.style.opacity = '0';
        playBtn.style.transform = 'translateY(8px)';

        img.style.filter = 'brightness(1)';
    });
});

playButton.forEach(function(button) {

    button.addEventListener('click', function(event) {

        // stop event from bubbling up

        event.stopPropagation();

        // get parent card

        const card = button.closest('.music-card');

        // get song info
        card.getAttribute('data-title');
        card.getAttribute('data-artist');
        card.getAttribute('img').src;

        // update now playing bar

        currTitle.textContent = title;
        currArtist.textContent = artist;
        currImg.src = imageSrc;

        // set playing state

        isPlaying = true;
        currSong = title;

        // console log for testing

        console.log('Now playing: ' + title + ' by ' + artist);
    });
});

// main play/pause button

mainPlayBtn.addEventListener('click', function() {
    if (isPlaying) {
        // pause
        isPlaying = false;
        mainPlayBtn.textContent = '▶︎';
        console.log('Pause');
    } else {
        // play
        isPlaying = true;
        mainPlayBtn.textContent = '❚❚';
        console.log('Playing');
    }
});