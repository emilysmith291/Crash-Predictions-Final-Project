// Plays the car crash recording (public/sounds/car-crash.mp3) when
// "Estimate risk" is clicked. Source: "Car Crash Swerving and Crash" by
// rsf_studios (Pixabay, #592672).
let audio: HTMLAudioElement | null = null;

export function playCrash() {
  try {
    audio ??= Object.assign(new Audio("/sounds/car-crash.mp3"), { preload: "auto", volume: 0.6 });
    audio.currentTime = 0; // restart if clicked again while still playing
    void audio.play().catch(() => {});
  } catch {
    // Sound is a nice-to-have; never block the prediction.
  }
}
