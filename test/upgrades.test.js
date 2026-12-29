import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const value = (v) => ({ isExpression: false, value: v })
const volume = (v) => ({ id: 'a', controlId: 'c', actionId: 'VOLUME', options: { volume: v } })
const upgrade = (props) => UpgradeScripts[0]({ currentConfig: {} }, { config: null, actions: [], ...props })

test('the port and the volume become numbers', () => {
	assert.deepEqual(upgrade({ config: { host: '10.0.0.1', port: '5010' } }).updatedConfig, {
		host: '10.0.0.1',
		port: 5010,
	})
	const actions = ['75', '150', '', 20].map((v) => volume(value(v)))
	actions.push(volume({ isExpression: true, value: '75' }))
	assert.deepEqual(
		upgrade({ actions }).updatedActions.map((a) => a.options.volume.value),
		[75, 100],
	)
})
