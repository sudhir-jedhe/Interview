## Method 6: Run with npm\_config\_loglevel

```bash
npm run build --loglevel verbose
```

Provides additional npm diagnostics.

***

# Common Lifecycle Script Issues

## Issue 1: Script Not Found

```bash
npm ERR! missing script: build
```

Check:

```json
{
  "scripts": {
    "build": "webpack"
  }
}
```

***

## Issue 2: Dependency Missing

```bash
webpack: command not found
```

Fix:

```bash
npm install webpack --save-dev
```

***

## Issue 3: Permission Problems (Linux/Mac)

```bash
chmod +x script.sh
```

***

# 3. Lifecycle Scripts in CI/CD

Lifecycle scripts are heavily used in build pipelines.

***

# Example CI Pipeline

### package.json

```json
{
  "scripts": {
    "lint": "eslint src",
    "test": "jest",
    "build": "webpack"
  }
}
```

Pipeline:

```text
Code Commit
↓
Lint
↓
Test
↓
Build
↓
Deploy
```

***

# CI/CD Use Case 1: Code Quality Enforcement

```json
{
  "scripts": {
    "pretest": "eslint src",
    "test": "jest"
  }
}
```

Output:

```text
Bad Code
↓
Pipeline Stops
```

Prevents broken code deployment.

***

# CI/CD Use Case 2: Automated Testing

```json
{
  "scripts": {
    "test": "jest"
  }
}
```

Every pull request:

```text
Run Tests
↓
Approve PR
```

***

# CI/CD Use Case 3: Build Verification

```json
{
  "scripts": {
    "build": "webpack"
  }
}
```

Ensures:

```text
Application Compiles
```

before deployment.

***

# CI/CD Use Case 4: Publish Validation

```json
{
  "scripts": {
    "prepublishOnly": "npm test"
  }
}
```

Flow:

```text
Run Tests
↓
Publish Package
```

Commonly used in npm package publishing workflows. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9)

***

# CI/CD Use Case 5: Release Automation

```json
{
  "scripts": {
    "version": "npm run changelog",
    "postversion": "git push --tags"
  }
}
```

Automates:

```text
Version Updates
Git Tags
Release Notes
```

Lifecycle hooks such as `version` and `postversion` are present in real package configurations. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9)

***

# Real Enterprise Example

```json
{
  "scripts": {

    "pretest": "eslint src",

    "test": "jest",

    "posttest": "npm run coverage",

    "prebuild": "rimraf dist",

    "build": "webpack",

    "postbuild": "npm run deploy"
  }
}
```

Flow:

```text
Lint
↓
Unit Tests
↓
Coverage Report
↓
Clean Build
↓
Compile
↓
Deploy
```

***

# Senior Interview Answer

