input.onButtonPressed(Button.A, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    if (randint(0, 3) == 1) {
        basic.showLeds(`
            . . # # .
            . # . # #
            # . # . #
            # # . # .
            . # # . .
            `)
    } else if (randint(0, 3) == 2) {
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            . # . # .
            `)
    } else {
        basic.showLeds(`
            # # # # .
            # . . # #
            # . . . #
            # . . . #
            # # # # #
            `)
    }
})
basic.forever(function () {
	
})
