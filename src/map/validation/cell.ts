import { t } from 'elysia'

export const PropValidator = t.UnionEnum([
  'label',
  'next',
  'center',
  'text',
  'step',
  'move',
  'teleport',
  'stop',
  'reverse',
  'diceMod',
  'exTurn',
  'swap',
  'exit',
])

type PropType = typeof PropValidator.static

export const LabelPropValidator = t.Object({
  type: t.Literal('label'),
  data: t.String(),
})

export const NextPropValidator = t.Object({
  type: t.Literal('next'),
  data: t.Array(
    t.Union([t.String(), t.Integer({ minimum: 0, maximum: 10 ** 4 })]),
  ),
})

export const CenterPropValidator = t.Object({
  type: t.Literal('center'),
})

export const TextPropValidator = t.Object({
  type: t.Literal('text'),
  data: t.String(),
})

// export interface StepProp {
//   type: PropType.step;
//   data: number;
// }

// export interface MoveProp {
//   type: PropType.move;
//   data: {
//     count: number;
//     target: PlayerRef;
//   };
// }

// export interface TeleportProp {
//   type: PropType.teleport;
//   data: {
//     count: string | number;
//     target: PlayerRef;
//   };
// }

// export interface StopProp {
//   type: PropType.stop;
// }

// export interface ReverseProp {
//   type: PropType.reverse;
// }

// export interface DiceModProp {
//   type: PropType.diceMod;
//   data: {
//     modifier: DiceModifier;
//     value: number;
//   };
// }

// export interface ExTurnProp {
//   type: PropType.exTurn;
//   data: number;
// }

// export interface SwapProp {
//   type: PropType.swap;
//   data: {
//     first: PlayerRef;
//     second: PlayerRef;
//   };
// }

// export interface ExitProp {
//   type: PropType.exit;
//   data: {
//     target: PlayerRef;
//     trapId: string;
//     destination: string;
//   };
// }

// export type Prop =
//   | LabelProp
//   | NextProp
//   | CenterProp
//   | TextProp
//   | StepProp
//   | MoveProp
//   | TeleportProp
//   | StopProp
//   | ReverseProp
//   | DiceModProp
//   | ExTurnProp
//   | SwapProp
//   | ExitProp;

// export interface CellData {
//   id: number;
//   x?: number;
//   y?: number;
//   dx?: number;
//   dy?: number;
//   props: Prop[];
//   extra: {
//     [key: string]: any;
//   };
// }