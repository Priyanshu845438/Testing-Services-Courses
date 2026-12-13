# Cloud and recovery testing

**Goal** · Decide how to tell whether a service recovered after a problem.

A cloud environment runs software on remote infrastructure. A recovery check asks whether people can use the service again and whether the data they need survived.

## Try it

Imagine a fictional Ticket Desk staging environment restores a backup after a storage failure. The app loads again after 8 minutes. The newest recovered booking is 20 minutes old. The team agreed to restore service within 10 minutes and lose at most 5 minutes of data. Which targets did it meet?

<details>
<summary>Check your answer</summary>

It met the recovery time target and missed the data recovery target. After a restore, also complete a fresh booking and verify a known recovered booking. Loading the home page alone gives limited evidence.

</details>

[Cloud devices and environments](cloud-devices/README.md)

[Back to the course](README.md)
