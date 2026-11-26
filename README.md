
# Wrangler D1 Error 7404 — Minimal Reproduction

## Environment

- Operating system: Windows 10
- Node.js: 24.22.0
- npm: 11.19.1
- Wrangler: 4.168.0

## Problem

Wrangler returns error 7404 when accessing an existing Cloudflare D1 database using an explicit configuration file.

The same database can be accessed successfully through a different configuration file in the same project directory.

## Observed behavior

The following errors were observed:

- D1 database not found (error 7404).
- Worker deployment failed because the D1 binding could not be resolved (error 10181).

The database exists and contains eight tables.

## Configuration

The repository contains a minimal Wrangler configuration and a simple Worker handler.

The database identifier in the configuration corresponds to the database involved in the original error.

## Investigation

The original project uses separate configuration files for two independent Workers and D1 databases.

Queries using one configuration succeed, while queries using the other configuration fail.

## Expected behavior

Wrangler should correctly resolve an existing D1 database when its name and identifier are supplied in an explicit configuration file.

## Safety

This repository contains no API credentials, access tokens, trading logic, or private application code.

Do not deploy the sample against production resources. The reported behavior has not yet been independently reproduced using this isolated example.

