# Database Template

A Grimoire template demonstrating database integration with automatic ECS discovery. This template shows how to integrate SQLite databases with the Grimoire entity-component system, automatically exposing database structure as entities and components.

## Features

- **Automatic ECS Discovery**: Database tables, columns, and relationships become ECS entities and components
- **SQLite3 CLI Integration**: Uses reliable sqlite3 command-line interface
- **Nix-Centric Operations**: All database operations via `nix run` commands
- **Schema Management**: Version-controlled schema with migration support
- **Development Environment**: Complete SQLite development setup

## Quick Start

```bash
# Initialize database with schema
nix run .#migrate

# Start interactive SQLite session
nix run .#query

# View database schema
nix run .#schema

# Backup database
nix run .#backup
```

## ECS Integration Examples

### Automatic Entity Discovery

```prolog
% Database automatically becomes an entity
entity(example_db).

% Tables become sub-entities
entity(example_db(table(users))).
entity(example_db(table(posts))).

% Components expose structure
component(example_db, table, users).
component(example_db(table(users)), columns, [
    column(id, 'INTEGER', false, null, true),
    column(name, 'TEXT', true, null, false),
    column(email, 'TEXT', true, null, false)
]).
```

### Database Commands

```prolog
% Setup database with schema
cast(conjure(example_db(setup)), Result).

% Populate with sample data  
cast(conjure(example_db(populate)), Result).

% Inspect structure via ECS
cast(conjure(example_db(inspect)), Result).
```

### Query via ECS Components

```prolog
% Query database structure
component(example_db, data, data(file(DbPath))),
sqlite3_query(DbPath, 'SELECT * FROM users', Results).

% Discover structure changes
discover_database_artifacts(example_db).
```

## Development Workflow

1. **Design Schema**: Edit `schema.sql` with your database structure
2. **Initialize**: Run `nix run .#migrate` to create database
3. **Discover**: Use `discover_database_artifacts/1` to expose structure as ECS
4. **Query**: Access via ECS components or direct SQLite3 calls
5. **Test**: Run database tests with `./grimoire test` (if in Grimoire project)

## Integration Patterns

### In Your semantics.pl

```prolog
% Load database entity system
:- load_entity(semantic(folder("db"))).

% Declare your database entity
:- self_entity(my_database).

% Auto-discover structure
component(my_database, data, data(file('my_data.db'))) :-
    exists_file('my_data.db').

% Trigger discovery
initialize_my_database :-
    discover_database_artifacts(my_database).
```

### Command Integration

```prolog
% Database commands
component(command, ctor, my_database).
component(my_database, subcommand, migrate).
component(my_database, subcommand, backup).
component(my_database, subcommand, query).

% Command implementations
cast(conjure(my_database(migrate)), RetVal) :-
    sqlite3_init_db('my_data.db', 'schema.sql'),
    discover_database_artifacts(my_database),
    RetVal = ok(migration_complete).
```

## Files

- **flake.nix**: Nix flake with SQLite environment and apps
- **schema.sql**: Database schema with tables, indexes, and triggers
- **semantics.pl**: Example ECS integration with database discovery
- **semantics.plt**: Test suite for database operations
- **README.md**: This documentation

## Available Nix Apps

- `nix run .#migrate` - Initialize/update database with schema
- `nix run .#query` - Interactive SQLite session
- `nix run .#schema` - Display database schema
- `nix run .#backup` - Create timestamped backup

## Testing

Run tests to verify ECS integration:

```bash
# Run template tests (if in Grimoire project)
./grimoire test database_template

# Or manually test discovery
./grimoire exec "discover_database_artifacts(example_db)"
```

## Architecture Benefits

### ECS Integration
- **Automatic Structure Exposure**: Database schema becomes queryable ECS components
- **Type Safety**: Column types and constraints exposed as component data
- **Relationship Mapping**: Foreign keys become component relationships
- **Change Detection**: Schema changes automatically update ECS structure

### Development Experience
- **Version Control**: Schema files tracked in git
- **Reproducible**: Nix ensures consistent SQLite environment
- **Testable**: Full test coverage of database operations
- **Discoverable**: ECS components make database structure introspectable

This template demonstrates the power of combining SQLite's reliability with Grimoire's ECS architecture for database-driven applications.