> npm lifecycle scripts are automated hooks that run before or after npm commands. Typical examples include `pretest`, `posttest`, `prebuild`, `postbuild`, `prepack`, and `prepublishOnly`. They help automate validation, testing, building, packaging, and deployment processes. In CI/CD pipelines, lifecycle scripts ensure code quality by running lint checks, automated tests, build verification, coverage reports, and release tasks before code reaches production. Hooks such as `prepack`, `prepublishOnly`, `pretest`, and `postversion` are commonly used to automate package validation and release workflows. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9), [\[Persistent...P_20260306 \| Word\]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B4E7CCBA4-17D4-4751-A929-1C47C7E940C7%7D&file=Persistent%20Proposal%20for%20Garuda%20Aerospace%20RFP_20260306.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

# More npm Lifecycle Script Examples

For senior Node.js interviews, interviewers often ask **real-world lifecycle automation scenarios** rather than definitions.

***

# Example 1: Automatic Lint → Test → Build

### package.json

```json
{
  "scripts": {
    "prebuild": "npm run lint && npm run test",

    "build": "webpack",

    "postbuild": "echo Build completed"
  }
}
```

Run:

```bash
npm run build
```

Execution:

```text
Lint
 ↓
Test
 ↓
Build
 ↓
Success Message
```

***

# Example 2: Database Migration Before Start

```json
{
  "scripts": {
    "prestart": "node migrate-db.js",

    "start": "node server.js"
  }
}
```

Flow:

```text
Run Migration
 ↓
Start Application
```

Useful in:

```text
Microservices
Production Deployments
```

***

# Example 3: Generate Environment Configs

```json
{
  "scripts": {
    "predev": "node scripts/config.js",

    "dev": "nodemon server.js"
  }
}
```

Flow:

```text
Generate Config
 ↓
Start Dev Server
```

***

# Example 4: Security Scan Before Deployment

```json
{
  "scripts": {
    "predeploy": "npm audit",

    "deploy": "node deploy.js"
  }
}
```

Flow:

```text
Security Check
 ↓
Deployment
```

***

# Example 5: Docker Build Automation

```json
{
  "scripts": {
    "predocker": "npm run test",

    "docker": "docker build -t app ."
  }
}
```

Flow:

```text
Test
 ↓
Docker Build
```

***

# Example 6: Git Hooks + npm Scripts

```json
{
  "scripts": {
    "precommit": "npm run lint",

    "commit": "git commit"
  }
}
```

Prevent:

```text
Bad Code
Broken Formatting
```

from entering repository.

***

# How to Handle Errors in Lifecycle Scripts

## Pattern 1: Stop Pipeline on Failure

```json
{
  "scripts": {
    "build": "eslint . && jest && webpack"
  }
}
```

Behavior:

```text
ESLint Fails
 ↓
Stop Execution
```

***

## Pattern 2: Custom Error Message

```json
{
  "scripts": {
    "test": "jest || echo \"Tests Failed\""
  }
}
```

Output:

```text
Tests Failed
```

***

## Pattern 3: Explicit Exit Code

```javascript
if(!configExists){

  console.error(
    "Missing Config"
  );

  process.exit(1);
}
```

CI/CD systems rely on:

```text
Exit Code 0 → Success

Exit Code 1 → Failure
```

***

## Pattern 4: Error Handling Script

```json
{
  "scripts": {
    "build": "node build.js"
  }
}
```

```javascript
try {

  build();

} catch(err) {

  console.error(err);

  process.exit(1);

}
```

Recommended for:

```text
Custom Build Tools
Deployment Scripts
Migration Scripts
```

***

## Pattern 5: Fail Fast

Bad:

```json
{
  "build":
    "eslint .; jest; webpack"
}
```

All commands run.

***

Good:

```json
{
  "build":
    "eslint . && jest && webpack"
}
```

Stops immediately on failure.

***

# Best Practices for Lifecycle Scripts in CI/CD

## 1. Keep Scripts Small

Bad:

```json
{
  "build":
    "1000 line bash script"
}
```

Good:

```json
{
  "build":
    "node scripts/build.js"
}
```

***

## 2. Fail Fast

```json
{
  "test":
    "eslint . && jest"
}
```

Immediate feedback.

***

## 3. Use npm ci in Pipelines

Instead of:

```bash
npm install
```

Use:

```bash
npm ci
```

Benefits:

```text
Faster

Deterministic

Uses package-lock.json
```

***

## 4. Separate Build and Deploy

Bad:

```json
{
  "build":
    "webpack && aws deploy"
}
```

Good:

```json
{
  "build":"webpack",

  "deploy":"aws deploy"
}
```

Easier debugging.

***

## 5. Add Logging

```json
{
  "build":
    "echo Starting Build && webpack"
}
```

Helpful in:

```text
GitHub Actions

Jenkins

Azure DevOps
```

***

## 6. Use Environment Variables

```json
{
  "build":
    "NODE_ENV=production webpack"
}
```

Avoid hardcoding.

***

## 7. Run Security Checks

```json
{
  "predeploy":
    "npm audit"
}
```

Checks vulnerabilities before release.

***

## 8. Enforce Quality Gates

```json
{
  "prebuild":
    "eslint src",

  "pretest":
    "npm run lint"
}
```

Flow:

```text
Lint
 ↓
Test
 ↓
Build
 ↓
Deploy
```

***

# Real Enterprise CI/CD Flow

```json
{
  "scripts": {

    "lint": "eslint src",

    "test": "jest",

    "coverage": "jest --coverage",

    "build": "webpack",

    "security": "npm audit",

    "deploy": "node deploy.js"
  }
}
```

Pipeline:

```text
Developer Push
 ↓
Lint
 ↓
Unit Test
 ↓
Coverage Check
 ↓
Security Scan
 ↓
Build
 ↓
Deploy
```

***

# Frequently Asked Interview Questions

### What happens if prebuild fails?

```text
build is NOT executed
```

***

### Can postbuild run if build fails?

```text
No
```

***

### Why use lifecycle scripts instead of manual execution?

```text
Automation

Consistency

CI/CD Integration

Reduced Human Errors
```

***

### Why use npm scripts over shell scripts?

```text
Cross-platform

Easy to Maintain

Built into npm

Version Controlled
```

# Senior-Level Interview Answer

> In enterprise CI/CD pipelines, lifecycle scripts automate quality checks and deployments. I typically use `pretest` for linting, `test` for Jest execution, `prebuild` for validation, `build` for packaging, and `predeploy` for security scanning. Scripts should be small, fail fast, provide meaningful logs, use environment variables, and return proper exit codes so CI systems such as GitHub Actions, Jenkins, and Azure DevOps can reliably detect failures and stop deployments.

# npm Lifecycle Scripts for Deployment

In real-world CI/CD pipelines, lifecycle scripts are often used to validate, test, build, package, and deploy applications automatically. Common lifecycle hooks used in package manifests include `pretest`, `prepack`, `prepublishOnly`, `version`, and `postversion`. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9), [\[Persistent...P_20260306 \| Word\]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B4E7CCBA4-17D4-4751-A929-1C47C7E940C7%7D&file=Persistent%20Proposal%20for%20Garuda%20Aerospace%20RFP_20260306.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

***

# Example 1: Deployment Pipeline

```json
{
  "scripts": {

    "predeploy": "npm run test && npm run build",

    "deploy": "node scripts/deploy.js",

    "postdeploy": "echo Deployment completed"
  }
}
```

Run:

```bash
npm run deploy
```

Flow:

```text
Run Tests
 ↓
Build Application
 ↓
Deploy
 ↓
Success Notification
```

***

# Example 2: AWS Deployment

```json
{
  "scripts": {

    "predeploy":
      "npm run lint && npm run test",

    "deploy":
      "aws s3 sync dist s3://my-app",

    "postdeploy":
      "echo Production deployment complete"
  }
}
```

Flow:

```text
Lint
 ↓
Test
 ↓
Deploy
 ↓
Notify
```

***

# Example 3: Docker Deployment

```json
{
  "scripts": {

    "predeploy":
      "npm run build",

    "deploy":
      "docker build -t app .",

    "postdeploy":
      "docker push app"
  }
}
```

***

# Example 4: Release Pipeline

```json
{
  "scripts": {

    "prepublishOnly":
      "npm run test",

    "version":
      "npm run changelog",

    "postversion":
      "git push --tags"
  }
}
```

Lifecycle hooks such as `prepublishOnly`, `version`, and `postversion` are commonly used in package publishing and release workflows. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9)

