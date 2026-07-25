1. What is HTTPS?
HTTPS (HyperText Transfer Protocol Secure) is the secure version of HTTP.
It encrypts communication between the client and the server using TLS.
HTTP + TLS = HTTPS
Default Port: 443


2. Why HTTPS?
HTTP sends data as plain text.

Example:
Email: user@example.com
Password: 123456
Anyone intercepting the network can read it.

HTTPS encrypts the data:
Email: x8@#2k...
Password: a$7!9...

Only the intended server can decrypt it.


3. HTTP vs HTTPS
HTTP	                      HTTPS
Data is not encrypted	      Data is encrypted
Port 80	                    Port 443
Vulnerable to attacks	      Much more secure
No certificate	            Requires SSL/TLS certificate


4. SSL vs TLS
SSL (Secure Sockets Layer):
Older security protocol, Deprecated, Not used anymore

TLS (Transport Layer Security):
Modern replacement for SSL, More secure, Used by modern websites

People often say "SSL Certificate", but modern websites actually use TLS.


5. SSL/TLS Certificate
A certificate proves that the website belongs to the claimed owner.
Example: https://google.com
The browser verifies Google's certificate before establishing a secure connection.

Without a valid certificate: ⚠️ Your connection is not private


6. HTTPS Communication Flow
Browser
   │
HTTPS Request (Encrypted)
   │
Server
   │
HTTPS Response (Encrypted)
   │
Browser


7. TLS Handshake (Simplified)

Before sending data:
Browser
   │
"Can we communicate securely?"
   │
Server
   │
Sends Certificate
   │
Browser verifies Certificate
   │
Secure Key is established
   │
Encrypted communication starts

This process is called the TLS Handshake.


8. Encryption
Encryption converts readable data (plaintext) into unreadable data (ciphertext).

Example:
Plaintext: password123
↓
Ciphertext: kA9#Lm2!xP...

Only someone with the correct key can decrypt it.


9. Why HTTPS is Important for Authentication
During login:
POST /login
Email, Password

Without HTTPS:
Passwords can be intercepted.
JWTs or session cookies can be stolen.
Sensitive user data is exposed.

With HTTPS:
Credentials are encrypted during transmission.


10. Man-in-the-Middle (MITM) Attack
A MITM attack occurs when an attacker secretly intercepts communication between the client and the server.

Without HTTPS:
Client
   │
Attacker
   │
Server

The attacker can:
Read data, Modify requests, Modify responses

With HTTPS:
Client
   │
Encrypted Data
   │
Attacker ❌ Cannot read
   │
Server

The attacker may intercept the traffic but cannot understand or modify the encrypted contents without breaking the encryption.


11. Best Practices
- Always use HTTPS in production.
- Never send passwords over HTTP.
- Set cookies with the Secure flag so they are only sent over HTTPS.
- Enable HSTS (Strict Transport Security) to force HTTPS.
- Keep TLS versions up to date.