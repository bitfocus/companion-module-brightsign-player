import { DEFAULT_PORT } from './config.js'

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port and the volume were text
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (typeof config?.port === 'string') {
			config.port = Number(config.port) || DEFAULT_PORT
			result.updatedConfig = config
		}
		for (const action of actions) {
			const volume = action.options.volume
			if (action.actionId !== 'VOLUME' || typeof volume?.value !== 'string' || volume.isExpression) continue
			const number = Number.parseFloat(volume.value)
			if (Number.isNaN(number)) continue
			volume.value = Math.min(100, Math.max(0, number))
			result.updatedActions.push(action)
		}
		return result
	},
]
