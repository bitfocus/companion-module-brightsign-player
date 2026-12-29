const filename = {
	type: 'textinput',
	id: 'filename',
	label: 'File name',
	default: '',
	useVariables: true,
}

const COMMANDS = {
	PAUSE: 'Pause',
	RESUME: 'Resume',
	REBOOT: 'Reboot',
	STOP: 'Stop and freeze',
	STOPCL: 'Stop and clear',
}

const FILE_COMMANDS = {
	PLAY: 'Play and freeze',
	PLAYCL: 'Play and clear',
	LOOP: 'Loop',
	LOOPS: 'Loop seamless (no audio in video)',
	SEARCH: 'Check if file is present',
}

export function getActions(instance) {
	const send = (command) => instance.player?.send(command)
	const actions = {
		CUSTOM: {
			name: 'Custom command',
			options: [{ type: 'textinput', id: 'custom', label: 'Command', default: '', useVariables: true }],
			callback: ({ options }) => send(options.custom),
		},
		VOLUME: {
			name: 'Set Volume in percentage',
			options: [{ type: 'number', id: 'volume', label: 'Volume', default: 50, min: 0, max: 100 }],
			callback: ({ options }) => send(`VOLUME ${options.volume}`),
		},
	}
	for (const [command, name] of Object.entries(COMMANDS)) {
		actions[command] = { name, options: [], callback: () => send(command) }
	}
	for (const [command, name] of Object.entries(FILE_COMMANDS)) {
		actions[command] = {
			name,
			options: [filename],
			callback: ({ options }) => send(options.filename ? `${command} ${options.filename}` : command),
		}
	}
	return actions
}
