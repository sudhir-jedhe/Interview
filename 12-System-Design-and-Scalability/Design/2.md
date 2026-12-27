Design round
Design snake and ladder
Design chess
Design parking lot
Design lift system

# **Senior React Design Round: 4 Real-World System Design Problems**

These are common machine-coding and object-oriented design interview exercises. For each one, focus on **requirements, entities, relationships, business logic, design patterns, edge cases and extensibility**.

# **1. Design Snake and Ladder**

[Solved In C++ Please, Using a Data Structure Snakes and | Chegg.com](https://images.openai.com/static-rsc-4/6tm2_TiHDELWJZRvE6llVrby3QriFLM65u5gA5_iVJa0ILJRECF5GkimYFO1NAifCeu8RqkThMj5GjcqZ1iLxr_xZDVJMlCijAb_Sh5Zi4wKCDeD69IyjzvvoNq5wH52LOS4TUKu9JGvpXNEsl6b5GXB8iO6ZHD8RukAuLtwKEQ?purpose=inline)

[chegg.com](https://www.chegg.com/homework-help/questions-and-answers/c-please-using-data-structure-snakes-ladders-snakes-ladders-game-played-10x10-board-goal-g-q97868289?utm_source=chatgpt.com)

### **Requirements**

1. Support 2 or more players.
2. Board contains 100 cells.
3. Players roll a dice.
4. Ladders move players upward.
5. Snakes move players downward.
6. First player to reach cell 100 wins.
7. Support multiple dice rolls and turns.

### **Class design**

```plaintext
Game
 ├── Board
 │    ├── Cell
 │    ├── Snake
 │    └── Ladder
 │
 ├── Player
 ├── Dice
 └── GameController
```

### **TypeScript implementation**

```typescript
class Player {
  constructor(
    public id: number,
    public name: string,
    public position: number = 0
  ) {}
}

class Dice {
  roll(): number {
    return Math.floor(Math.random() * 6) + 1;
  }
}

class Board {
  snakes = new Map<number, number>();
  ladders = new Map<number, number>();

  constructor() {
    this.snakes.set(99, 10);
    this.snakes.set(70, 30);

    this.ladders.set(5, 25);
    this.ladders.set(20, 50);
  }

  getNewPosition(position: number): number {
    if (this.snakes.has(position)) {
      return this.snakes.get(position)!;
    }

    if (this.ladders.has(position)) {
      return this.ladders.get(position)!;
    }

    return position;
  }
}

class Game {
  private currentPlayerIndex = 0;
  private dice = new Dice();
  private board = new Board();

  constructor(private players: Player[]) {}

  playTurn(): string {
    const player = this.players[this.currentPlayerIndex];

    const diceValue = this.dice.roll();
    let nextPosition = player.position + diceValue;

    if (nextPosition > 100) {
      this.nextTurn();
      return `${player.name} needs an exact roll to win`;
    }

    nextPosition = this.board.getNewPosition(nextPosition);
    player.position = nextPosition;

    if (nextPosition === 100) {
      return `${player.name} wins!`;
    }

    this.nextTurn();

    return `${player.name} moved to ${nextPosition}`;
  }

  private nextTurn() {
    this.currentPlayerIndex =
      (this.currentPlayerIndex + 1) % this.players.length;
  }
}
```

### **Important interview follow-ups**

| Question                                    | Expected approach                  |
| ------------------------------------------- | ---------------------------------- |
| How do you support multiple dice?           | Dice class with configurable count |
| How do you support 2–6 players?             | Player collection                  |
| How do you prevent invalid snake positions? | Validate board configuration       |
| How do you support different winning rules? | Strategy pattern                   |
| How do you replay a game?                   | Store game events                  |

**Design pattern:** Strategy pattern for different dice and winning rules.

# **2. Design Chess**

[Skak regler – Lær at spille Skak med denne guide](https://images.openai.com/static-rsc-4/XsQ-ZakwpUjRanevB73NsJ7ftV-xmAooHbdWM00WqHJDOkE_5r_VvVz98dHZFQzIhmH7yxFvE7oXMUXm5eqEWbtsvaii5-lkD4krin9RpSQgEU1oRNJ5eaczSgRYR02N-ZlxRmAsuZzr4MCZLgOoNffT3iKLUeeIYrusfnecnm8?purpose=inline)

[playiro.com](https://www.playiro.com/da/braetspil/skak-regler?utm_source=chatgpt.com)

### **Requirements**

1. Two players: White and Black.
2. 8 × 8 chessboard.
3. Six types of chess pieces.
4. Each piece has different movement rules.
5. Validate legal moves.
6. Detect check, checkmate and stalemate.
7. Handle castling, en passant and pawn promotion.
8. Maintain move history.

### **Class design**

```plaintext
ChessGame
 ├── Board
 │    └── Square
 │
 ├── Player
 │
 ├── Pieces
 │    ├── King
 │    ├── Queen
 │    ├── Rook
 │    ├── Bishop
 │    ├── Knight
 │    └── Pawn
 │
 ├── MoveValidator
 ├── GameStatus
 └── MoveHistory
```

### **Object-oriented design**

Create an abstract base class:

```typescript
abstract class ChessPiece {
  constructor(
    public color: "white" | "black",
    public position: string
  ) {}

  abstract getValidMoves(board: Board): string[];
}
```

Implement individual pieces:

```typescript
class Rook extends ChessPiece {
  getValidMoves(board: Board): string[] {
    // Implement horizontal and vertical movement
    return [];
  }
}

class Bishop extends ChessPiece {
  getValidMoves(board: Board): string[] {
    // Implement diagonal movement
    return [];
  }
}

class Knight extends ChessPiece {
  getValidMoves(board: Board): string[] {
    // Implement L-shaped movement
    return [];
  }
}
```

### **Why use inheritance and polymorphism?**

Each piece has different movement behavior.

Instead of writing one giant function with multiple conditions:

```typescript
if (piece.type === "rook") {}
else if (piece.type === "bishop") {}
else if (piece.type === "knight") {}
```

We can call:

```typescript
piece.getValidMoves(board);
```

The correct implementation executes based on the actual piece type.

### **Important chess rules**

- King cannot move into check.
- Pieces cannot jump over other pieces, except knights.
- Castling has special conditions.
- Pawn promotion happens at the opposite end.
- A game ends with checkmate, stalemate or other draw conditions.

**Design pattern:** Strategy/polymorphism for movement behavior; State pattern for game states.

**Senior-level discussion:** Separate pseudo-legal movement generation from full legal move validation. This avoids treating simple movement rules as sufficient for a legal chess move.

# **3. Design Parking Lot**

[OR Tambo Airport Parking](https://images.openai.com/static-rsc-4/gG3mf3eK1XaABlqhBp_IwQ-sNjepQdmPU5UaJ51f_SVs05EJ9oEk4fpu1ZeXPDGSN44uub9QnZsQkUWRWdtTQmyBZj2eQ8YEDGbVz5ovQFiupUxnuvSX4AH4aTW4uUx0fjnYqwXnMZzZOB6ohnfGGPCiOD8oeZNVwk3lxxHVHIU?purpose=inline)

[ortamboairportparking.com](https://ortamboairportparking.com/?utm_source=chatgpt.com)

### **Requirements**

1. Multiple floors.
2. Different parking spot types.
3. Support bikes, cars and trucks.
4. Assign an available spot.
5. Generate a parking ticket.
6. Calculate parking fees.
7. Release the spot when a vehicle exits.
8. Display available parking spaces.

### **Class design**

```plaintext
ParkingLot
 ├── Floor
 │    └── ParkingSpot
 │
 ├── Vehicle
 │    ├── Bike
 │    ├── Car
 │    └── Truck
 │
 ├── ParkingTicket
 ├── EntryGate
 ├── ExitGate
 ├── Payment
 └── ParkingManager
```

### **TypeScript implementation**

```typescript
type VehicleType = "bike" | "car" | "truck";

class Vehicle {
  constructor(
    public number: string,
    public type: VehicleType
  ) {}
}

class ParkingSpot {
  vehicle: Vehicle | null = null;

  constructor(
    public id: number,
    public floor: number,
    public type: VehicleType
  ) {}

  isAvailable(): boolean {
    return this.vehicle === null;
  }

  park(vehicle: Vehicle): boolean {
    if (!this.isAvailable() || this.type !== vehicle.type) {
      return false;
    }

    this.vehicle = vehicle;
    return true;
  }

  release(): void {
    this.vehicle = null;
  }
}

class ParkingLot {
  constructor(private spots: ParkingSpot[]) {}

  parkVehicle(vehicle: Vehicle): ParkingSpot | null {
    const spot = this.spots.find(
      s => s.type === vehicle.type && s.isAvailable()
    );

    if (!spot) return null;

    spot.park(vehicle);
    return spot;
  }

  removeVehicle(spotId: number): void {
    const spot = this.spots.find(s => s.id === spotId);
    spot?.release();
  }
}
```

### **Parking fee calculation**

Use a separate pricing strategy:

```typescript
interface PricingStrategy {
  calculateFee(hours: number): number;
}

class CarPricing implements PricingStrategy {
  calculateFee(hours: number): number {
    return hours * 50;
  }
}

class BikePricing implements PricingStrategy {
  calculateFee(hours: number): number {
    return hours * 20;
  }
}
```

### **Important interview follow-ups**

| Question                                           | Expected approach                     |
| -------------------------------------------------- | ------------------------------------- |
| What if all spots are occupied?                    | Return no availability                |
| How do you support multiple floors?                | Floor-level spot collections          |
| How do you calculate different fees?               | Strategy pattern                      |
| How do you prevent two cars getting the same spot? | Atomic database assignment or locking |
| How do you support online payments?                | Payment abstraction                   |
| How do you find the nearest spot?                  | Spot allocation strategy              |

**Design pattern:** Strategy pattern for pricing and spot allocation; Factory pattern for vehicle creation.

# **4. Design Lift / Elevator System**

[Hollywood Elevators](https://images.openai.com/static-rsc-4/EnLhW3bGG4CYWOrVODHTmOLlATeAQDz6XKx8_xYWvvKC3ifOaLtP4lTkbAVOc-hT8sgw1o_aFatIVZQKQIcJXqiCFEFy_BfmXUk3UYvlbe3tXoMloSoc0VwM6bplyUwXq_0ubpRmqXrRM0iKQUG_z5xjYQJ2fvDtVG4-D7fTIjM?purpose=inline)

[hollywoodelevators.com](https://www.hollywoodelevators.com/?utm_source=chatgpt.com)

### **Requirements**

1. Multiple elevators.
2. Multiple floors.
3. User can request an elevator from a floor.
4. User can select a destination floor.
5. Elevator moves up and down.
6. Elevator stops at requested floors.
7. Handle emergency stop.
8. Assign requests efficiently.

### **Class design**

```plaintext
ElevatorSystem
 ├── ElevatorController
 ├── Elevator
 │    ├── Door
 │    ├── Motor
 │    └── Floor
 │
 ├── Request
 ├── Scheduler
 └── Display
```

### **Elevator states**

```typescript
type ElevatorDirection = "UP" | "DOWN" | "IDLE";

type ElevatorStatus =
  | "MOVING"
  | "STOPPED"
  | "DOOR_OPEN"
  | "EMERGENCY";
```

### **Elevator class**

```typescript
class Elevator {
  direction: ElevatorDirection = "IDLE";
  status: ElevatorStatus = "STOPPED";

  private requests = new Set<number>();

  constructor(
    public id: number,
    public currentFloor: number
  ) {}

  addRequest(floor: number): void {
    this.requests.add(floor);
  }

  move(): void {
    if (this.requests.size === 0) {
      this.direction = "IDLE";
      this.status = "STOPPED";
      return;
    }

    const nextFloor = [...this.requests].sort(
      (a, b) =>
        Math.abs(a - this.currentFloor) -
        Math.abs(b - this.currentFloor)
    )[0];

    this.direction =
      nextFloor > this.currentFloor
        ? "UP"
        : nextFloor < this.currentFloor
        ? "DOWN"
        : "IDLE";

    this.status = "MOVING";

    if (this.currentFloor !== nextFloor) {
      this.currentFloor += this.direction === "UP" ? 1 : -1;
    }

    if (this.currentFloor === nextFloor) {
      this.requests.delete(nextFloor);
      this.status = "DOOR_OPEN";
      this.direction = "IDLE";
    }
  }
}
```

### **Elevator scheduling**

Suppose a building has three elevators.

| Elevator | Current floor | Direction |
| -------- | ------------- | --------- |
| E1       | 2             | Up        |
| E2       | 8             | Down      |
| E3       | 5             | Idle      |

A user requests an elevator from floor 6.

A scheduler can consider:

- Distance from requested floor.
- Current direction.
- Existing pending requests.
- Elevator availability.
- Passenger load.

Example:

```typescript
class ElevatorScheduler {
  constructor(private elevators: Elevator[]) {}

  findBestElevator(requestedFloor: number): Elevator {
    return [...this.elevators].sort(
      (a, b) =>
        Math.abs(a.currentFloor - requestedFloor) -
        Math.abs(b.currentFloor - requestedFloor)
    )[0];
  }
}
```

This is a basic nearest-elevator approach, not a complete production scheduling algorithm. A production scheduler must also account for direction, stops and passenger capacity.

**Design pattern:** Strategy pattern for elevator scheduling.

# **5. Compare all four designs**

| Design           | Main OOP concept             | Important design pattern |
| ---------------- | ---------------------------- | ------------------------ |
| Snake and Ladder | Encapsulation                | Strategy                 |
| Chess            | Inheritance and polymorphism | Strategy / State         |
| Parking Lot      | Composition and abstraction  | Factory / Strategy       |
| Lift System      | State and coordination       | Strategy / Observer      |

## **What the interviewer expects from a senior developer**

For each design, explain these six things:

1. **Requirements:** What should the system do?
2. **Entities:** What are the main classes and objects?
3. **Relationships:** How do those objects communicate?
4. **Business logic:** What rules must be enforced?
5. **Extensibility:** How can we add new features without rewriting existing code?
6. **Edge cases:** What happens when something goes wrong?

## **Recommended practice order**

1

**Parking Lot** — best for OOP, SOLID and design patterns.

2

**Lift System** — best for state management and scheduling algorithms.

3

**Snake and Ladder** — best for game logic and object relationships.

4

**Chess** — best for complex rules, polymorphism and algorithms.

**For a Senior React Developer machine-coding round:** Be ready to implement the UI in React, but keep business rules in separate TypeScript classes or modules. This demonstrates that you understand both frontend architecture and object-oriented design.
