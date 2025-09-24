import { t } from 'elysia'

import { drawingCommandValidator } from './decoration'
import { PlayerDataValidator } from './player'

export const CheckpointConfigValidator = t.Object({
  probability: t.Number({ minimum: 0, maximum: 1 }),
  conversion: t.Optional(
    t.Object({
      rate: t.Number({ minimum: 0, maximum: 1 }),
      ratio: t.Object({
        dice: t.Integer({ minimum: 0, maximum: 10 ** 4 }),
        extraTurns: t.Integer({ minimum: 0, maximum: 10 ** 4 }),
        reverse: t.Integer({ minimum: 0, maximum: 10 ** 4 }),
      }),
    }),
  ),
})

export const GenerateConfigValidator = t.Object({
  seed: t.Optional(t.String({ format: 'uuid' })),
  mainLength: t.Integer({ minimum: 1, maximum: 10 ** 4 }),
  difficulty: t.Number({ minimum: 0, maximum: 1 }),
  minDiceRequirement: t.Integer({ minimum: 1, maximum: 10 ** 4 }),
  checkpoints: t.Array(CheckpointConfigValidator, { minItems: 1 }),
})

export const MapDataValidator = t.Object({
  texturePack: t.Optional(t.String()),
  playerData: t.Array(PlayerDataValidator),
  decoData: t.Array(drawingCommandValidator),
  mapData: t.Array(t.Any()),
  seed: t.Optional(t.String({ format: 'uuid' })),
})
