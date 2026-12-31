# Frequently Asked Interview Regex Patterns

## Email

/^[^\s@]+@[^\s@]+.[^\s@]+$/

## Password

At least:

- 1 uppercase
- 1 lowercase
- 1 number
- 1 special character
- Minimum 8 chars

/^(?=._[a-z])(?=._[A-Z])(?=._\d)(?=._[@$!%*?&]).{8,}$/

``

## URL

/^https?://.+/

## PAN Card

/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/

## Aadhaar

/^\d{12}$/

---

