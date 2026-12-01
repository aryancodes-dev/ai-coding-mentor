/* AI Coding Mentor — platform configuration (v2.0.0).
   The backend is the platform's own Render service, named exactly
   ai-coding-mentor-backend. All API calls go to BACKEND_URL + path.
   There is no backend-URL setting anywhere in the app: this constant
   is the only place the URL lives. If the backend is unreachable,
   the app keeps working on-device (guest mode) and says so honestly. */
var ACM_CONFIG = {
  BACKEND_URL: 'https://ai-coding-mentor-backend.onrender.com',
  VERSION: '2.0.0',
  APP_NAME: 'AI Coding Mentor'
};
