Storage Architecture – Smart Team Task Manager

1. Overview

The Smart Team Task Manager requires a reliable storage architecture to manage users, tasks, and frequently accessed information.

The proposed architecture uses SQL as the primary database and Redis as a caching layer.

2. Recommended Storage Technologies

SQL Database

SQL is selected as the primary database because:

- Tasks and users have structured data.
- Relationships between users and tasks can be managed efficiently.
- Transactions help maintain data consistency.
- SQL supports reliable data storage and querying.

Redis Cache

Redis is recommended for temporary and frequently accessed data.

Its responsibilities include:

- Caching frequently requested task information.
- Reducing repeated database queries.
- Improving API response times.
- Storing temporary data with expiration times.

MongoDB

MongoDB is not required for the current version because the application's main data is structured and can be managed effectively using a relational database.

3. Data Classification

The application data is divided into three categories:

Primary Data:

- User information
- Task records
- Task assignments

This information is stored permanently in SQL.

Cache Data:

- Frequently requested task lists
- Frequently accessed user information

This information can be temporarily stored in Redis.

Dynamic Data:

- Task status
- Task priority
- Task assignment changes

These values are stored in SQL as the source of truth. Redis cache should be updated or invalidated when related data changes.

4. Storage Architecture

The proposed data flow is:

1. The client sends an API request.
2. The application checks Redis for cached information.
3. If the information exists in Redis, it is returned.
4. If the cache misses, the application retrieves the data from SQL.
5. The retrieved data can be stored in Redis for future requests.

5. Backup and Persistence

- SQL database backups should be created regularly.
- Important task and user records must remain persistent.
- Redis should be treated as a temporary cache, not the primary database.
- Cache data can be rebuilt from SQL when necessary.

6. Final Decision

SQL is selected as the primary storage solution because it provides structured data management and consistency.

Redis is selected to improve performance through caching.

MongoDB is not necessary for the current project requirements.

This architecture provides a practical foundation for future improvements to the Smart Team Task Manager.
