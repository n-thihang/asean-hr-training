## Prerequisites

Ensure you have the following installed:

- Node.js (v18.x or later)
- Yarn (v1.22.0 or later)
- Npm (v10.5.0 or later)

## Convention:

1. File name of module: Kebab case.
2. Variable/Function: Camel case.
3. Coding standards and Style Guides: Use tools ESLint and Prettier.

## Rules Commit Messages and Branch

1. Use Descriptive Branch Names:

   - Structure:
     <required type>/<optional: Ticket>\_<required branch-name>

   - Type:
     Feature branches: feature/branch-name
     Bugfix branches: bugfix/branch-name
     Hotfix branches: hotfix/branch-name
     FIx branches: fix/branch-name
     Release branches: release/branch-name

   Examples:
   feature/add-user-authentication
   bugfix/#123456_fix-login-error

2. Commit Messages

   - Keep Messages Concise and Descriptive:
     Limit the subject line to 50 characters.
     Provide a detailed description if necessary, wrapped at 72 characters.
     Use the imperative mood (e.g., "Add feature" instead of "Added feature").

   - Structure:
     <required type>[optional scope]: <description>
     [optional body]
     [optional footer(s)]

   - Examples:
     - Commit message with no body: fix: Fix bug in user authentication
     - Commit message with scope : feat(lang): add Polish language
     - Commit message with body:
       feat: Add new user profile page
       Create a new user profile page that displays user information, recent activities, and settings.

## Before you push your commits, please make sure to follow these steps to ensure code quality and consistency:

Pre-Push Checklist:

```bash
1. Linting: Ensure code style and best practices are adhered to by executing:
	$ npm run lint:check

2. Code Formatting: Verify consistent code formatting with:
	$ npm run format

3. TypeScript Type Checking: Validate type correctness with:
	$ npm run type:check

4. Building the Application: Generate production-ready build artifacts by running:
	$ npm run build

-	All in one command:
	$ npm run lint:check && npm run format && npm run type:check && npm run build (for npm)
	$ yarn lint:check && yarn format && yarn type:check && yarn build (for yarn)

!!! These commands ensure code quality, adherence to standards, and the generation of a production-ready build.
```

## Installation

```bash
$ npm install
```

## Database:

```bash
If you don't have a MySQL server installed, you can use Docker to create one. Follow these steps:
1. Ensure Network Exists:
- Make sure you have a Docker network named asean-hr-api.
- You can list all Docker networks with the following command:
	`docker network ls`
- If the network doesn't exist, create it with the following command:
	`docker network create asean-hr-api`
2. Create MySQL Database:
- Run the following command to create a MySQL database in Docker and connect it to the asean-hr-api network:
	`docker-compose -f docker-compose-mysql.yml up -d`
3. Verify MySQL Container:
- Ensure the MySQL container is running by listing all Docker containers:
	`docker ps`
```

## Migration Data(lib TypeORM):

```bash
1. Using CLI Commands:
- Create a Migration: To create a new migration file, use the following command:
	$ npm run migration:create --name=MigrationName

Replace MigrationName with a descriptive name for your migration. This command will create a new migration file in the designated migration directory.

- Generate a Migration: To generate a new migration file based on changes in your entities, use the following command:
	$ npm run migration:generate --name=MigrationName

Replace MigrationName with a descriptive name for your migration. This command will generate a migration file that reflects the changes made to your entity files.

- Run All Migrations: To run all pending migrations and apply them to the database, use the following command:
	$ npm run migration:run

This command will execute all the migrations that have not yet been run, updating your database schema accordingly.

- Additional Notes:
Migration Directory: Ensure that your migration files are placed in the correct directory specified in your TypeORM configuration file (e.g., ormconfig.json or equivalent).
Reverting Migrations: If you need to revert the last migration, you can use the following command:
	$ npm run migration:revert

This command will revert the most recently applied migration.
```

## Running the app

```bash
# development
	$ npm run start

# watch mode
	$ npm run start:dev

# production mode
	$ npm run start:prod
```

## Clear Architecture

```bash
# definition
Clean architecture is a software design philosophy that separates the elements of a design into ring levels. An important goal of clean architecture is to provide developers with a way to organize code in such a way that it encapsulates the business logic but keeps it separate from the delivery mechanism.

# Image
![Description of Image](https://miro.medium.com/v2/resize:fit:720/format:webp/1*2nqUx2LoWvC2sK91HVZcFQ.png)

#
Concretely, there are 4 main packages: presentations, domain, usecases and infrastructure. These packages have to respect these rules:

1. usecases: This is the applications business layer, in this folder it will contain the existing business flows of the application in the form of use cases.
2. domains : Represents the enterprise business layer in the form of models and abstractions from the repository.
3. infrastructures : Contains frameworks and external tools, such as database, repository configuration and implementation.
4. presentations : Adapter that connects the use case with the external layer.

```

## ASEAN-HR-TRAINING-API File Structure

