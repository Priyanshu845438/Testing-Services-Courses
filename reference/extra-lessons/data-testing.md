# Test data and databases

**Goal** · Find missing, duplicate, or invalid records.

A **database** stores records an app uses later. When records move between systems, compare both counts and values.

## Try it

Imagine a migration copies these booking IDs and ticket counts.

| Source | Copy |
| --- | --- |
| A, 2 | A, 2 |
| B, 5 | A, 2 |
| C, 1 | C, 0 |

The rules say booking IDs are unique and counts must be 1 to 5. The copy has the same number of rows as the source. Is it ready?

<details>
<summary>Check your answer</summary>

No. A is duplicated, B is missing, and C's count changed from 1 to 0. Compare IDs and their values as well as the total row count. Use made-up records for practice.

</details>

[Back to the course](../../README.md)
