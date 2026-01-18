document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const startScreen = document.getElementById('start-screen');
    const countdownScreen = document.getElementById('countdown-screen');
    const mainContent = document.getElementById('main-content');
    const countdownText = document.getElementById('countdown-text');
    const bgMusic = document.getElementById('bg-music');
    const heartsContainer = document.getElementById('hearts-container');

    // Envelope Click Event
    startBtn.addEventListener('click', () => {
        // Add class to open envelope
        startBtn.classList.add('open');

        // Start transition to sun background via overlay
        document.getElementById('bg-overlay').classList.add('sun');

        // Delay to let envelope animation play, then start countdown
        setTimeout(() => {
            startScreen.classList.remove('active');
            startCountdown();
        }, 1500); // 1.5 seconds delay for animation
    });

    function startCountdown() {
        countdownScreen.classList.add('active');
        let count = 3;
        countdownText.innerText = count;

        const beepSound = document.getElementById('countdown-beep');
        beepSound.volume = 0.3; // Softer volume

        // Play initial beep
        beepSound.currentTime = 0;
        beepSound.play().catch(() => { });

        const timer = setInterval(() => {
            count--;
            if (count > 0) {
                countdownText.innerText = count;
                // Play beep on each count
                beepSound.currentTime = 0;
                beepSound.play().catch(() => { });
            } else {
                clearInterval(timer);
                showMainContent();
            }
        }, 1000);
    }

    // Lyrics & Visuals Data
    // We can map scene setup to time ranges
    const lyricsData = [
        { start: 0, end: 4.5, text: "Bila kau marah janganlah engkau pergi..." },
        { start: 4.5, end: 10, text: "Tetaplah di sini dengarkanku bernyanyi..." },
        { start: 10.5, end: 12, text: "Uuu..." },
        { start: 12, end: 16, text: "Aku enggak mau jadi mataharimu..." },
        { start: 16.5, end: 21, text: "Karena itu akan membuatku jauh..." },
        { start: 21.5, end: 26, text: "Aku enggak mau jadi bintang-bintangmu..." },
        { start: 26, end: 34, text: "Walau indah itu juga 'kan jauh..." }
    ];

    const lyricElement = document.getElementById('lyric-text');
    const visualsContainer = document.getElementById('visuals-container');

    // State tracker to avoid re-rendering same scene
    let currentScene = 0;

    function showMainContent() {
        countdownScreen.classList.remove('active');
        mainContent.classList.add('active');

        bgMusic.play().then(() => {
            requestAnimationFrame(updateLoop);
        }).catch(error => {
            console.log("Autoplay prevented.");
            createPlayButtonFallback();
        });

        createHearts();
    }

    function updateLoop() {
        if (bgMusic.paused || bgMusic.ended) return;

        const currentTime = bgMusic.currentTime;
        updateLyrics(currentTime);
        updateVisuals(currentTime);

        requestAnimationFrame(updateLoop);
    }

    function updateLyrics(time) {
        const currentLyric = lyricsData.find(l => time >= l.start && time <= l.end);
        if (currentLyric) {
            if (lyricElement.innerText !== currentLyric.text) {
                lyricElement.classList.remove('visible');
                setTimeout(() => {
                    lyricElement.innerText = currentLyric.text;

                    // Specific check for "Uuu..." to be larger
                    if (currentLyric.text === "Uuu...") {
                        lyricElement.classList.add('lyric-large');
                    } else {
                        lyricElement.classList.remove('lyric-large');
                    }

                    lyricElement.classList.add('visible');
                }, 200);
            } else if (!lyricElement.classList.contains('visible')) {
                // Determine class consistency even if text match (edge case)
                if (currentLyric.text === "Uuu...") lyricElement.classList.add('lyric-large');
                else lyricElement.classList.remove('lyric-large');

                lyricElement.classList.add('visible');
            }
        } else {
            lyricElement.classList.remove('visible');
        }
    }

    function updateVisuals(time) {
        // Scene 1: 0 - 4.5s (Nailong Slide Up)
        if (time >= 0 && time < 4.5) {
            if (currentScene !== 1) {
                currentScene = 1;
                visualsContainer.innerHTML = `<img src="nailong/Nailong3.png" class="nailong-scene" alt="Nailong">`;
            }
        }
        // Scene 2: 4.5 - 10s (Foto1 Slide Down)
        else if (time >= 4.5 && time < 10) {
            if (currentScene !== 2) {
                currentScene = 2;
                visualsContainer.innerHTML = `<img src="assets/windy1.jpg" class="foto1-scene" alt="Foto 1">`;
            }
            // Trigger exit animation near end? (e.g. at 9s)
            if (time > 9 && !document.querySelector('.foto1-scene').classList.contains('foto1-exit')) {
                document.querySelector('.foto1-scene').classList.add('foto1-exit');
            }
        }
        // Scene 3: 10 - 12s (Empty / Only Text - CENTERED)
        else if (time >= 10 && time < 12) {
            if (currentScene !== 3) {
                currentScene = 3;
                visualsContainer.innerHTML = ''; // Clear visuals

                // Center the lyrics container for this scene
                document.getElementById('lyrics-container').classList.add('lyrics-center');
            }
        }
        // Scene 4: 12 - 21s (3D Frame Center/Left + Text Right? No, visual Logic only here)
        // User requested: Text RIGHT of frame, and Small Nailong ABOVE text.
        // We need to inject a structure that holds Frame & Placeholder for Text? 
        // Actually, the Lyrics logic updates 'lyricElement' which is inside #lyrics-container.
        // To achieve "Text right of frame", we might need to change layout structure dynamically.
        // Method: Put Frame in #visuals-container. And maybe Move #lyrics-container?
        // Simpler: CSS Layout change.

        else if (time >= 12 && time < 21) {
            if (currentScene !== 4) {
                currentScene = 4;

                // Remove centering class from prev scene
                document.getElementById('lyrics-container').classList.remove('lyrics-center');

                // Scene 4 content: 3D Frame + Text Right

                // Let's make "scene4-container" hold the frame AND the text area?
                // But the lyric updater writes to 'lyric-text'.
                // Ideally, 'lyric-text' stays where it is. We can just display visual on Left.
                // And use CSS to make Main Content Flex Row?

                // Approach: Render the Frame in visualsContainer.
                // Render the "Mini Nailong" in visualsContainer too?
                // User said: "Text right of frame, above text is small Nailong".

                visualsContainer.innerHTML = `
                    <div class="scene4-container">
                        <!-- Left: 3D Frame -->
                        <div class="flip-card-container">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="assets/windy2.jpg" alt="Foto 2">
                                </div>
                                <div class="flip-card-back">
                                    <img src="assets/windy5.jpg" alt="Foto 5">
                                </div>
                            </div>
                        </div>
                        
                        <!-- Right target helper -->
                        <div class="scene4-right">
                            <img src="nailong/Nailong2.png" class="mini-nailong" alt="Mini Nailong">
                        </div>
                    </div>
                `;

                document.body.classList.add('sun-bg');

                const rightContainer = document.querySelector('.scene4-right');
                rightContainer.appendChild(lyricElement);
            }

            // Transient Photo Logic (16.5s - 18.5s) -> 2 seconds duration
            if (time >= 16.5 && time < 18.5) {
                let transientPhoto = document.getElementById('transient-photo');
                if (!transientPhoto) {
                    transientPhoto = document.createElement('img');
                    transientPhoto.id = 'transient-photo';
                    transientPhoto.src = 'assets/windy1.jpg'; // Reusing foto1 as requested
                    transientPhoto.className = 'transient-photo';
                    document.getElementById('visuals-container').appendChild(transientPhoto);
                    // Force reflow
                    void transientPhoto.offsetWidth;
                    transientPhoto.classList.add('visible');
                }
            } else {
                // Remove if exists
                const transientPhoto = document.getElementById('transient-photo');
                if (transientPhoto) {
                    transientPhoto.classList.remove('visible');
                    // Wait for transition then remove
                    setTimeout(() => {
                        if (transientPhoto.parentNode) transientPhoto.remove();
                    }, 1000);
                }
            }
        }
        // Scene 5: 21.5 - 26s ("bintang-bintangmu" - Night transition + Stars)
        else if (time >= 21.5 && time < 26) {
            if (currentScene !== 5) {
                currentScene = 5;

                // Transition to night background via overlay
                const bgOverlay = document.getElementById('bg-overlay');
                bgOverlay.classList.remove('sun');
                bgOverlay.classList.add('night');

                // Switch hearts to stars
                document.body.classList.add('stars-mode');

                // Show photo frame from bottom + star
                // Layout: Text above photo (standard flow is Lyrics then Visuals)
                visualsContainer.innerHTML = `
                    <div class="scene5-container">
                       <div id="scene5-text-placeholder"></div>
                       <div style="position: relative; margin-top: 20px;">
                            <img src="assets/windy3.jpg" class="photo-frame-up" alt="Foto">
                            <div class="star-accent"></div>
                        </div>
                    </div>
                `;

                // Add slide up animation to text
                lyricElement.classList.remove('lyric-large', 'lyrics-center'); // Reset other classes
                lyricElement.classList.add('slide-up-text');

                document.getElementById('scene5-text-placeholder').appendChild(lyricElement);
            }
        }
        // Scene 6: 26 - 34s (Finale with Nailong1 + Photo)
        else if (time >= 26) {
            if (currentScene !== 6) {
                currentScene = 6;

                // Show finale visual: Nailong1 above Photo
                visualsContainer.innerHTML = `
                    <div class="finale-container">
                         <img src="nailong/Nailong1.png" class="finale-nailong" alt="Nailong">
                         <img src="assets/windy4.jpg" class="finale-photo" alt="Foto">
                    </div>
                `;

                // Move lyrics back to main container if needed, or leave them
                document.getElementById('lyrics-container').appendChild(lyricElement);
            }
        }
    }

    function createPlayButtonFallback() {
        const btn = document.createElement('button');
        btn.innerText = "🎵 Play Musik";
        btn.className = "pulse-btn";
        btn.style.marginTop = "10px";
        btn.onclick = () => {
            bgMusic.play().then(() => {
                btn.remove();
                requestAnimationFrame(updateLoop);
            });
        };
        // Append to wherever lyrics currently are or main
        const container = document.getElementById('lyrics-container') || document.querySelector('.scene4-right') || document.getElementById('main-content');
        container.appendChild(btn);
    }

    function createHearts() {
        setInterval(() => {
            // Check if stars mode is active
            const isStarsMode = document.body.classList.contains('stars-mode');

            if (isStarsMode) {
                // Create fixed twinkling star
                const star = document.createElement('div');
                star.classList.add('star');
                // star.innerText = '⭐'; // Removed to use CSS shape
                star.style.left = Math.random() * 100 + "vw";
                star.style.top = Math.random() * 100 + "vh";
                star.style.animationDelay = Math.random() * 2 + "s";
                heartsContainer.appendChild(star);
                // Stars persist, remove after 20s
                setTimeout(() => {
                    star.remove();
                }, 20000);
            } else {
                // Create heart
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.style.left = Math.random() * 100 + "vw";
                const size = Math.random() * 20 + 20;
                heart.style.animationDuration = Math.random() * 3 + 4 + "s";
                heartsContainer.appendChild(heart);
                setTimeout(() => {
                    heart.remove();
                }, 7000);
            }
        }, 500);
    }
});