```bash

ASEAN-HR-TRAINING-API/
├── tsconfig.json                           # TypeScript configuration file, defines compiler options and file inclusions.
├── tsconfig.build.json                    	# TypeScript build configuration file, used specifically for building the application.
├── package.json                            # Node.js dependencies and scripts; defines project metadata and npm/yarn commands.
├── nest-cli.json                          	# NestJS CLI configuration file, contains CLI-specific settings.
├── .prettierrc                             # Prettier configuration file, specifies code formatting rules.
├── .editorconfig                           # EditorConfig file, provides coding style rules for consistent formatting across different editors.
├── .prettierignore                         # Prettier ignore file, specifies files and directories that should be excluded from formatting.
├── .gitignore                              # Git ignore file, specifies files and directories that Git should ignore.
├── .eslintrc.js                           	# ESLint configuration file, contains rules and settings for code linting.
├── .env.example                           	# Example environment variables file; provide a template for local environment configuration.
├── .gitlab-ci.yml                          # GitLab CI/CD configuration file, defines the pipeline and build processes for continuous integration and deployment.
├── src/                                    # Source code directory, contains the main application code.
│   ├── common/                             # Common utilities and shared resources used across the project.
│   │   ├── constants/                      # Define constants used throughout the application.
│   │   ├── dtos/                           # Data Transfer Objects (DTOs), define the shape of data for API requests and responses.
│   │   ├── enums/                          # Enumerations used throughout the application.
│   │   ├── exceptions/                     # Custom exceptions for handling specific error conditions.
│   │   ├── interfaces/                     # Define TypeScript interfaces for type definitions.
│   │   └── ...                             # Other common resources.
│   ├── domain/                             # Core business logic and domain entities.
│   │   ├── entities/                      	# Core domain entities, representing the main objects in the domain.
│   │   ├── models/                        	# Domain models that encapsulate business logic and rules.
│   │   ├── services/                      	# Domain services that contain business logic not tied to a specific entity.
│   │   ├── repositories/                  	# Domain repositories for abstracting data access.
│   │   └── ...                            	# Other domain-specific resources.
│   ├── infrastructure/                     # Infrastructure-related code and configurations.
│   │   ├── config/                        	# Configuration files for various aspects of the application.
│   │   │   ├── environment-config/         # Environment configuration module and service.
│   │   │   ├── swagger/                    # Swagger configuration for API documentation.
│   │   │   ├── typeorm/                    # TypeORM configuration module and service for database interactions.
│   │   │   └── ...                         # Other configuration files.
│   │   ├── common/                         # Common utilities and shared resources specific to the infrastructure layer.
│   │   │   ├── constants/                  # Define constants used throughout the infrastructure layer.
│   │   │   ├── enums/                      # Define enumerations used in the infrastructure layer.
│   │   │   ├── exceptions/                 # Custom exceptions specific to the infrastructure layer.
│   │   │   ├── interfaces/                 # Define TypeScript interfaces for type definitions in the infrastructure layer.
│   │   │   ├── decorators/                 # Custom decorators used within the application.
│   │   │   ├── filters/                    # Filters for handling exceptions and other concerns.
│   │   │   ├── guards/                     # Guards for authorization and authentication.
│   │   │   ├── interceptors/               # Interceptors for modifying request/response behavior.
│   │   │   └── ...                         # Other common infrastructure resources.
│   │   ├── controllers/                    # Controllers for handling incoming requests and returning responses.
│   │   ├── entities/                       # Database entity definitions, mapping database tables to TypeScript classes.
│   │   ├── logger/                         # Logger configuration and utilities for logging within the application.
│   │   ├── mailer/                         # Module for handling email functionalities.
│   │   ├── providers/                      # Providers for injecting dependencies.
│   │   ├── repositories/                   # Repositories for data access and manipulation.
│   │   ├── services/                       # Services containing business logic.
│   │   ├── usecases-proxy/                 # Proxies for handling use cases.
│   ├── usecases/                           # Use cases directory, organizes business logic into distinct use cases.
│   │   ├── [name]/                         # Directory for a specific use case or feature.
│   │   │   ├── [name].usecase.ts           # Implementation of the specific use case or feature.
│   │   │   └── ...                         # Other files related to this use case.
│   │   └── ...                             # Other use case directories.
│   ├── app.module.ts                       # The root module of the application, which imports and provides other modules.
│   ├── main.ts                             # The entry point of the application, where the NestJS application is bootstrapped.
│   └── ...                                 # Other application files.
└── ...                                     # Other files and directories outside the `src` directory.
```

## Running Development Container in Visual Studio Code

```bash
### Prerequisites
- **Visual Studio Code**: Ensure you have Visual Studio Code installed on your machine.
- **Docker**: Install Docker Desktop for your operating system.
### Running the Development Container
- Open the Command Palette:
	Press Ctrl+Shift+P (Windows/Linux) or Cmd+Shift+P (macOS) to open the Command Palette.
- Remote-Containers: Reopen in Container
	Type Remote-Containers: Reopen in Container in the Command Palette and select it.
- Select a DevContainer Configuration
	If prompted, choose the appropriate configuration from .devcontainer/devcontainer.json. This file defines the settings for your development container, including Dockerfile or Docker Compose configurations.
- Wait for Container Setup
	VS Code will build the Docker image and set up the development container according to the configuration specified.
- Start Developing
	Once the container is built and started, you'll be working inside the development container environment.
	VS Code will automatically install any specified extensions and configure the environment as defined in devcontainer.json.
```
