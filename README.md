# ZeroDowntime-UC03
## Blue-Green CI/CD Pipeline for a Production Web Application

A production-style CI/CD project that automates application testing, manual production approval, and Blue-Green deployment on AWS using Terraform and AWS developer tools.
## Project Overview

This project demonstrates a Blue-Green CI/CD deployment strategy for a production web application.

The deployment process maintains two environments (Blue and Green), allowing a new application version to be deployed and validated before switching production traffic.

Key objectives:
- Achieve zero-downtime deployments.
- Automate application build and deployment.
- Use an Application Load Balancer to manage traffic.
- Support rollback to a previous stable version.
- Improve deployment reliability and availability.

ZeroDowntime-UC03 demonstrates how to deploy application releases with minimal service interruption using AWS CodePipeline and AWS CodeDeploy.

The pipeline retrieves source code from GitHub, runs automated tests through CodeBuild, pauses for manual approval, and deploys the approved revision using CodeDeploy Blue-Green deployment.

## Architecture


## Architecture Diagram

The following diagram illustrates the AWS Blue-Green CI/CD
architecture, deployment pipeline, and application infrastructure.

![AWS Architecture](architecture.png)

**Deployment flow:**

1. Developer pushes code to the GitHub `main` branch.
2. AWS CodePipeline detects the source change.
3. AWS CodeBuild installs dependencies and runs automated tests.
4. Build artifacts are stored through the CodePipeline S3 artifact store.
5. The pipeline pauses at the manual Approval stage.
6. After approval, AWS CodeDeploy deploys the revision to the replacement environment.
7. The Application Load Balancer routes application traffic to the configured target group.

## AWS Well-Architected Framework Mapping

This project follows the AWS Well-Architected Framework principles:

| Pillar | Implementation in ZeroDowntime UC03 |
|---|---|
| Operational Excellence | Automated CI/CD pipeline using GitHub, CodePipeline, CodeBuild and CodeDeploy. |
| Security | IAM roles, restricted Security Groups, private S3 access and GitHub CodeQL scanning. |
| Reliability | Application Load Balancer health checks, EC2 Auto Scaling and Blue-Green deployment strategy. |
| Performance Efficiency | Application traffic distributed through ALB across multiple Availability Zones. |
| Cost Optimization | Right-sized EC2 instances using t3.micro and resource cleanup after demonstration. |
| Sustainability | Lightweight Node.js application and right-sized infrastructure to reduce unnecessary resource usage. |

### Design Decisions

- **Application Load Balancer:** Distributes application traffic and performs health checks.
- **Auto Scaling Group:** Maintains application instance capacity.
- **Blue-Green Deployment:** Deploys a replacement application environment before traffic switching.
- **Amazon S3:** Stores pipeline build artifacts with public access blocked and encryption enabled.
- **Terraform:** Provisions AWS infrastructure through Infrastructure as Code.

**Security note:** HTTPS/TLS and KMS-based encryption are not claimed as implemented unless separately configured and verified.

![AWS Architecture](architecture.png)
## Working Screenshots

### 1. AWS CodePipeline
![CodePipeline](Working-Screenshots/03-codepipeline.png)

### 2. AWS CodeBuild
![CodeBuild](Working-Screenshots/04-codebuild.png)

### 3. AWS CodeDeploy
![CodeDeploy](Working-Screenshots/05-codedeploy.png)

### 4. CloudWatch Dashboard
![CloudWatch Dashboard](Working-Screenshots/06-cloudwatch-dashboard.png)

### 5. CloudWatch Alarms
![CloudWatch Alarms](Working-Screenshots/07-cloudwatch-alarms.png)

### 6. GitHub CodeQL Security Scan
![CodeQL](Working-Screenshots/08-codeql-security.png)

### 7. Terraform Infrastructure
![Terraform](Working-Screenshots/08-terraform-infrastructure.png)

### 8. Live Application – V1 (Mockup)
![V1 Mockup](Working-Screenshots/09-live-application-v1.png)

### 9. Live Application – V2
![Live V2](Working-Screenshots/ZeroDowntimescreenshots02-live-application.png)

### AWS Architecture Components

| AWS Service | Purpose |
|---|---|
| Amazon VPC | Isolated network environment |
| Public Subnets | Host the load balancer and EC2 instances |
| Internet Gateway | Internet connectivity |
| Application Load Balancer | Distributes incoming HTTP traffic |
| Target Groups | Blue and Green application targets |
| EC2 | Hosts the Node.js application |
| Auto Scaling Group | Maintains application instance capacity |
| IAM | Provides service and instance permissions |
| Amazon S3 | Stores pipeline artifacts |
| AWS CodeBuild | Installs dependencies and runs tests |
| AWS CodeDeploy | Performs Blue-Green deployments |
| AWS CodePipeline | Orchestrates the CI/CD workflow |
| AWS Systems Manager | Supports instance management |

## Technology Stack

- Node.js
- Express.js
- JavaScript
- Git and GitHub
- AWS CodePipeline
- AWS CodeBuild
- AWS CodeDeploy
- Amazon EC2 and Auto Scaling
- Application Load Balancer
- Amazon S3
- Terraform
- PowerShell / AWS CLI

## Repository Structure

```text
ZeroDowntime-UC03/
│
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   ├── deployment-group.json
│   └── codedeploy-trust-policy.json
│
├── scripts/
│   ├── install_dependencies.sh
│   ├── start_server.sh
│   └── validate_service.sh
│
├── app.js
├── server.js
├── app.test.js
├── package.json
├── package-lock.json
├── buildspec.yml
├── appspec.yml
└── README.md
```

