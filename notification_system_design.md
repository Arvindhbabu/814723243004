# Notification System Design

## Components

1. Vehicle Maintenance Scheduler
   - Identifies vehicles needing service

2. Notification Service
   - Generates notification messages

3. Logging Middleware
   - Logs system activity to external API

## Flow

User hits API -> Controller -> Service -> Scheduler -> Response

## Logging

Logs are generated at:
- Controller entry
- Service processing
- Error handling