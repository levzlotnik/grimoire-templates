% Database Template Tests - Testing ECS database discovery

:- begin_tests(database_template).

% Test database entity self-declaration
test(database_entity_exists) :-
    entity(example_db).

% Test schema file detection
test(schema_file_component, [condition(exists_file('schema.sql'))]) :-
    component(example_db, schema, source(file('schema.sql'))).

% Test database setup command
test(database_setup) :-
    run(command(example_db(setup)), Result),
    assertion(Result = ok(database_setup_complete)).

% Test database file creation after setup
test(database_file_exists_after_setup, [condition(exists_file('example.db'))]) :-
    component(example_db, data, data(file('example.db'))).

% Test database discovery after setup
test(database_discovery_finds_tables, [condition(exists_file('example.db'))]) :-
    discover_database_artifacts(example_db),
    component(example_db, table, users),
    component(example_db, table, posts),
    component(example_db, table, comments).

% Test table entity creation
test(table_entities_created, [condition(exists_file('example.db'))]) :-
    discover_database_artifacts(example_db),
    entity(example_db(table(users))),
    entity(example_db(table(posts))),
    entity(example_db(table(comments))).

% Test table column discovery
test(table_columns_discovered, [condition(exists_file('example.db'))]) :-
    discover_database_artifacts(example_db),
    component(example_db(table(users)), columns, UserColumns),
    is_list(UserColumns),
    length(UserColumns, UserColumnCount),
    assertion(UserColumnCount > 0).

% Test data population
test(database_populate) :-
    run(command(example_db(setup)), _),
    run(command(example_db(populate)), Result),
    assertion(Result = ok(sample_data_inserted)).

% Test database inspection
test(database_inspect) :-
    run(command(example_db(setup)), _),
    run(command(example_db(inspect)), Result),
    Result = ok(database_structure(TableInfos)),
    assertion(is_list(TableInfos)),
    length(TableInfos, TableCount),
    assertion(TableCount >= 3).  % At least users, posts, comments

% Test query functionality via ECS
test(query_via_ecs, [condition(exists_file('example.db'))]) :-
    run(command(example_db(populate)), _),
    sqlite3_query('example.db', 'SELECT COUNT(*) as count FROM users', Results),
    assertion(is_list(Results)),
    length(Results, 1).

% Test command docstrings exist
test(command_docstrings_exist) :-
    docstring(example_db, _),
    docstring(example_db(setup), _),
    docstring(example_db(populate), _),
    docstring(example_db(inspect), _).

% Cleanup after tests
:- end_tests(database_template).

% Test cleanup - remove test database
test_cleanup :-
    (exists_file('example.db') ->
        delete_file('example.db')
    ;
        true
    ).