# Architecture & In-Memory Pipeline

Drizzle Query Builder Implement a simplified in-memory query builder inspired by Drizzle ORM, with table helpers, filters, sorting, and pagination

### Architecture & In-Memory Pipeline

Drizzle ORM separates schema declarations (column builders), condition operators (`eq`, `gt`, `like`, `and`, `or`), and a fluent query builder chain (`select`, `from`, `where`, `orderBy`, `limit`, `offset`).

```text
Schema Declaration:
  pgTable('users', { id: integer('id'), name: text('name') })
      │
      ▼
Fluent Pipeline:
  db.select({ id: users.id })
    .from(users)
    .where(and(eq(users.role, 'admin'), gte(users.age, 21)))
    .orderBy(desc(users.age))
    .limit(10)
    .offset(0)
      │
      ▼
Execution Engine:
  Row Filter (Predicate Tree) ──▶ Column Projection ──▶ Comparator Sort ──▶ Slice Pagination

```

---

### Implementation

```typescript
// ============================================================================
// 1. Column & Table Schema Primitives
// ============================================================================

export interface Column<T = any> {
  name: string;
  dataType: 'number' | 'string' | 'boolean' | 'date';
  _type: T;
}

export function column<T>(name: string, dataType: Column<T>['dataType']): Column<T> {
  return { name, dataType, _type: null as unknown as T };
}

export const integer = (name: string) => column<number>(name, 'number');
export const text = (name: string) => column<string>(name, 'string');
export const boolean = (name: string) => column<boolean>(name, 'boolean');

export interface TableConfig {
  [columnKey: string]: Column<any>;
}

export interface Table<TConfig extends TableConfig = TableConfig> {
  _tableName: string;
  _columns: TConfig;
}

export function pgTable<TConfig extends TableConfig>(
  tableName: string,
  columns: TConfig
): Table<TConfig> & TConfig {
  const tableObj = {
    _tableName: tableName,
    _columns: columns,
    ...columns,
  };
  return tableObj;
}

// Extract the inferred record type from a table schema
export type InferSelectModel<T extends Table> = {
  [K in keyof T['_columns']]: T['_columns'][K]['_type'];
};

// ============================================================================
// 2. SQL Operators & Condition Trees
// ============================================================================

export type SQLCondition = (row: Record<string, any>) => boolean;

export function eq<T>(col: Column<T>, value: T): SQLCondition {
  return (row) => row[col.name] === value;
}

export function ne<T>(col: Column<T>, value: T): SQLCondition {
  return (row) => row[col.name] !== value;
}

export function gt<T extends number | Date>(col: Column<T>, value: T): SQLCondition {
  return (row) => row[col.name] > value;
}

export function gte<T extends number | Date>(col: Column<T>, value: T): SQLCondition {
  return (row) => row[col.name] >= value;
}

export function lt<T extends number | Date>(col: Column<T>, value: T): SQLCondition {
  return (row) => row[col.name] < value;
}

export function lte<T extends number | Date>(col: Column<T>, value: T): SQLCondition {
  return (row) => row[col.name] <= value;
}

export function inArray<T>(col: Column<T>, values: T[]): SQLCondition {
  const set = new Set(values);
  return (row) => set.has(row[col.name]);
}

export function like(col: Column<string>, pattern: string): SQLCondition {
  // Translate SQL '%' wildcards into regex
  const regexStr = '^' + pattern.replace(/%/g, '.*').replace(/_/g, '.') + '$';
  const regex = new RegExp(regexStr, 'i');
  return (row) => typeof row[col.name] === 'string' && regex.test(row[col.name]);
}

export function isNull<T>(col: Column<T>): SQLCondition {
  return (row) => row[col.name] === null || row[col.name] === undefined;
}

export function isNotNull<T>(col: Column<T>): SQLCondition {
  return (row) => row[col.name] !== null && row[col.name] !== undefined;
}

export function and(...conditions: (SQLCondition | undefined)[]): SQLCondition {
  const valid = conditions.filter(Boolean) as SQLCondition[];
  return (row) => valid.every((fn) => fn(row));
}

export function or(...conditions: (SQLCondition | undefined)[]): SQLCondition {
  const valid = conditions.filter(Boolean) as SQLCondition[];
  return (row) => valid.some((fn) => fn(row));
}

export function not(condition: SQLCondition): SQLCondition {
  return (row) => !condition(row);
}

// ============================================================================
// 3. Sorting & Order Primitives
// ============================================================================

export interface OrderExpression {
  columnName: string;
  direction: 'asc' | 'desc';
}

export function asc<T>(col: Column<T>): OrderExpression {
  return { columnName: col.name, direction: 'asc' };
}

export function desc<T>(col: Column<T>): OrderExpression {
  return { columnName: col.name, direction: 'desc' };
}

// ============================================================================
// 4. In-Memory Fluent Query Builder
// ============================================================================

export class InMemoryQueryBuilder<
  TTable extends Table,
  TSelection extends Record<string, Column<any>> | undefined = undefined
> {
  private targetTable?: TTable;
  private whereCondition?: SQLCondition;
  private orderExpressions: OrderExpression[] = [];
  private limitCount?: number;
  private offsetCount: number = 0;

  constructor(
    private readonly storage: Map<string, Record<string, any>[]>,
    private readonly fields?: TSelection
  ) {}

  from(table: TTable): this {
    this.targetTable = table;
    return this;
  }

  where(condition: SQLCondition): this {
    this.whereCondition = condition;
    return this;
  }

  orderBy(...expressions: OrderExpression[]): this {
    this.orderExpressions.push(...expressions);
    return this;
  }

  limit(count: number): this {
    this.limitCount = Math.max(0, count);
    return this;
  }

  offset(count: number): this {
    this.offsetCount = Math.max(0, count);
    return this;
  }

  // Executes query pipeline
  all(): Array<
    TSelection extends Record<string, Column<any>>
      ? { [K in keyof TSelection]: TSelection[K]['_type'] }
      : InferSelectModel<TTable>
  > {
    if (!this.targetTable) {
      throw new Error('Target table is required. Call .from(table) before executing.');
    }

    const rawRows = this.storage.get(this.targetTable._tableName) ?? [];

    // Step 1: Filter
    let filtered = this.whereCondition ? rawRows.filter(this.whereCondition) : [...rawRows];

    // Step 2: Sort
    if (this.orderExpressions.length > 0) {
      filtered.sort((a, b) => {
        for (const order of this.orderExpressions) {
          const valA = a[order.columnName];
          const valB = b[order.columnName];

          if (valA === valB) continue;
          if (valA === undefined || valA === null) return 1;
          if (valB === undefined || valB === null) return -1;

          if (valA < valB) return order.direction === 'asc' ? -1 : 1;
          if (valA > valB) return order.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    // Step 3: Paginate
    const start = this.offsetCount;
    const end = this.limitCount !== undefined ? start + this.limitCount : undefined;
    const paginated = filtered.slice(start, end);

    // Step 4: Projection
    if (!this.fields) {
      return paginated as any;
    }

    const fieldKeys = Object.keys(this.fields);
    return paginated.map((row) => {
      const projected: Record<string, any> = {};
      for (const key of fieldKeys) {
        const colName = this.fields![key].name;
        projected[key] = row[colName];
      }
      return projected;
    }) as any;
  }

  get(): (
    TSelection extends Record<string, Column<any>>
      ? { [K in keyof TSelection]: TSelection[K]['_type'] }
      : InferSelectModel<TTable>
  ) | undefined {
    this.limit(1);
    const results = this.all();
    return results[0];
  }
}

// ============================================================================
// 5. Database Client Gateway
// ============================================================================

export class InMemoryDatabase {
  private tables = new Map<string, Record<string, any>[]>();

  insert<T extends Table>(table: T, rows: InferSelectModel<T>[]): void {
    const existing = this.tables.get(table._tableName) ?? [];
    this.tables.set(table._tableName, [...existing, ...rows]);
  }

  select(): InMemoryQueryBuilder<any, undefined>;
  select<TSelection extends Record<string, Column<any>>>(
    fields: TSelection
  ): InMemoryQueryBuilder<any, TSelection>;
  select(fields?: Record<string, Column<any>>): InMemoryQueryBuilder<any, any> {
    return new InMemoryQueryBuilder(this.tables, fields);
  }
}

```

