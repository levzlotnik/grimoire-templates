% Database Template - Example ECS integration with database discovery
:- load_entity(semantic(folder("db"))).

% === ENTITY DECLARATIONS ===

:- self_entity(example_db).

% === DATABASE ECS INTEGRATION EXAMPLE ===

% Automatically declare database file component
component(example_db, data, data(file('example.db'))) :-
    exists_file('example.db').

% Automatically declare schema file component  
component(example_db, schema, source(file('schema.sql'))) :-
    exists_file('schema.sql').

% === EXAMPLE COMMANDS ===

component(conjure, ctor, example_db).
component(example_db, subcommand, setup).
component(example_db, subcommand, populate).
component(example_db, subcommand, inspect).

% Setup database with schema
cast(conjure(example_db(setup)), RetVal) :-
    catch(
        (sqlite3_init_db('example.db', 'schema.sql'),
         discover_database_artifacts(example_db),
         RetVal = ok(database_setup_complete)),
        Error,
        RetVal = error(setup_failed(Error))
    ).

% Populate with sample data
cast(conjure(example_db(populate)), RetVal) :-
    catch(
        (sqlite3_exec('example.db', "INSERT INTO users (name, email) VALUES ('Alice', 'alice@example.com')"),
         sqlite3_exec('example.db', "INSERT INTO users (name, email) VALUES ('Bob', 'bob@example.com')"),
         sqlite3_exec('example.db', "INSERT INTO posts (user_id, title, content) VALUES (1, 'Hello World', 'First post!')"),
         sqlite3_exec('example.db', "INSERT INTO posts (user_id, title, content) VALUES (2, 'Database Fun', 'Learning SQLite!')"),
         % Rediscover after changes
         discover_database_artifacts(example_db),
         RetVal = ok(sample_data_inserted)),
        Error,
        RetVal = error(populate_failed(Error))
    ).

% Inspect database structure via ECS components
cast(conjure(example_db(inspect)), RetVal) :-
    catch(
        (discover_database_artifacts(example_db),
         findall(Table, component(example_db, table, Table), Tables),
         findall(table_info(Table, Columns), (
             member(Table, Tables),
             TableEntity =.. [example_db, table(Table)],
             component(TableEntity, columns, Columns)
         ), TableInfos),
         RetVal = ok(database_structure(TableInfos))),
        Error,
        RetVal = error(inspect_failed(Error))
    ).

% === DOCSTRINGS ===

docstring(example_db, "Example database entity demonstrating ECS integration with automatic discovery").
docstring(example_db(setup), "Initialize database with schema.sql").
docstring(example_db(populate), "Insert sample data and rediscover structure").
docstring(example_db(inspect), "Inspect database structure via ECS components").