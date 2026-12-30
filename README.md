# My Academy – Learning Management System (LMS)

<p align="center">
  <strong>HARAMAYA UNIVERSITY</strong><br>
  College of Computing and Informatics<br>
  Department of Information Systems
</p>

<h3 align="center">Cloud Computing – Group Assignment</h3>

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Group Members](#3-group-members)
4. [System Features](#4-system-features)
5. [Technologies Used](#5-technologies-used)
6. [System Architecture](#6-system-architecture)
7. [AWS Services Simulated with LocalStack](#7-aws-services-simulated-with-localstack)
8. [Project Structure](#8-project-structure)
9. [Prerequisites](#9-prerequisites)
10. [Installation and Setup](#10-installation-and-setup)
11. [Running the Application](#11-running-the-application)
12. [Cloud Storage and File Management](#12-cloud-storage-and-file-management)
13. [Lambda Event Processing](#13-lambda-event-processing)
14. [Database Management and Backup](#14-database-management-and-backup)
15. [Testing and Verification](#15-testing-and-verification)
16. [Demonstration Video](#16-demonstration-video)
17. [Limitations](#17-limitations)
18. [Future Improvements](#18-future-improvements)
19. [Conclusion](#19-conclusion)

---

## 1. Project Overview

**My Academy** is a web-based Learning Management System (LMS) developed to support online education and digital learning management.

The system provides an environment where administrators can manage courses, learning materials, modules, lessons, and student enrollment. Students can access learning resources and monitor their learning activities.

This project was developed as a Cloud Computing group assignment at Haramaya University.

The project integrates a web application with cloud computing concepts using AWS-compatible services simulated locally through **LocalStack**.

LocalStack enables the development and demonstration of cloud service functionality without requiring deployment to an actual AWS cloud account.

## 2. Project Objectives

The main objectives are:

- Develop a functional web-based Learning Management System.
- Implement user authentication and role-based access.
- Provide course and learning material management.
- Integrate cloud object storage for educational resources.
- Demonstrate cloud computing concepts using LocalStack.
- Implement automated event processing using AWS Lambda.
- Explore cloud database services and backup mechanisms.
- Use Docker Compose to manage application services.
- Demonstrate cloud infrastructure concepts in a local development environment.

## 3. Group Members

| No. | Group Member | Student ID |
|---|---|---|
| 1 | Ayano Begna | 0770/16 |
| 2 | Gubegnet Teshome | 1434/16 |
| 3 | Hamdela Nur | 489/16 |
| 4 | Hermela Tekleslassie | 1564/16 |
| 5 | Jida Degefa | 1681/16 |
| 6 | Naol Bayisa | 2149/16 |
| 7 | Fital Geda | 1311/16 |
| 8 | Oliyad Ayano | 2620/16 |

## 4. System Features

### 4.1 Public Homepage
- Public landing page.
- Navigation to authentication and registration.
- Introduction to the learning platform.

### 4.2 User Authentication
- User login.
- Role-based access to application functionality.

### 4.3 Super Admin Dashboard
- Platform overview.
- Management of users and administrators.
- Overview of courses and lessons.
- Enrollment statistics.

### 4.4 Student Dashboard
- Student learning overview.
- Access to enrolled courses.
- Learning progress information.
- Access to educational resources.

### 4.5 Course Management
- Course creation and management.
- Course categorization.
- Module and lesson organization.

### 4.6 Learning Resources
- Upload educational resources.
- Store supported learning files in cloud object storage.
- Provide access to downloadable learning materials.

### 4.7 Student Enrollment
- Student course enrollment.
- Access to enrolled learning content.

## 5. Technologies Used

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend development and build tooling |
| Tailwind CSS | User interface styling |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| Sequelize | Database ORM |
| PostgreSQL | Relational database |
| Docker | Application containerization |
| Docker Compose | Multi-container management |
| LocalStack | Local AWS service simulation |
| AWS CLI | Interaction with simulated AWS services |
| Git and GitHub | Version control and collaboration |
| Git LFS | Large video file storage in GitHub |

## 6. System Architecture

The application follows a client-server architecture.

### Main Components

1. **Frontend:** React-based user interface.
2. **Backend:** Express.js REST API.
3. **Application Database:** PostgreSQL.
4. **Cloud Simulation:** LocalStack.
5. **Cloud Storage:** Amazon S3-compatible storage.
6. **Event Processing:** AWS Lambda-compatible service.
7. **Infrastructure Management:** Docker Compose.

### Architecture Diagram

```mermaid
flowchart TD
    A[Users / Students / Administrators]
    B[React Frontend]
    C[Express.js Backend API]
    D[(PostgreSQL Database)]
    E[LocalStack]

    F[Amazon S3]
    G[AWS Lambda]
    H[CloudWatch Logs]
    I[EC2 / EBS]
    J[RDS / Aurora]
    K[IAM]

    A --> B
    B --> C
    C --> D
    C --> F
    E --> F
    E --> G
    F -->|Object Created Event| G
    G --> H
    E --> I
    E --> J
    E --> K
```

## 7. AWS Services Simulated with LocalStack

The project demonstrates several AWS services through LocalStack.

**Important:** These services are locally simulated AWS-compatible services, not production resources deployed on the actual AWS cloud.

### 7.1 Amazon S3

Amazon S3 provides object storage for educational resources.

Implementation includes:

- S3 bucket named `academy-resources`.
- Storage of educational files.
- Private bucket configuration.
- Server-side encryption using AES-256.
- CORS configuration for browser-based file access.
- Presigned URLs for uploading and downloading resources.

### 7.2 Amazon EC2

An EC2 instance was created in LocalStack to demonstrate virtual machine resource provisioning.

Configuration includes:

- Instance name: `academy-ec2-server`
- Instance type: `t2.micro`
- Ubuntu 22.04 Docker-backed AMI.
- Instance state: Running.

This demonstrates EC2 resource creation and management through AWS-compatible APIs.

### 7.3 Amazon EBS

Elastic Block Store demonstrates block storage management.

The project includes:

- Root storage volume.
- Additional 10 GB gp3 storage volume.
- Volume attachment to the simulated EC2 instance.

### 7.4 EBS Snapshots

An EBS snapshot was created to demonstrate storage backup.

Snapshot name:

`academy-data-backup`

The snapshot reached the completed state.

### 7.5 AWS Lambda

Lambda demonstrates serverless event-driven processing.

Function:

`academy-resource-processor`

Runtime: Python 3.12

The function processes S3 object creation events and records resource metadata in logs.

### 7.6 AWS IAM

IAM demonstrates identity and access management.

Configured resources include:

- IAM user: `academy-s3-user`
- IAM group: `AcademyDevelopers`
- IAM policy: `AcademyS3AccessPolicy`
- Lambda execution role: `AcademyLambdaExecutionRole`

The S3 access policy demonstrates permission management for bucket and object operations.

### 7.7 Amazon RDS PostgreSQL

A standalone PostgreSQL RDS instance was created using LocalStack.

Configuration:

- Instance identifier: `academy-rds-postgres`
- Database engine: PostgreSQL
- Database name: `test`
- Instance class: `db.t3.micro`

Database operations and backup/restore demonstrations were performed.

### 7.8 Amazon Aurora PostgreSQL

An Aurora PostgreSQL-compatible cluster was also configured.

Cluster identifier:

`academy-aurora-demo`

Database:

`academy_demo`

The project demonstrated database connectivity and SQL execution through the RDS Data API.

### 7.9 Amazon CloudWatch Logs

CloudWatch Logs was used to observe Lambda execution.

Log group:

`/aws/lambda/academy-resource-processor`

The logs demonstrate the processing of S3 object creation events.

## 8. Project Structure

The main project structure is:

```text
my-academy/
│
├── client/
│   └── React frontend application
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── services/
│   └── Backend application
│
├── infrastructure/
│   ├── iam/
│   └── backups/
│
├── documentation/
│   ├── Group_Video.mp4
│   └── cloud_project_report.pdf
│
├── docker-compose.yml
├── .gitattributes
├── .gitignore
├── README.md
└── Other project configuration files
```

## 9. Prerequisites

Install the following tools:

- Ubuntu Linux or another supported operating system.
- Docker Engine.
- Docker Compose.
- Git.
- Git LFS.
- AWS CLI.
- LocalStack.

The actual configuration may require additional environment variables and LocalStack authentication.

## 10. Installation and Setup

### Step 1: Clone the repository

```bash
git clone <REPOSITORY_URL>
```

### Step 2: Enter the project directory

```bash
cd my-academy
```

### Step 3: Configure environment variables

Use the provided example environment files as references.

Do not commit actual `.env` files or credentials.

Configure the required database, backend, S3, and LocalStack environment variables according to the project configuration.

### Step 4: Start the application

```bash
docker compose up -d
```

### Step 5: Check running containers

```bash
docker compose ps
```

## 11. Running the Application

After the containers start successfully, access the application through the following addresses:

| Component | Address |
|---|---|
| Frontend | http://localhost:8080 |
| Backend API | http://localhost:8080/api |
| LocalStack | http://localhost:4566 |

The main application uses Docker Compose to manage the frontend, backend, and PostgreSQL database.

## 12. Cloud Storage and File Management

The LMS integrates S3-compatible storage through LocalStack.

The upload workflow is:

1. An authorized administrator selects a learning resource.
2. The backend verifies the relevant course and module.
3. The backend generates a presigned upload URL.
4. The browser uploads the file to the S3 bucket.
5. The backend stores the resource object key in the database.
6. Students can obtain presigned download URLs for authorized resources.

The implementation supports several educational file formats, including PDF, Word, Excel, PowerPoint, and images.

## 13. Lambda Event Processing

The project demonstrates event-driven cloud computing.

### Workflow

```text
Administrator uploads a resource
              |
              v
        Amazon S3
              |
              v
      Object Created Event
              |
              v
       AWS Lambda Function
              |
              v
       CloudWatch Logs
```

The Lambda function processes metadata from uploaded objects and records execution information.

This demonstrates how cloud services can communicate through event notifications.

## 14. Database Management and Backup

The project uses PostgreSQL for application data management.

In addition to the application database, separate LocalStack RDS and Aurora demonstrations were configured.

Database demonstrations include:

- Database connectivity.
- Table creation.
- SQL queries.
- Data insertion and retrieval.
- Database backup.
- Restore testing.

The project maintains a distinction between the application database and the separate RDS/Aurora demonstration databases.

## 15. Testing and Verification

The following cloud service operations were demonstrated:

| Service | Demonstrated functionality |
|---|---|
| S3 | Bucket creation, file storage, access configuration |
| EC2 | Instance creation and running state |
| EBS | Volume creation and attachment |
| EBS Snapshots | Snapshot creation and completion |
| Lambda | Function configuration and execution |
| IAM | User, group, role, and policy configuration |
| RDS | PostgreSQL database operations |
| Aurora | Database connectivity and Data API queries |
| CloudWatch | Lambda execution logs |

These demonstrations verify selected service operations through LocalStack. They do not establish production AWS deployment or full guest operating system functionality.

## 16. Demonstration Video

The group project demonstration video is included in:

```text
documentation/Group_Video.mp4
```

The video presents the project and its implementation.

The video is tracked using Git Large File Storage (Git LFS) because of its large file size.

To retrieve the video after cloning:

```bash
git lfs install
git lfs pull
```

## 17. Limitations

- The cloud services are simulated locally using LocalStack.
- LocalStack does not provide the same production environment as actual AWS.
- The EC2 demonstration does not establish a fully tested guest operating system deployment.
- EBS volume attachment does not demonstrate guest-level filesystem mounting.
- Some AWS features may have differences or limitations in LocalStack.
- Actual cloud deployment, production scalability, and production security have not been established by this demonstration.

## 18. Future Improvements

Possible future improvements include:

- Deploying the application to actual AWS infrastructure.
- Implementing production-grade authentication and security.
- Introducing automated testing and CI/CD pipelines.
- Improving monitoring and operational observability.
- Implementing automated database backups.
- Improving application scalability.
- Adding more learning management functionality.

## 19. Conclusion

My Academy demonstrates the development of a web-based Learning Management System integrated with cloud computing concepts.

The project combines frontend and backend technologies, PostgreSQL database management, Docker containerization, and AWS-compatible cloud services simulated using LocalStack.

Through the implementation and demonstration of S3, EC2, EBS, Lambda, IAM, RDS, Aurora, and CloudWatch Logs, the group explored important cloud computing concepts, including object storage, virtual infrastructure, access management, serverless computing, database services, backup, and monitoring.

This project provided practical experience in developing an application and exploring cloud infrastructure in a controlled local environment.

---

<p align="center">
  <strong>HARAMAYA UNIVERSITY</strong><br>
  College of Computing and Informatics<br>
  Department of Information Systems<br><br>
  <strong>Cloud Computing Group Assignment</strong>
</p>