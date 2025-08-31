import * as cdk from 'aws-cdk-lib';
import { EsimApiStack } from './stacks/api-stack';
import { configs } from '../src/config';

const { CDK_DEFAULT_REGION } = configs;

const app = new cdk.App();

const env = {
  ...(CDK_DEFAULT_REGION && {
    account: CDK_DEFAULT_REGION,
  }),
  ...(CDK_DEFAULT_REGION && {
    region: CDK_DEFAULT_REGION,
  }),
};

if (!env.region) {
  env.region = CDK_DEFAULT_REGION || 'us-east-1';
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
