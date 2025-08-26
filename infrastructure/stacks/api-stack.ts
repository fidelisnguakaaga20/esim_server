// infrastructure/stacks/api-stack.ts
import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as logs from 'aws-cdk-lib/aws-logs';
import { NodejsFunction, OutputFormat } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Construct } from 'constructs';

export class EsimApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const apiLambda = new NodejsFunction(this, 'EsimApiFunction', {
      functionName: 'esim-api-function',
      runtime: lambda.Runtime.NODEJS_20_X,
      architecture: lambda.Architecture.ARM_64,

      entry: 'lambda.ts',
      handler: 'handler',

      timeout: cdk.Duration.seconds(30),
      memorySize: 1024,

      environment: {
        NODE_ENV: 'production',
        MONGODB_URI: process.env.MONGODB_URI || '',
        JWT_SECRET: process.env.JWT_SECRET || '',
      },

      bundling: {
        minify: true,
        sourceMap: false,
        target: 'es2022',
        format: OutputFormat.CJS,
        externalModules: ['aws-sdk'],
      },

      logRetention: logs.RetentionDays.ONE_WEEK,
    });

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
        ],
      },

      deploy: true,
      deployOptions: {
        stageName: 'prod',
      },
    });

    const lambdaIntegration = new apigateway.LambdaIntegration(apiLambda, {
      requestTemplates: { 'application/json': '{ "statusCode": "200" }' },
    });

    api.root.addMethod('ANY', lambdaIntegration);
    api.root.addProxy({
      defaultIntegration: lambdaIntegration,
      anyMethod: true,
    });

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
  }
}
