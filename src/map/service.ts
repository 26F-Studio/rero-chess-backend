import { Elysia } from 'elysia'

import { GenerateConfigValidator, MapDataValidator } from './validation'

export const mapService = new Elysia({ name: 'map/service' }).model({
  generateConfig: GenerateConfigValidator,
  mapData: MapDataValidator
})