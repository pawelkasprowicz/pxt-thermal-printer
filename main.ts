
serial.redirect(
    SerialPin.P14,
    SerialPin.P13,
    BaudRate.BaudRate9600
)

serial.setTxBufferSize(128)
serial.setRxBufferSize(128)

function sendHex(data: string) {
    serial.writeBuffer(Buffer.fromHex(data))
}

input.onButtonPressed(Button.A, function () {
    // Inicjalizacja
    sendHex("1B40")

    // Wyśrodkowanie
    sendHex("1B6101")

    // Podwójna wielkość i pogrubienie
    sendHex("1B2138")
    serial.writeString("MICROBIT\n")

    // Normalna czcionka
    sendHex("1B2100")
    serial.writeString("TEST ESC/POS\n")

    // Grafika - usmiechnieta buzka
    sendHex("1D76300302001000")
    sendHex("07E0181820044002400284218421800180019009881187E140022004181807E0")

    // Wysuniecie papieru o 10 mm
    sendHex("1B4A50")

    // Przywrocenie ustawien
    sendHex("1B40")

    basic.showIcon(IconNames.Heart)
})

basic.showIcon(IconNames.Yes)