## CI/CD Pipeline

The pipeline consists of four stages:

### 1. Source
- GitHub is connected through AWS CodeConnections.
- The pipeline monitors the configured `main` branch.
- New commits trigger pipeline execution.

### 2. Build and Test
- AWS CodeBuild uses the `buildspec.yml` file.
- Dependencies are installed using `npm ci`.
- Automated tests are executed using `npm test`.
- Failed tests prevent the pipeline from proceeding successfully.

### 3. Manual Approval
- Production deployment requires manual approval.
- This provides a checkpoint before deploying a new release.

### 4. Deploy
- AWS CodeDeploy performs Blue-Green deployment.
- The deployment group uses `CodeDeployDefault.AllAtOnce`.
- The replacement environment is provisioned using a copied Auto Scaling Group.
- Traffic management is integrated with the Application Load Balancer.
- Automatic rollback is configured for deployment failures.

## Blue-Green Deployment Strategy

Two environments are used to demonstrate release management:

- **Blue:** Existing application environment.
- **Green:** Replacement environment for the new release.

The new revision is deployed to the replacement environment and validated before traffic is shifted.

The deployment group is configured with:

- Deployment type: `BLUE_GREEN`
- Deployment option: `WITH_TRAFFIC_CONTROL`
- Green fleet provisioning: `COPY_AUTO_SCALING_GROUP`
- Original fleet termination: `KEEP_ALIVE`
- Automatic rollback event: `DEPLOYMENT_FAILURE`

Keeping the original fleet alive allows it to remain available after a successful deployment, subject to the configured AWS resource and cost constraints.

## Application Health Check

The application exposes a health endpoint:

```http
GET /health
```

Expected response:

```json
{
  "status": "healthy",
  "version": "v1"
}
```

The version value changes according to the deployed application revision.

The Application Load Balancer target groups use `/health` as their health-check path and expect HTTP status `200`.

## Build and Deployment Configuration

### buildspec.yml

The build specification:
- Installs Node.js dependencies.
- Runs automated tests.
- Packages the deployment files and scripts as build artifacts.

### appspec.yml

The CodeDeploy application specification:
- Copies application files to `/opt/zerodowntime`.
- Runs the dependency installation hook.
- Starts or restarts the application service.
- Validates the service using the health endpoint.

Deployment lifecycle hooks are implemented in the `scripts/` directory.

## Infrastructure as Code

The AWS infrastructure is defined using Terraform.

The Terraform configuration provisions the VPC, public subnets, Internet Gateway, security groups, Application Load Balancer, target groups, launch template, Auto Scaling Group, S3 artifact bucket, IAM roles, CodeBuild project, CodeDeploy application and deployment group, and CodePipeline.

### Terraform Commands

Run these commands from the `terraform` directory:

```bash
terraform init
terraform validate
terraform plan
```

Review the plan before applying infrastructure changes.

```bash
terraform apply
```

**Important:** Do not apply or destroy infrastructure against an existing deployment without reviewing the Terraform state and planned changes.

## Security

Security measures implemented in the infrastructure include:

- EC2 application traffic on port 3000 is accepted only from the ALB security group.
- The ALB accepts HTTP traffic on port 80.
- The S3 artifact bucket blocks public access.
- S3 bucket versioning is enabled.
- S3 server-side encryption uses AES-256.
- EC2 instances use an IAM instance profile.
- Systems Manager and CodeDeploy permissions are attached to the EC2 role.
- Separate IAM roles are configured for CodeBuild, CodePipeline, and CodeDeploy.

## Validation and Testing

The project includes automated application tests in `app.test.js`.

Run locally:

```bash
npm ci
npm test
```

Check the deployed application:

```bash
curl http://YOUR-ALB-DNS/health
```

A healthy application should return HTTP 200 and a JSON response containing its current version.

## Release and Rollback Demonstration

The project is designed to demonstrate:

1. Deploying a new application revision.
2. Running automated tests.
3. Approving production deployment manually.
4. Deploying through CodeDeploy Blue-Green.
5. Validating application health.
6. Recovering from an unsuccessful release using the previous known-good revision or configured automatic rollback.

**Execution record:** The V2 deployment completed successfully and the live health endpoint returned `{"status":"healthy","version":"v2"}`. A subsequent rollback pipeline execution reached the Deploy stage but was stopped; therefore, that rollback attempt is not recorded as successful.

## Current Deployment

- Application: ZeroDowntime-UC03
- AWS Region: `ap-south-1`
- Pipeline: `ZeroDowntime-UC03-Pipeline`
- CodeDeploy Application: `ZeroDowntime-UC03`
- Deployment Group: `ZeroDowntime-BlueGreen-DG`

## Future Improvements

- Configure CloudWatch application logs, metrics, alarms, and dashboards.
- Add HTTPS using AWS Certificate Manager.
- Improve IAM permissions with tighter resource-level restrictions.
- Add automated deployment verification and rollback testing.
- Add screenshots and a recorded end-to-end deployment demonstration.

## Author

**Md. Kaif**
**Ayush Gupta**
**Mohammad Maksood**
GitHub: https://github.com/Md-Kaif-coder

---

*Built as a DevOps project demonstrating Infrastructure as Code, automated testing, manual production approval, and Blue-Green deployment on AWS.*