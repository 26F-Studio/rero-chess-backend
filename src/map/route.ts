import {Elysia} from 'elysia'

import {mapService} from "./service";

export const mapRoute = new Elysia({prefix: '/api/v1/map'}).use(mapService).post('/generate', async ({body}) => {
  const {} = body;

  if (!generateConfig) {
    return error(400, {
      success: false,
      message: 'Missing generateConfig',
    });
  }

  // Here you would typically call a service to handle the map generation logic
  // For now, we will just return a mock response
  return {
    success: true,
    message: 'Map generated successfully',
    data: {
      mapId: '12345', // Mock map ID
      ...generateConfig, // Include the original config in the response
    },
  };
}, {body: 'generateConfig'});