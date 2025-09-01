const maxNum = 6;
const minNum = 1;

for (let i = 0; i < 10; i++) {
    console.log(`------------------------------------`);

    const playerNumber = Math.floor(Math.random() * 6) + 1;
    const computerNumber = Math.floor(Math.random() * 6) + 1;

    console.log(`Round ${i + 1}`);

    console.log(`${playerNumber} - ${computerNumber}`);

    if (playerNumber > computerNumber) {
        console.log(`Player wins`);
    } else if (playerNumber < computerNumber) {
        console.log(`Computer wins`);
    } else {
        console.log(`Draw`);
    }
}