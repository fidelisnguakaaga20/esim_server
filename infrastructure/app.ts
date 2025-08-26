import * as cdk from 'aws-cdk-lib';
import { EsimApiStack } from './stacks/api-stack.js';

const app = new cdk.App();

const env = {
  ...(process.env.CDK_DEFAULT_ACCOUNT && {
    account: process.env.CDK_DEFAULT_ACCOUNT,
  }),
  ...(process.env.CDK_DEFAULT_REGION && {
    region: process.env.CDK_DEFAULT_REGION,
  }),
};

if (!env.region) {
  env.region = 'us-east-1';
}

new EsimApiStack(app, 'EsimApiStack', {
  env,

  tags: {
    Project: 'Esim-API',
    Environment: 'Production',
    Owner: 'Ejike Joshua',
  },

  description: 'Esim API Stack - Express.js app on AWS Lambda',
});
