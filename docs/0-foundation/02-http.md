1. What is HTTP?
HTTP (HyperText Transfer Protocol) is the protocol used for communication between a client and a server.
HTTP defines how requests and responses are exchanged over the web.
Default Port: 80


2. HTTP Communication Flow
Client
   │
HTTP Request
   │
Server
   │
HTTP Response
   │
Client


3. HTTP Request
A request is sent by the client to perform an action.

Structure: Request Line, Headers, Body (Optional)

Example:
POST /api/auth/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "123456"
}


4. HTTP Response
The server returns a response.

Structure: Status Line, Headers, Body

Example:
HTTP/1.1 200 OK
Content-Type: application/json
{
  "message": "Login Successful"
}


5. HTTP Methods
Method	  Purpose

GET	      Retrieve data
POST	    Create data
PUT	      Replace existing data
PATCH	    Update part of the data
DELETE	  Remove data

Example:
GET    /users
POST   /users
PUT    /users/1
PATCH  /users/1
DELETE /users/1


6. HTTP Status Codes
2xx – Success
Code	  Meaning
200	    OK
201	    Created
204	    No Content

4xx – Client Errors
Code	  Meaning
400	    Bad Request
401	    Unauthorized
403	    Forbidden
404	    Not Found
409	    Conflict
422	    Unprocessable Entity
429	    Too Many Requests

5xx – Server Errors
Code    Meaning
500	    Internal Server Error
502	    Bad Gateway
503	    Service Unavailable


7. HTTP Headers
Headers provide additional information about the request or response.

Common Request Headers:

Content-Type: application/json
Authorization: Bearer <token>
Cookie: refreshToken=...
Origin: http://localhost:5173
User-Agent: Chrome

Common Response Headers:

Content-Type: application/json
Set-Cookie: token=abc123
Cache-Control: no-store


8. Request Body
The body contains the data sent to the server.

Example:
{
  "name": "Swayam",
  "email": "user@example.com"
}
Usually used with: POST, PUT, PATCH


9. Stateless Nature of HTTP
HTTP is stateless.
Every request is independent. The server does not remember previous requests unless we use sessions, cookies, or tokens.

Example:
Request 1 → Login
Request 2 → Server forgets who you are

Solution: Cookies, Sessions, JWT


10. Why HTTP Matters for Security
Every security mechanism is built on top of HTTP.

Examples:
Authentication uses HTTP headers (Authorization)
Sessions use HTTP cookies (Cookie)
CORS uses HTTP headers (Origin)
CSRF protection checks HTTP requests
Rate limiting counts HTTP requests
Security headers are HTTP response headers