import serverlessHttp from 'serverless-http';
import type {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from 'aws-lambda';

import { createApp } from './index.js';

// Option 2: If you kept index.ts unchanged and created src/create-app.ts
// import { getConfiguredApp } from './src/create-app.js';

let handler: any = null;

export const lambdaHandler = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  if (!handler) {
    try {
      console.log('🔄 Initializing Lambda handler...');

      const app = await createApp();

      // Option 2: Using separate create-app.ts (uncomment if using this approach)
      // const app = await getConfiguredApp();

      handler = serverlessHttp(app, {
        // binary: ['image/*', 'application/*', 'font/*'],
        binary: ['image/*', 'font/*'],
        request: (request: any, event: any, context: any) => {
          console.log(`📥 ${request.method} ${request.path}`);
          console.log('📥 RAW EVENT BODY:', event.body);
          console.log(`📥 ${request.method} ${request.path}`);

          if (
            event.body &&
            typeof event.body === 'string' &&
            event.headers['content-type']?.includes('application/json')
          ) {
            try {
              // Set the parsed body directly on the request
              request.body = JSON.parse(event.body);
            } catch (error) {
              console.warn('⚠️ Could not parse JSON body:', error);
            }
          }
        },
        response: (response: any, event: any, context: any) => {
          response.headers = {
            ...response.headers,
            // 'Content-Type': 'application/json', // ✅ always JSON
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
            'Access-Control-Allow-Headers':
              'Content-Type,Authorization,X-Requested-With',
          };

          // ✅ force not base64
          response.isBase64Encoded = false;
        },
        // 🔑 Add provider-specific options
        provider: 'aws',
        // 🔑 Ensure JSON bodies are handled correctly
        basePath: '',
      });

      console.log('✅ Lambda handler initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize Lambda handler:', error);
      console.error('Lambda Error:', error);

      // throw error;

      // return {
      //   statusCode: 500,
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Access-Control-Allow-Origin': '*',
      //   },
      //   body: JSON.stringify({
      //     message: 'Internal server error',
      //     error: error instanceof Error ? error.message : 'Unknown error',
      //     timestamp: new Date().toISOString(),
      //   }),
      // };

      console.error('❌ Failed to initialize Lambda handler:', error);
      console.error('Lambda Error:', error);

      return {
        statusCode: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
          message: 'Internal server error',
          error: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date().toISOString(),
        }),
        isBase64Encoded: false, // ✅ ensure JSON, not Base64
      };
    }
  }

  // 🔑 Fix: Ensure JSON body is parsed if it comes as string
  // if (event.body && typeof event.body === 'string') {
  //   try {
  //     event.body = JSON.parse(event.body);
  //   } catch {
  //     console.warn('⚠️ Could not parse event.body, leaving as string');
  //   }
  // }

  return handler(event, context);
};

export { lambdaHandler as handler };
