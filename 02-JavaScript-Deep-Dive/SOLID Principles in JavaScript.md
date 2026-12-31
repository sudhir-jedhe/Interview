# **SOLID Principles in JavaScript / TypeScript with Code Examples**

**SOLID** is a set of five object-oriented design principles that help developers build maintainable, reusable, testable, and scalable applications.

# **SOLID**

S

**Single Responsibility Principle**

One responsibility per class/module.

O

**Open/Closed Principle**

Open for extension, closed for modification.

L

**Liskov Substitution Principle**

Subtypes should be replaceable for base types.

I

**Interface Segregation Principle**

Prefer smaller, focused interfaces.

D

**Dependency Inversion Principle**

Depend on abstractions, not concrete implementations.

## **1. S — Single Responsibility Principle (SRP)**

**Definition:** A class or module should have only one reason to change.

### **Bad example**

One class handles user creation, database operations, and email notifications.

```typescript
class UserService {
  createUser(user: any) {
    // Validate user
    // Save user to database
    // Send welcome email
  }
}
```

Problem:

- Database logic is mixed with business logic.
- Email changes affect UserService.
- Difficult to test independently.

### **Good example**

Separate responsibilities into different services.

```typescript
class UserValidator {
  validate(user: any) {
    if (!user.email) {
      throw new Error("Email is required");
    }
  }
}

class UserRepository {
  async save(user: any) {
    // Save user to database
    return user;
  }
}

class EmailService {
  async sendWelcomeEmail(email: string) {
    console.log(`Email sent to ${email}`);
  }
}

class UserService {
  constructor(
    private validator: UserValidator,
    private repository: UserRepository,
    private emailService: EmailService,
  ) {}

  async createUser(user: any) {
    this.validator.validate(user);

    const savedUser = await this.repository.save(user);

    await this.emailService.sendWelcomeEmail(savedUser.email);

    return savedUser;
  }
}
```

**Real-world example:** In a banking application, separate transaction validation, transaction persistence, and notification delivery.

**Interview answer:** SRP improves maintainability because each module has one clearly defined responsibility.

## **2. O — Open/Closed Principle (OCP)**

**Definition:** Software entities should be open for extension but closed for modification.

When adding new functionality, avoid repeatedly modifying existing business logic.

### **Bad example**

```typescript
class PaymentService {
  pay(type: string, amount: number) {
    if (type === "UPI") {
      console.log("Pay using UPI");
    } else if (type === "CARD") {
      console.log("Pay using Card");
    } else if (type === "NETBANKING") {
      console.log("Pay using Net Banking");
    }
  }
}
```

Problem: Every new payment method requires modifying the existing class.

### **Good example**

Use a common interface and separate implementations.

```typescript
interface PaymentMethod {
  pay(amount: number): void;
}

class UpiPayment implements PaymentMethod {
  pay(amount: number) {
    console.log(`UPI payment: ${amount}`);
  }
}

class CardPayment implements PaymentMethod {
  pay(amount: number) {
    console.log(`Card payment: ${amount}`);
  }
}

class NetBankingPayment implements PaymentMethod {
  pay(amount: number) {
    console.log(`Net banking payment: ${amount}`);
  }
}

class PaymentService {
  constructor(private paymentMethod: PaymentMethod) {}

  processPayment(amount: number) {
    this.paymentMethod.pay(amount);
  }
}
```

Usage:

```typescript
const payment = new PaymentService(new UpiPayment());

payment.processPayment(1000);
```

To add a new payment method, implement `PaymentMethod` without changing `PaymentService`.

**Real-world example:** Adding new payment providers to an e-commerce application.

**Interview answer:** OCP reduces regression risk by allowing new behavior through extension rather than repeatedly modifying stable code.

## **3. L — Liskov Substitution Principle (LSP)**

**Definition:** A child class should be usable wherever its parent class is expected without breaking application behavior.

### **Bad example**

```typescript
class Bird {
  fly() {
    console.log("Bird is flying");
  }
}

class Sparrow extends Bird {}

class Penguin extends Bird {
  fly() {
    throw new Error("Penguins cannot fly");
  }
}
```

Problem:

```typescript
function makeBirdFly(bird: Bird) {
  bird.fly();
}

makeBirdFly(new Penguin()); // Error
```

Penguin violates the expected behavior of the Bird abstraction.

### **Good example**

Separate flying behavior from general bird behavior.

