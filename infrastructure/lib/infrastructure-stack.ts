import * as cdk from 'aws-cdk-lib';
import * as amplify from 'aws-cdk-lib/aws-amplify';
import { Construct } from 'constructs';

export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const app = new amplify.CfnApp(this, 'PortfolioApp', {
      name: 'gloria-page-portfolio',
      platform: 'WEB',
      buildSpec: [
        'version: 1',
        'frontend:',
        '  phases:',
        '    preBuild:',
        '      commands:',
        '        - npm ci',
        '    build:',
        '      commands:',
        '        - npm run build',
        '  artifacts:',
        '    baseDirectory: out',
        '    files:',
        "      - '**/*'",
        '  cache:',
        '    paths:',
        "      - node_modules/**/*",
      ].join('\n'),
    });

    new cdk.CfnOutput(this, 'AmplifyAppId', {
      value: app.attrAppId,
    });

    new cdk.CfnOutput(this, 'AmplifyDefaultDomain', {
      value: app.attrDefaultDomain,
    });
  }
}