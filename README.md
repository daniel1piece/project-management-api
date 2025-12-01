# Mini API REST Docs

## 1. Introduction
This API is the project management exercise of the 01/12/2025 class.

## 2. Package Description and Command Table
### Package Description
|Command 				         | Description
|--------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|npm init -y					 |Inicia un proyecto de node al añadir el archivo packacage.json, el cual tiene la configuracion basica y registra cada nuevo paquete|
|npm cors						 |CORS library is used to control where the request to the backend come from (the same application).|
|npm install dotenv				 |Dotenv elps load the variables from the .env document to process.env. This library do so using a alogirthm more secure than the regular node default option.|
|npm install express             | Express simplifies the process of building server-side applications and APIs by providing a robust set of features for handling HTTP requests, routing, middleware, and more.|
|npm multer                      |Multer is an npm package commonly used in Node. js applications for handling multipart/form data, particularly for file uploads.|
|npm install mysql2              |The mysql2 ↗ package is a modern MySQL driver for Node. js with better performance and built-in Promise support. |
|npm install --save-dev nodemon  |Nodemon is a command-line tool that helps with the speedy development of Node. js applications. It monitors your project directory and automatically restarts your node application when it detects any changes.|
|npm install zod                         |Zod is a TypeScript-first schema declaration and validation library designed to provide a type-safe way to validate JavaScript| objects. It helps developers define the shape of expected data and autmatically generate TypeScript types from these schemas, ensuring both compile-time and runtime validation.|
|npm install prisma and npm install @prima/client| prisma ORM to handle the migration (creates the database) |

## 3. Endpoint Description and Examples

### User End Points
|Method| Endpoint | Body Example |
|--|------ | ------ |
|GET|http://localhost:3000/api/projects  | Retrieves all users   |
|GET|http://localhost:3000/api/projects/:id   | Retrieves a user by id   |
|POST|http://localhost:3000/api/projects| Creates a new project (you may enter the info in json format like this {"name":"test",     "description":"this is a test","start_date": "01/01/2026","end_date":"01/02/2026","status":0, "leader":"MPena","document":"none"})|
|PUT|http://localhost:3000/api/projects/:id| Update a given field on a project selected by id, you may update any piece of info like this ({    "field":"name","value":"test 2 update"})|
|DELETE|http://localhost:3000/api/projects/2|You can delete any resource selected by id|