***

# npm Lifecycle Script Error Handling

A senior-level interview topic is:

```text
How do you ensure deployment stops on failures?
```

***

## Fail Fast Pattern

✅ Good

```json
{
  "scripts": {
    "build":
      "eslint . && jest && webpack"
  }
}
```

Execution:

```text
ESLint Fails
 ↓
Stop
```

No build occurs.

***

## Poor Pattern

❌ Bad

```json
{
  "scripts": {
    "build":
      "eslint . ; jest ; webpack"
  }
}
```

All commands continue.

Can deploy broken code.

***

# Using Exit Codes

### deploy.js

```javascript
try {

  deployApp();

} catch(error) {

  console.error(error);

  process.exit(1);

}
```

CI/CD systems detect:

```text
0 = Success

1 = Failure
```

***

# Validation Before Deployment

```json
{
  "scripts": {

    "predeploy":
      "node validate-env.js",

    "deploy":
      "node deploy.js"
  }
}
```

### validate-env.js

```javascript
if (!process.env.API_KEY) {

  console.error(
    "API_KEY Missing"
  );

  process.exit(1);
}
```

Benefits:

```text
Prevent bad deployments

Fail early

Clear error message
```

***

# Logging Best Practices

```json
{
  "scripts": {
    "build":
      "echo Starting Build && webpack"
  }
}
```

Output:

```text
Starting Build
```

Helps troubleshoot build failures.

***

# Best Practices for npm Scripts in CI/CD Pipelines

## 1. Use npm ci Instead of npm install

✅ Recommended

```bash
npm ci
```

Benefits:

```text
Faster

Repeatable

Uses lock file
```

***

## 2. Separate Build and Deploy

✅ Good

