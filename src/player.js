import { InstanceStatus, UDPHelper } from '@companion-module/base'

/** Sends plain text commands. Players don't answer in a way that can be received here. */
export class Player {
	#udp
	#events

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the player')
			return
		}
		this.#udp = new UDPHelper(host, port)
		this.#udp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#udp.on('error', (err) => events.onLog('error', `Network error: ${err.message}`))
	}

	destroy() {
		this.#udp?.destroy()
	}

	send(command) {
		if (!this.#udp || !command) return
		this.#events.onLog('debug', `Sending: ${command}`)
		this.#udp.sendAsync(command).catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}
}
