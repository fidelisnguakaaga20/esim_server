import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as logs from 'aws-cdk-lib/aws-logs';
import { NodejsFunction, OutputFormat } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Construct } from 'constructs';
import { configs } from '../../src/config';

const {
  MONGODB_URI,
  JWT_SECRET,
  SESSION_SECRET,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_CALLBACK_URL,
  SERVER_BASE_URL,
  FRONTEND_URL,
  USER_EMAIL,
  APP_PASSWORD,
  COMPANY_NAME,
  ESIM_THIRD_PARTY,
  TIMEOUT,
  RETRIES,
  AWS_ACCOUNT_ID,
  CDK_DEFAULT_REGION,
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
} = configs;

export class EsimApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 🏗️ Step 1: Create the Lambda Function
    // Think of this as your server running in the cloud
    const apiLambda = new NodejsFunction(this, 'EsimApiFunction', {
      // Basic settings
      functionName: 'esim-api-function',
      runtime: lambda.Runtime.NODEJS_20_X, // Latest Node.js
      architecture: lambda.Architecture.ARM_64, // Faster + cheaper

      // Your code location
      entry: 'lambda.ts', // Points to your lambda.ts file
      handler: 'handler', // The exported function name

      // Performance settings
      timeout: cdk.Duration.seconds(30), // Max 30 seconds per request
      memorySize: 1024, // 1GB RAM (adjust based on your needs)

      // Environment variables (all your configs)
      environment: {
        NODE_ENV: 'production',

        // Database & Authentication
        MONGODB_URI: MONGODB_URI || '',
        JWT_SECRET: JWT_SECRET || '',
        SESSION_SECRET: SESSION_SECRET || '',

        // Google OAuth
        GOOGLE_CLIENT_ID: GOOGLE_CLIENT_ID || '',
        GOOGLE_CLIENT_SECRET: GOOGLE_CLIENT_SECRET || '',
        GOOGLE_CALLBACK_URL: GOOGLE_CALLBACK_URL || '',

        // URLs & Services
        SERVER_BASE_URL: SERVER_BASE_URL || '',
        FRONTEND_URL: FRONTEND_URL || '',

        // Email Configuration
        USER_EMAIL: USER_EMAIL || '',
        APP_PASSWORD: APP_PASSWORD || '',

        // Business Configuration
        COMPANY_NAME: COMPANY_NAME || '',

        // Third-party integrations
        ESIM_THIRD_PARTY: ESIM_THIRD_PARTY || '',

        // Performance settings
        TIMEOUT: TIMEOUT || '30000',
        RETRIES: RETRIES || '3',

        // Lambda-specific (optional)
        PORT: '3000', // Not really used in Lambda, but some apps expect it

        // aws
        AWS_ACCOUNT_ID: AWS_ACCOUNT_ID || '',
        CDK_DEFAULT_REGION: CDK_DEFAULT_REGION || '',
        AWS_ACCESS_KEY_ID: AWS_ACCESS_KEY_ID || '',
        AWS_SECRET_ACCESS_KEY: AWS_SECRET_ACCESS_KEY || '',
      },

      // Bundling settings (how CDK packages your code)
      bundling: {
        minify: true, // Make code smaller
        sourceMap: false, // Don't need source maps in production
        target: 'es2022', // Modern JavaScript
        format: OutputFormat.CJS, // CommonJS format (required for Lambda)
        // Don't include these in the Lambda package
        externalModules: ['aws-sdk'],

        // Make sure to exclude config files that use dotenv
        // exclude: ['**/.env*', '**/cdk.json'],

        // Install dependencies during bundling
        nodeModules: [
          // Add any native modules that need special handling
        ],
      },

      // Logging settings
      logRetention: logs.RetentionDays.ONE_WEEK, // Keep logs for 1 week
    });

    // 🌐 Step 2: Create API Gateway (The public URL for your API)
    // Think of this as the front door to your Lambda function
    const api = new apigateway.RestApi(this, 'EsimApi', {
      restApiName: 'Esim API',
      description: 'API for Esim application',

      // CORS settings (allows browsers to call your API)
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS, // In production, specify your frontend domain
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: [
          'Content-Type',
          'X-Amz-Date',
          'Authorization',
          'X-Api-Key',
          'X-Amz-Security-Token',
          'X-Amz-User-Agent',
        ],
        allowCredentials: true, // For sessions/cookies if needed
      },

      // Deploy automatically
      deploy: true,
      deployOptions: {
        stageName: 'prod', // Your API will be at /prod/
        description: 'Production deployment of Esim API',

        // throttle: {
        //   rateLimit: 1000, // Requests per second
        //   burstLimit: 2000, // Burst capacity
        // },
        methodOptions: {
          '/*/*': {
            // Apply to all methods and paths
            throttlingRateLimit: 1000, // Requests per second
            throttlingBurstLimit: 2000, // Burst capacity
          },
        },
      },
    });

    // 🔗 Step 3: Connect API Gateway to Lambda
    // This tells API Gateway to send all requests to your Lambda function
    const lambdaIntegration = new apigateway.LambdaIntegration(apiLambda, {
      //   requestTemplates: { 'application/json': '{ "statusCode": "200" }' },
      proxy: true, // Enable proxy integration for Express.js
    });

    // Route all requests to Lambda
    api.root.addMethod('ANY', lambdaIntegration); // Handle / route
    api.root.addProxy({
      defaultIntegration: lambdaIntegration, // Handle all other routes
      anyMethod: true,
    });

    // 📤 Step 4: Output important information

    // 📊 Step 4: Create Usage Plan for better rate limiting (Optional)
    const usagePlan = api.addUsagePlan('EsimApiUsagePlan', {
      name: 'Esim API Usage Plan',
      description: 'Usage plan for Esim API',
      throttle: {
        rateLimit: 1000, // Requests per second
        burstLimit: 2000, // Burst capacity
      },
      quota: {
        limit: 1000000, // 1M requests per month
        period: apigateway.Period.MONTH,
      },
    });

    // Add the stage to the usage plan
    usagePlan.addApiStage({
      stage: api.deploymentStage,
    });

    // These will show up after deployment
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: '🌍 Your API URL - use this to access your API',
    });

    new cdk.CfnOutput(this, 'LambdaFunctionName', {
      value: apiLambda.functionName,
      description: '⚡ Lambda function name',
    });

    new cdk.CfnOutput(this, 'Region', {
      value: this.region,
      description: '🌎 AWS region where your API is deployed',
    });

    new cdk.CfnOutput(this, 'ProdUrl', {
      value: `${api.url}`,
      description: '🔗 Direct production URL (same as ApiUrl but clearer)',
    });
  }
}
