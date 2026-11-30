# Job

Represent persisted job records and their progress. The builder can parse a job
file or prepare a record for writing by clearing values derived from the file.

## Exports

| Export                           | Kind      | Description                                                |
| -------------------------------- | --------- | ---------------------------------------------------------- |
| [`IZJob`](./job.mts)             | Interface | A job record with its status, progress, and input context. |
| [`ZJobBuilder`](./job.mts)       | Class     | Builds, parses, and prepares job records for storage.      |
| [`ZJobStatus`](./job-status.mts) | Enum      | States in a job’s lifecycle.                               |
| [`ZJobType`](./job-type.mts)     | Enum      | Job categories recognized by the model.                    |