```json
{
  "scripts": {

    "build": "webpack",

    "deploy": "node deploy.js"
  }
}
```

Avoid:

```json
{
  "scripts": {
    "build":
      "webpack && deploy"
  }
}
```

Reason:

```text
Easier Debugging
```

***

## 3. Perform Validation Early

Example:

```json
{
  "scripts": {
    "pretest":
      "eslint src"
  }
}
```

Flow:

```text
Lint
 ↓
Test
 ↓
Build
```

Lifecycle hooks like `pretest` are commonly used to run checks before tests. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9)

***

## 4. Keep Scripts Small

✅ Better

```json
{
  "scripts": {
    "build":
      "node scripts/build.js"
  }
}
```

Instead of:

```json
{
  "scripts": {
    "build":
      "very long shell command..."
  }
}
```

***

## 5. Use Environment Variables

```json
{
  "scripts": {
    "build":
      "NODE_ENV=production webpack"
  }
}
```

Avoid:

```javascript
const env = "production";
```

Hard-coded values.

***

## 6. Add Security Checks

```json
{
  "scripts": {
    "security":
      "npm audit"
  }
}
```

Pipeline:

```text
Audit
 ↓
Build
 ↓
Deploy
```

***

## 7. Generate Coverage Reports

```json
{
  "scripts": {

    "test":
      "jest",

    "posttest":
      "jest --coverage"
  }
}
```

Lifecycle patterns such as `posttest` are used to execute actions after tests complete. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9)

***

# Enterprise CI/CD Example

```json
{
  "scripts": {

    "lint": "eslint src",

    "test": "jest",

    "security": "npm audit",

    "build": "webpack",

    "deploy": "node deploy.js"
  }
}
```

Pipeline:

```text
Developer Push
 ↓
Lint
 ↓
Test
 ↓
Security Scan
 ↓
Build
 ↓
Deploy
```

***

# Interview Questions

### What happens if predeploy fails?

```text
deploy will not execute
```

***

### What happens if build returns exit code 1?

```text
Pipeline fails immediately
```

***

### Why use lifecycle scripts in CI/CD?

```text
Automation

Consistency

Quality Gates

Reduced Manual Steps

Repeatable Deployments
```

***

# Senior-Level Interview Answer

