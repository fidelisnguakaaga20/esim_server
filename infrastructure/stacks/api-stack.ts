import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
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
  ESIM_ZETEXA_EMAIL,
  ESIM_ZETEXA_PASSWORD,
  ZETEXA_ACCESS_TOKEN,
  TOKEN_REFRESH_AFTER_DAYS,
  TOKEN_EXPIRY_DAYS,
  TOKEN_REFRESH_RETRY_HOURS,
  STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET,
  // Remove AWS credentials from Lambda environment
} = configs;

export class EsimApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 🔐 Step 1: Create Lambda Execution Role
    const lambdaExecutionRole = new iam.Role(this, 'EsimLambdaExecutionRole', {
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
      description: 'Execution role for Esim API Lambda function',
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName(
          'service-role/AWSLambdaBasicExecutionRole'
        ),
        // Add any additional policies your Lambda needs
        // iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonS3ReadOnlyAccess'), // Example
      ],
    });

    // 🏗️ Step 2: Create the Lambda Function
    const apiLambda = new NodejsFunction(this, 'EsimApiFunction', {
      // Basic settings
      functionName: 'esim-api-function',
      runtime: lambda.Runtime.NODEJS_20_X,
      architecture: lambda.Architecture.ARM_64,

      // Your code location
      entry: 'lambda.ts',
      handler: 'handler',

      // Performance settings
      timeout: cdk.Duration.seconds(30),
      memorySize: 1024,

      // Use the IAM role instead of access keys
      role: lambdaExecutionRole,

      // Environment variables (NO AWS credentials)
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

        ESIM_ZETEXA_EMAIL: ESIM_ZETEXA_EMAIL || '',
        ESIM_ZETEXA_PASSWORD: ESIM_ZETEXA_PASSWORD || '',
        ZETEXA_ACCESS_TOKEN: ZETEXA_ACCESS_TOKEN || '',
        TOKEN_REFRESH_AFTER_DAYS: String(TOKEN_REFRESH_AFTER_DAYS || '8'),
        TOKEN_EXPIRY_DAYS: String(TOKEN_EXPIRY_DAYS || '10'),
        TOKEN_REFRESH_RETRY_HOURS: String(TOKEN_REFRESH_RETRY_HOURS || '1'),
        STRIPE_WEBHOOK_SECRET: STRIPE_WEBHOOK_SECRET || '',

        // Lambda-specific
        PORT: '3000',

        // AWS region (Lambda gets this automatically, but some apps need it)
        // AWS_REGION: this.region,
        // DO NOT include AWS_ACCESS_KEY_ID or AWS_SECRET_ACCESS_KEY
      },

      // Bundling settings
      bundling: {
        minify: true,
        sourceMap: false,
        target: 'es2022',
        format: OutputFormat.CJS,
        externalModules: ['aws-sdk'],
        nodeModules: [],
      },

      // Logging settings
      logRetention: logs.RetentionDays.ONE_WEEK,
    });

    // 🌐 Step 3: Create API Gateway
    const api = new apigateway.RestApi(this, 'EsimApi', {
      restApiName: 'Esim API',
      description: 'API for Esim application',

      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: [
          'Content-Type',
          'X-Amz-Date',
          'Authorization',
          'X-Api-Key',
          'X-Amz-Security-Token',
          'X-Amz-User-Agent',
        ],
        allowCredentials: true,
      },

      deploy: true,
      deployOptions: {
        stageName: 'prod',
        description: 'Production deployment of Esim API',
        methodOptions: {
          '/*/*': {
            throttlingRateLimit: 1000,
            throttlingBurstLimit: 2000,
          },
        },
      },
    });

    // 🔗 Step 4: Connect API Gateway to Lambda
    const lambdaIntegration = new apigateway.LambdaIntegration(apiLambda, {
      proxy: true,
    });

    api.root.addMethod('ANY', lambdaIntegration);
    api.root.addProxy({
      defaultIntegration: lambdaIntegration,
      anyMethod: true,
    });

    // 📤 Step 5: Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: '🌍 Your API URL - use this to access your API',
    });

    new cdk.CfnOutput(this, 'LambdaFunctionName', {
      value: apiLambda.functionName,
      description: '⚡ Lambda function name',
    });

    new cdk.CfnOutput(this, 'LambdaRoleArn', {
      value: lambdaExecutionRole.roleArn,
      description: '🔐 Lambda execution role ARN',
    });

    new cdk.CfnOutput(this, 'Region', {
      value: this.region,
      description: '🌎 AWS region where your API is deployed',
    });
  }
}