---

### End-to-End Usage Example

```typescript
// 1. Declare Tables
const users = pgTable('users', {
  id: integer('id'),
  name: text('name'),
  role: text('role'),
  age: integer('age'),
});

// 2. Initialize In-Memory Storage & Seed Data
const db = new InMemoryDatabase();

db.insert(users, [
  { id: 1, name: 'Alice', role: 'admin', age: 30 },
  { id: 2, name: 'Bob', role: 'engineer', age: 24 },
  { id: 3, name: 'Charlie', role: 'admin', age: 38 },
  { id: 4, name: 'David', role: 'engineer', age: 38 },
  { id: 5, name: 'Eve', role: 'admin', age: 45 },
  { id: 6, name: 'Frank', role: 'admin', age: 28 },
]);

// 3. Query with Filtering, Compound Conditions, Sorting, and Pagination
const adminsOver25 = db
  .select({
    userId: users.id,
    userName: users.name,
    userAge: users.age,
  })
  .from(users)
  .where(
    and(
      eq(users.role, 'admin'),
      gte(users.age, 28)
    )
  )
  .orderBy(desc(users.age), asc(users.name))
  .limit(2)
  .offset(1)
  .all();

console.log('Result:', adminsOver25);
// Output:
// [
//   { userId: 3, userName: 'Charlie', userAge: 38 },
//   { userId: 1, userName: 'Alice', userAge: 30 }
// ]

```