> In production CI/CD pipelines, I use lifecycle scripts to enforce quality gates before deployment. Typically, `pretest` runs linting, `test` executes unit tests, `predeploy` validates configuration and performs security checks, and `deploy` handles the actual release. Scripts should fail fast using proper exit codes, produce meaningful logs, remain small and modular, and use `npm ci` for deterministic builds. This ensures reliable, repeatable, and secure deployments across environments. [\[What shoul...ogin Flow? \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMjg5Njk3MTUxNjgyMTUwNCJ9), [\[Persistent...P_20260306 \| Word\]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B4E7CCBA4-17D4-4751-A929-1C47C7E940C7%7D&file=Persistent%20Proposal%20for%20Garuda%20Aerospace%20RFP_20260306.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

# npm Script Exit Codes Explained

**Exit codes** are how npm scripts communicate success or failure to npm, CI/CD pipelines, Docker, Jenkins, GitHub Actions, Azure DevOps, etc.

Think of them as:

```text
0  = Success ✅
1+ = Failure ❌
```

Many automation and deployment systems rely on exit codes to decide whether to continue or stop execution. For example, CI/CD workflows discussed in internal DevOps and npm-related materials use build/test stages that proceed only when previous commands succeed. [\[DevOps Ini...Procedure \| PDF\]](https://persistentsystems.sharepoint.com/sites/intranet/D&OE/ProcessDocumentsRepository/DevOps%20Initiation%20Procedure.pdf?web=1), [\[Persistent...y response \| PowerPoint\]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BB8DC8BD6-2E26-4528-8827-3F3E032A1303%7D&file=Persistent%20Metamo%20API%20gateway%20response.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

***

# 1. Exit Code 0 (Success)

### package.json

```json
{
  "scripts": {
    "build": "echo Build Successful"
  }
}
```

Run:

```bash
npm run build
```

Result:

```text
Exit Code = 0
```

Pipeline continues.

***

# 2. Exit Code 1 (Failure)

### package.json

```json
{
  "scripts": {
    "build": "node build.js"
  }
}
```

### build.js

```javascript
throw new Error(
  "Compilation Failed"
);
```

Output:

```text
npm ERR!
```

Result:

```text
Exit Code = 1
```

Pipeline stops immediately.

***

# 3. Using process.exit()

Node provides:

```javascript
process.exit(code);
```

### Success

```javascript
process.exit(0);
```

Means:

```text
Completed Successfully
```

***

### Failure

```javascript
process.exit(1);
```

Means:

```text
Execution Failed
```

***

# Real Example

### validate-env.js

```javascript
if (!process.env.API_KEY) {

  console.error(
    "Missing API_KEY"
  );

  process.exit(1);

}

console.log(
  "Validation Passed"
);

process.exit(0);
```

### package.json

```json
{
  "scripts": {
    "predeploy":
      "node validate-env.js",

    "deploy":
      "node deploy.js"
  }
}
```

Execution:

```text
Validation Failed
 ↓
Exit Code 1
 ↓
Deploy NOT Executed
```

***

# 4. How npm Uses Exit Codes

### package.json

```json
{
  "scripts": {
    "lint": "eslint src",

    "test": "jest",

    "build": "webpack"
  }
}
```

Execution:

```bash
npm run lint
```

If ESLint finds errors:

```text
Exit Code 1
```

Result:

```text
Script Failed
```

npm shows:

```text
npm ERR!
```

***

# 5. Chained Commands and Exit Codes

### Good

```json
{
  "scripts": {
    "build":
      "eslint . && jest && webpack"
  }
}
```

Flow:

```text
ESLint
 ↓
Jest
 ↓
Webpack
```

If ESLint fails:

```text
Exit Code 1
 ↓
Stop Execution
```

***

### Bad

```json
{
  "scripts": {
    "build":
      "eslint . ; jest ; webpack"
  }
}
```

Flow:

```text
ESLint Fails
 ↓
Still Runs Jest
 ↓
Still Runs Webpack
```

Can hide failures.

***

# 6. Lifecycle Scripts and Exit Codes

### package.json

```json
{
  "scripts": {

    "pretest": "eslint src",

    "test": "jest"
  }
}
```

Run:

```bash
npm test
```

If:

```text
pretest returns 1
```

Then:

```text
test never executes
```

This behaviour is important for lifecycle hooks such as `pretest`, `prepack`, and `prepublishOnly`. [\[Axios NPM...Axios, at \| Viva Engage\]](https://engage.cloud.microsoft/main/threads/eyJfdHlwZSI6IlRocmVhZCIsImlkIjoiMzc5Mzk1ODAxNDE1NjgwMCJ9)

***

# 7. Capturing Exit Codes

Linux/Mac:

```bash
echo $?
```

Windows:

```cmd
echo %ERRORLEVEL%
```

Example:

```bash
npm test
```

Output:

```text
1
```

Meaning:

```text
Tests Failed
```

***

# 8. Custom Error Handling

```javascript
try {

  build();

  process.exit(0);

} catch(error) {

  console.error(error);

  process.exit(1);

}
```

Industry standard pattern.

***

# 9. GitHub Actions Example

```yaml
- run: npm test
```

If:

```text
Exit Code = 1
```

GitHub Actions:

```text
❌ Job Failed
```

If:

```text
Exit Code = 0
```

```text
✅ Continue Pipeline
```

***

# 10. Jenkins Example

```groovy
stage('Test') {
    sh 'npm test'
}
```

If Jest returns:

```text
Exit Code 1
```

Jenkins marks build:

```text
FAILED
```

***

# Interview Questions

## What exit code indicates success?

```text
0
```

***

## What exit code indicates failure?

```text
Non-zero

1, 2, 100, etc.
```

***

## What happens if a predeploy script returns exit code 1?

```text
Deployment stops.
```

***

## Why are exit codes important?

```text
Allow automation tools

CI/CD pipelines

Docker

Kubernetes

Jenkins

GitHub Actions

to detect success/failure.
```

***

## Senior-Level Interview Answer

> npm scripts return exit codes to indicate whether a task succeeded or failed. An exit code of `0` means success, while any non-zero value indicates failure. npm propagates these exit codes to CI/CD systems such as Jenkins, GitHub Actions, and Azure DevOps. In production pipelines, I use lifecycle scripts and validation checks that return `process.exit(1)` on failure, ensuring deployments stop immediately when tests, linting, security scans, or environment validations fail. This creates reliable and fail-fast automation.
