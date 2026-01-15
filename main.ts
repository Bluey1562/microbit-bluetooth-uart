/**
 * Simple Bluetooth UART Library
 */

//% color="#1E90FF" weight=100 icon="\uf293"
namespace btUART {

    //% blockId=bt_start_uart
    //% block="Bluetooth start UART"
    export function startUART() {
        bluetooth.startUartService()
        basic.showIcon(IconNames.Bluetooth)
    }

    //% blockId=bt_send_text
    //% block="Bluetooth send text %text"
    export function sendText(text: string) {
        bluetooth.uartWriteString(text)
    }

    //% blockId=bt_on_received
    //% block="on Bluetooth data received"
    export function onReceived(handler: () => void) {
        bluetooth.onUartDataReceived(
            serial.delimiters(Delimiters.NewLine),
            handler
        )
    }

    //% blockId=bt_read_text
    //% block="Bluetooth read text"
    export function readText(): string {
        return bluetooth.uartReadUntil(
            serial.delimiters(Delimiters.NewLine)
        )
    }
}
