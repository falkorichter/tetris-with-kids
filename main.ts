class TwoByOne {
    x: number
    y: number
    direction: string
    constructor(x: number, y: number, direction: string) {
        this.x = x
        this.y = y
        this.direction = direction
    }
    
}

//  Default value
let spielfeld = [
    [0, 0, 0, 0, 0], // Row 0
    [0, 0, 0, 0, 0], // Row 1
    [0, 0, 0, 0, 0], // Row 2
    [0, 0, 0, 0, 0], // Row 3
    [0, 0, 0, 0, 0]  // Row 4
];

let firstBlock = new TwoByOne(1, 1, "down")
let secondBlock = new TwoByOne(4, 1, "down")
let blocks = [firstBlock, secondBlock]
for (let block of blocks) {
    spielfeld[block.x][block.y] = 1
    if (block.direction == "down")
        spielfeld[block.x][block.y-1] = 1
}
basic.forever(function on_forever() {
    basic.clearScreen();
    basic.pause(100);
    // Loop through the 5 rows (y)
    for (let y = 0; y < 5; y++) {
        // Loop through the 5 columns (x)
        for (let x = 0; x < 5; x++) {

            // Check if the current cell in our spielfeld is 1
            if (spielfeld[y][x] === 1) {
                led.plot(x, y);
            }
        }
    }
    // Small pause to keep the processor happy
    basic.pause(100);
    
})
