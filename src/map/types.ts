import {
  CheckpointConfigValidator,
  GenerateConfigValidator,
} from './validators'

export type CheckpointConfig = typeof CheckpointConfigValidator.static

export type GenerateConfig = typeof GenerateConfigValidator.static

export class MapGenerator {
  constructor(private readonly _config: GenerateConfig) {}

  generate(): MapData {
    const seed = config.seed ?? Math.floor(Math.random() * 1000000)
    const cellDataList = constructMainPath(config.mainLength)
    initCheckpoints(cellDataList, config)
    convertCheckpoints(cellDataList, config.checkpoints)

    return {
      playerData: [],
      decoData: [],
      mapData: cellDataList,
      seed,
    }
  }
}
