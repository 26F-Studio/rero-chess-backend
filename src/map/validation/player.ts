import { t } from 'elysia'

export const PlayerDataValidator = t.Object({
  name: t.String(),
  skin: t.Optional(t.String()),
  startLocation: t.Optional(t.Union([t.Integer(), t.String()])),
  startMoveDir: t.Optional(t.Union([t.Literal('next'), t.Literal('prev')])),
  size: t.Optional(t.Number()),
  color: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 255 }), {
      minItems: 3,
      maxItems: 4,
    }),
  ),
  dicePoints: t.Optional(t.Array(t.Integer({ minimum: 1, maximum: 10 ** 4 }))),
  diceWeights: t.Optional(t.Array(t.Number({ minimum: 0, maximum: 1 }))),
})