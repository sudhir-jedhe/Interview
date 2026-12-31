# **17. Additional senior-level questions**

These are useful follow-up questions interviewers may ask after the 15 questions.

| Question                                                  | Important concept                                    |
| --------------------------------------------------------- | ---------------------------------------------------- |
| What happens if the network fails during chunk 20?        | Retry and resumability                               |
| How do you prevent two tabs from uploading the same file? | Coordination and server idempotency                  |
| How do you upload 100 files without freezing the UI?      | Worker pool and batching                             |
| How do you resume after browser refresh?                  | IndexedDB and upload sessions                        |
| How do you verify chunk integrity?                        | Checksums and hashing                                |
| How do you handle an expired upload session?              | Session renewal                                      |
| How do you handle partial server failures?                | Retry and recovery                                   |
| How do you cancel all uploads?                            | AbortController registry                             |
| How do you prevent memory leaks?                          | Object URL cleanup and bounded queues                |
| How do you handle a 10 GB video?                          | Multipart upload and streaming-oriented architecture |

