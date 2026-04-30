input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Sad)
    servos.P0.setAngle(0)
    basic.pause(200)
    servos.P0.setAngle(120)
    basic.showIcon(IconNames.No)
})
servos.P0.setRange(0, 180)
servos.P0.setAngle(90)
basic.forever(function () {
    basic.showIcon(IconNames.SmallHeart)
})
