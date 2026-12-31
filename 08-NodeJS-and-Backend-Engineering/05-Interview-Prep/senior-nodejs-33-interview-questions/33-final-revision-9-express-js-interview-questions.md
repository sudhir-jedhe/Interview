# **Final revision – 9 Express.js interview questions**

| #   | Topic                            | Key concept                                |
| --- | -------------------------------- | ------------------------------------------ |
| 1   | Error handling                   | `(err, req, res, next)`                    |
| 2   | Routes and controllers           | Layered architecture                       |
| 3   | Modular routing                  | Feature-based organization                 |
| 4   | Authentication and authorization | JWT, roles and resource ownership          |
| 5   | Sync vs async errors             | Express 4 vs Express 5                     |
| 6   | Request validation               | Zod/Joi middleware and business validation |
| 7   | Rate limiting                    | Redis, token bucket, HTTP 429              |
| 8   | Trust proxy                      | Forwarded headers and client IP security   |
| 9   | Secure file uploads              | Multer, file signatures, malware scanning  |

## **Important senior-level follow-up questions**

These are worth preparing after the nine topics:

1. What happens if your Express error middleware itself throws an error?
2. How do you handle unhandled Promise rejections?
3. How do you prevent circular dependencies between modules?
4. How do you implement role-based and permission-based access control?
5. How do you prevent brute-force attacks on login APIs?
6. How do you prevent users from uploading malicious files disguised as PDFs?
7. How do you implement rate limiting across multiple Node.js instances?
8. How do you handle a client disconnecting during a file download?
9. How do you test middleware independently using Jest and Supertest?

**My recommendation for senior interviews:** Pay particular attention to error handling, authentication versus authorization, idempotency, distributed rate limiting and secure file uploads. Interviewers often use these topics to move from basic Express knowledge into real production architecture discussions.

