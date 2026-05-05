# E-commerce Backend FSWD

A backend application for an e-commerce website built using Node.js, Express.js, and MongoDB. This project provides RESTful APIs for managing users, products, and orders. It follows a modular backend structure with separate files for routes, controllers, services, models, validators, and database configuration.

## Overview

The E-commerce Backend FSWD project is designed to manage the core backend operations of an online shopping platform. It includes user management, product management, order processing, request validation, and database connectivity.

The main goal of this project is to maintain a clean backend structure where each file has a specific responsibility. This makes the application easier to understand, debug, maintain, and extend in the future.

## Features

- User management functionality
- Product management functionality
- Order management functionality
- RESTful API structure
- MongoDB database connection
- Mongoose-based schema and model handling
- Request validation for users, products, and orders
- Controller-based request handling
- Service-based business logic
- Organized routing system
- Scalable backend folder structure

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment for running JavaScript on the server |
| Express.js | Backend framework for creating APIs |
| MongoDB | NoSQL database for storing application data |
| Mongoose | ODM library for MongoDB schema and model management |
| JavaScript | Main programming language |
| Nodemon | Development tool for automatically restarting the server |
| Postman | Tool for testing API endpoints |

## Project Structure

```bash
E-commerce-Backend-FSWD/
│
├── ProductModel.js
├── README.md
├── db.js
├── model.js
├── orderController.js
├── orderRoutes.js
├── orderService.js
├── orderValidator.js
├── oredermodel.js
├── productController.js
├── productRoutes.js
├── productService.js
├── productValidator.js
├── server.js
├── userControllers.js
├── userRoutes.js
├── userService.js
└── userValidator.js
