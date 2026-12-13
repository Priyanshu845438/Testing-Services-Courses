# Defensive security checks

**Goal** · Turn a privacy or access rule into a check you can discuss with a team.

**Authentication** identifies the person. **Authorization** decides what that person may access. Review those rules using an approved test environment and fictional accounts.

## Try it

Imagine Ticket Desk adds saved bookings. The product rule says customers can see their own bookings and staff can see all bookings. Build a table with one customer viewing their booking, a different customer's booking, and a staff member viewing a booking. Write the allowed outcome for each.

<details>
<summary>Check your table</summary>

Own booking · allow. Another customer's booking · deny without showing booking details. Staff member · allow. Add a signed-out visitor as a fourth case and ask what they should see before signing in.

</details>

[Defensive security testing reference](security-testing/README.md)

[Back to the course](README.md)
