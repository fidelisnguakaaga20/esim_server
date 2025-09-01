import * as cdk from 'aws-cdk-lib';
import { EsimApiStack } from './stacks/api-stack';
import { configs } from '../src/config';

const { CDK_DEFAULT_REGION, AWS_ACCOUNT_ID } = configs;

const app = new cdk.App();

// const env = {
//   ...(AWS_ACCOUNT_ID && {
//     account: AWS_ACCOUNT_ID,
//   }),
//   ...(CDK_DEFAULT_REGION && {
//     region: CDK_DEFAULT_REGION,
//   }),
// };
const env = {
  account: AWS_ACCOUNT_ID || '',
  region: CDK_DEFAULT_REGION || 'us-east-1',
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
