export const DEFAULT_PORT = 5000

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the player',
			width: 6,
			default: '',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'UDP port',
			description: 'The port the presentation or script receives commands on',
			width: 6,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
	]
}
