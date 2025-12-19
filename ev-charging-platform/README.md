# EV Charging Station Management Platform

## Project Structure

- **admin-web**: PC Admin Dashboard (React + Ant Design)
- **mini-app**: User Mobile App (WeChat Mini Program via Taro/React)
- **backend-system**: Microservices Backend (Spring Cloud)

## Setup Instructions

### 1. Admin Web (PC Dashboard)
Navigate to `admin-web` folder:
```bash
cd admin-web
npm install
npm run dev
```
Features:
- Dark/Green Energy Theme
- Aurora Current Flow Effect
- Dashboard Statistics
- LBS Map Placeholder

### 2. Mini App (WeChat)
Navigate to `mini-app` folder:
```bash
cd mini-app
npm install
npm run dev:weapp
```
Import the `dist` folder into WeChat Developer Tools.
Features:
- Map for Finding Piles
- Charging Status with Aurora Animation

### 3. Backend System
Navigate to `backend-system` folder. This is a Maven project structure for Spring Cloud.
Modules:
- gateway-service
- auth-service
- pile-service
- order-service
