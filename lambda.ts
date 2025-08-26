// lambda.ts - Lambda handler file with TypeScript
import serverlessHttp from 'serverless-http';
import type {
  Handler,
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from 'aws-lambda';
import app from './index'; // Your main Express app file (will be compiled to .js)

// Wrap your Express app for Lambda with proper typing
export const handler: Handler<APIGatewayProxyEvent, APIGatewayProxyResult> =
  serverlessHttp(app);
