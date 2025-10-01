The challenge is to build a basic digital keycard system for an app and have it running on a live server. 🔑


Part 1: The Login Endpoint
First, create a live login endpoint (a URL). When a user sends the correct username and password to this URL, it should send back a digital keycard (a JWT).

Part 2: The Protected Endpoint
Next, create a second protected endpoint. This URL should require the user to present their keycard to get access. Your code needs to check if the keycard is valid.

The final goal is a running server that can handle these two web requests.