```typescript
interface Bird {
  eat(): void;
}

interface FlyingBird extends Bird {
  fly(): void;
}

class Sparrow implements FlyingBird {
  eat() {
    console.log("Sparrow eating");
  }

  fly() {
    console.log("Sparrow flying");
  }
}

class Penguin implements Bird {
  eat() {
    console.log("Penguin eating");
  }
}
```

Now both classes can be used as birds without promising unsupported behavior.

**Real-world example:** Different payment providers should follow the same contract and preserve the expected success/failure behavior.

**Interview answer:** LSP prevents inheritance hierarchies from introducing unexpected behavior or breaking existing code.

## **4. I — Interface Segregation Principle (ISP)**

**Definition:** A class should not be forced to implement methods it does not need.

### **Bad example**

```typescript
interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
}

class Robot implements Worker {
  work() {
    console.log("Robot working");
  }

  eat() {
    // Not applicable
  }

  sleep() {
    // Not applicable
  }
}
```

Problem: Robot has to implement irrelevant methods.

### **Good example**

Split the large interface into smaller interfaces.

```typescript
interface Workable {
  work(): void;
}

interface Eatable {
  eat(): void;
}

interface Sleepable {
  sleep(): void;
}

class Human implements Workable, Eatable, Sleepable {
  work() {
    console.log("Human working");
  }

  eat() {
    console.log("Human eating");
  }

  sleep() {
    console.log("Human sleeping");
  }
}

class Robot implements Workable {
  work() {
    console.log("Robot working");
  }
}
```

**Real-world example:** An application might have read-only users, administrators, and editors. Don't force every role to implement every operation.

**Interview answer:** ISP creates smaller contracts, reduces unnecessary dependencies, and makes implementations easier to maintain.

## **5. D — Dependency Inversion Principle (DIP)**

**Definition:** High-level modules should not depend directly on low-level modules. Both should depend on abstractions.

### **Bad example**

```typescript
class MySQLDatabase {
  save(data: string) {
    console.log("Saving to MySQL");
  }
}

class UserService {
  private database = new MySQLDatabase();

  saveUser(user: string) {
    this.database.save(user);
  }
}
```

Problem:

- UserService is tightly coupled to MySQL.
- Switching to MongoDB requires changing UserService.
- Unit testing becomes harder.

### **Good example**

Introduce an abstraction.

```typescript
interface Database {
  save(data: string): void;
}

class MySQLDatabase implements Database {
  save(data: string) {
    console.log("Saving to MySQL");
  }
}

class MongoDatabase implements Database {
  save(data: string) {
    console.log("Saving to MongoDB");
  }
}

class UserService {
  constructor(private database: Database) {}

  saveUser(user: string) {
    this.database.save(user);
  }
}
```

Usage:

```typescript
const mysql = new MySQLDatabase();

const userService = new UserService(mysql);

userService.saveUser("John");
```

Switch implementation without changing UserService:

```typescript
const mongo = new MongoDatabase();

const userService = new UserService(mongo);

userService.saveUser("John");
```

**Real-world example:** A Node.js application should depend on a repository interface rather than directly depending on PostgreSQL, MongoDB, or an external API client.

**Interview answer:** DIP reduces tight coupling and makes it easier to replace dependencies, mock services, and write unit tests.

## **SOLID comparison for interviews**

| Principle | Main purpose             | Common problem solved        |
| --------- | ------------------------ | ---------------------------- |
| SRP       | One responsibility       | God classes                  |
| OCP       | Extend without modifying | Repeated conditional changes |
| LSP       | Safe substitution        | Broken inheritance           |
| ISP       | Small interfaces         | Unnecessary methods          |
| DIP       | Depend on abstractions   | Tight coupling               |

## **Senior-level interview scenarios**

Try answering these without looking at the solutions.

**SOLID knowledge check**

0/5 answered

**1. A UserService handles validation, database writes, and email notifications. Which principle is violated?**

SRP

OCP

LSP

ISP

**2. You add a new payment provider and must edit five existing classes. Which principle could improve the design?**

LSP

OCP

ISP

SRP

**3. A subclass throws an error for a method promised by its parent. Which principle is violated?**

DIP

LSP

SRP

OCP

**4. A Robot class must implement eat() and sleep() even though they are irrelevant. Which principle is violated?**

ISP

OCP

DIP

LSP

**5. A service directly creates a PostgreSQL client internally, making tests difficult. Which principle helps?**

DIP

SRP

LSP

ISP

Submit answers

**Important senior-level point:** SOLID principles are design guidelines, not rigid rules. Don't introduce unnecessary interfaces, classes, or abstractions into simple code. Apply them when they reduce coupling and make future changes easier.
