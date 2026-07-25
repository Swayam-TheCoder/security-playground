1. What is the Internet?
--> The Internet is a global network of interconnected computers that communicate using standard protocols (TCP/IP).
It allows devices to exchange data across the world.


2. Client
--> A client is a device or application that requests resources.
Client → Sends Request

Examples: Browser (Chrome), Mobile App, Postman


3. Server
A server is a computer or application that receives requests, processes them, and sends responses.
Server → Processes Request → Sends Response

Examples: Express.js Server, Nginx, Apache


4. Client-Server Architecture
Browser
   │
HTTP Request
   │
Express Server
   │
MongoDB
   │
HTTP Response
   │
Browser


5. Request
A request is sent by the client to ask the server for data or perform an action.

Example: GET /users


6. Response
A response is sent by the server back to the client.

Example:
{
  "message": "Success"
}


7. IP Address
An IP Address uniquely identifies a device on a network.

Example: 192.168.1.10
Think of it as the house address of a device.


8. Domain Name
A domain is a human-readable name that points to an IP address.

Example: google.com  --> Instead of remembering: 142.250.xxx.xxx


9. DNS (Domain Name System)
DNS translates a domain name into an IP address.
DNS is the Internet's phonebook.

google.com
      │
      ▼
DNS Server
      │
      ▼
142.xxx.xxx.xxx


10. Port
A port identifies a specific service running on a machine.

Examples:
Port	Service
80	  HTTP
443	  HTTPS
3000	Node.js (common)
5173	Vite (default)
27017	MongoDB


11. Communication Flow
User
  │
Browser
  │
DNS
  │
Server
  │
Database
  │
Server
  │
Browser