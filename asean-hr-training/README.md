### Prerequisites

Ensure you have the following installed:
- Node.js (v18.x or later)
- Yarn (v1.22.0 or later)
- Npm (v10.5.0 or later)

## Rules Commit Messages and Branch
1. Use Descriptive Branch Names:
	- Structure:
		<required type>/<optional: Ticket>_<required branch-name>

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
		<type>[optional scope]: <description>
		[optional body]
		[optional footer(s)]

	- Examples:
		* Commit message with no body: fix: Fix bug in user authentication
		* Commit message with scope : feat(lang): add Polish language
		* Commit message with body: 
		feat: Add new user profile page
		Create a new user profile page that displays user information, recent activities, and settings.


## Note: Before you push your commits, please make sure to follow these steps to ensure code quality and consistency:
Pre-Push Checklist:
1. Lint Check:
	yarn lint:check
	or
	npm run lint:check
2. Code Formatting:
	yarn format
	or
	npm run format
3. Build Project:
	yarn build
	or
	npm run build
4. Type Check:
	yarn type:check
	or
	npm run type:check

These commands help ensure that your code adheres to the project's style guide, passes all checks, and builds successfully.

# Project Structure
# NOTE: Ignore locale!!!
nextjs-project/
├── locales/ 				 					# Directory containing translation files for internationalization
│	├── [en]/									# Directory for English language translations
│   │	├── common.json/ 						# JSON file containing common English translations
│   │	├── ...									# Additional JSON files for English translations if needed
│   └── ...					 					# Additional JSON files for English translations if needed
├── public/                  					# Static assets (images, fonts, etc.)
├── src/                     					# Source code
│   ├── components/          					# Reusable UI components
│   ├── app/               	 					# Next.js pages
│   │	├── [locale]/
│   │	│	├── page.tsx            			# Home page (route: /[locale]/)
│   │	│	├── page.module.css            		# CSS module for Home page (route: /[locale]/)
│   │	│	├── globals.css            			# CSS module for Global
│   │	│	├── layout.tsx            			# Layout for page
│   │	│	├── login/							# Login subdirectory
│   │	│	│	├── _components					# Component for Login page (route: /[locale]/login)
│   │	│	│	├── page.tsx					# Login page (route: /[locale]/login)
│   │	│	│	├── page.module.css				# CSS module for Login page
│   │	│	│	└── ...
│   │	│	├── products/						# Products subdirectory
│   │	│	│	├── _components					# Component for Products page (route: /[locale]/products)
│   │	│	│	├── page.tsx					# Products page (route: /[locale]/products)
│   │	│	│	├── page.module.css				# CSS module for Products page
│   │	│	│	├── [id]						# Dynamic product pages (route: /[locale]/products/[id])
│   │	│	│	│	├── _components				# Component for Dynamic product page (route: /[locale]/products/:id)
│   │	│	│	│	├── page.tsx				# Dynamic product page (route: /[locale]/products/:id)
│   │	│	│	│	├── page.module.css			# CSS module for the Dynamic product page
│   │	│	│	│	├── edit					# Dynamic product edit pages (route: /[locale]/products/[id]/edit)
│   │	│	│	│	│	├── _components			# Component for Dynamic product page (route: /[locale]/products/:id/edit)
│   │	│	│	│	│	├── page.tsx			# Dynamic product edit page (route: /[locale]/products/:id/edit)
│   │	│	│	│	│	├── page.module.css		# CSS module for the Dynamic product edit page
│   │	│	│	│	│	└── ...
│   │	│	│	│	├── create					# Dynamic product create pages (route: /[locale]/products/[id]/create)
│   │	│	│	│	│	└── ...
│   │	│	│	│	└── ...
│   │	│	│	└── ...
│   │	│	└── ...
│   │	├── layouts/             				# Layout components
│   │	├── styles/              				# Global styles (CSS, SCSS, or CSS-in-JS)
│   │	├── utils/               				# Utility functions, helpers
│   │	├── functions/           				# API calls, data fetching functions
│   │	├── hooks/               				# Custom hooks
│   │	├── constants/           				# Constant values (config)
│   │	├── enums/           	 				# Constant values (enums)
│   │	├── types/               				# Data models or types
│   │	├── stores/              				# React Contexts
│   │	├── lib/                 				# Utility libraries, third-party integrations
│   │	├── tests/               				# Test files (unit, integration, e2e)
│   │	└── ...
│   └── ...
├── .gitignore               # Git ignore file
├── .babelrc                 # Babel configuration !!!Todo: pending...
├── package.json             # Node.js dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── next.config.mjs          # Next.js configuration
├── README.md                # Project documentation
├── i18nConfig.ts            # I18n configuration
├── .prettierrc.json         # Prettier configuration
├── .gitlab-ci.yml			 # CI configuration
├──	.eslintrc.json			 # ESlint configuration
├── .env.example             # Local environment variables/Example
└── ...

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Run docker
``` To build the Docker containers, execute the following command:
docker-compose build
``` To start the Docker containers in detached mode (background), execute the following command:
docker-compose up -d

## Rule:

- Before pushing code or creating a merge request, please ensure the following checks have been performed. In case of errors during these processes, they must be addressed, even if they are warnings.

# TypeScript and Code Quality Checks

``` Linting: Ensure code style and best practices are adhered to by executing:
npm run lint:check

``` Code Formatting: Verify consistent code formatting with:
npm run format:check

``` TypeScript Type Checking: Validate type correctness with:
npm run ts

# Building the Application

``` Building the Application: Generate production-ready build artifacts by running:
npm run build

!!! These commands ensure code quality, adherence to standards, and the generation of a production-ready build.