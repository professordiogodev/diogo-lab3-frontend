// The backend runs in its own container and is published on the host
// at this port. The browser (not the frontend container) makes this
// request, so it uses localhost + the published port, not a Docker
// service name.
const API_URL = "http://localhost:4000";
