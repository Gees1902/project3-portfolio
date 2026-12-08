import * as cdk from 'aws-cdk-lib';
import * as amplify from 'aws-cdk-lib/aws-amplify';
import { Construct } from 'constructs';
import * as iam from 'aws-cdk-lib/aws-iam';

export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const hostingRole = new iam.Role(this, 'PortfolioHostingRole', {
  assumedBy: new iam.ServicePrincipal('amplify.amazonaws.com', {
    conditions: {
      StringEquals: {
        'aws:SourceAccount': this.account,
      },
    },
  }),
  description: 'Service role for the static portfolio; no AWS permissions attached.',
});

    const app = new amplify.CfnApp(this, 'PortfolioApp', {
      name: 'gloria-page-portfolio',
      platform: 'WEB',
      iamServiceRole: hostingRole.roleArn,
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