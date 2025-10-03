{
  description = "Database project template with SQLite integration";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = nixpkgs.lib.genAttrs systems;
    in
    {
      packages = forAllSystems (system:
        let pkgs = nixpkgs.legacyPackages.${system}; in
        {
          default = pkgs.stdenv.mkDerivation {
            name = "database-project";
            src = ./.;
            buildInputs = with pkgs; [ sqlite ];
            installPhase = ''
              mkdir -p $out
              cp -r * $out/
            '';
          };
        });

      devShells = forAllSystems (system:
        let pkgs = nixpkgs.legacyPackages.${system}; in
        {
          default = pkgs.mkShell {
            buildInputs = with pkgs; [
              sqlite
              sqliteInteractive
            ];
          };
        });

      apps = forAllSystems (system:
        let pkgs = nixpkgs.legacyPackages.${system}; in
        {
        migrate = {
          type = "app";
          program = "${pkgs.writeShellScript "migrate" ''
            if [ ! -f "example.db" ]; then
              echo "Initializing database with schema..."
              ${pkgs.sqlite}/bin/sqlite3 example.db < schema.sql
            else
              echo "Database already exists."
            fi
          ''}";
        };

        query = {
          type = "app";
          program = "${pkgs.writeShellScript "query" ''
            ${pkgs.sqlite}/bin/sqlite3 example.db
          ''}";
        };

        backup = {
          type = "app";
          program = "${pkgs.writeShellScript "backup" ''
            TIMESTAMP=$(date +%Y%m%d_%H%M%S)
            ${pkgs.sqlite}/bin/sqlite3 example.db ".backup backups/example_$TIMESTAMP.db"
            echo "Backup created: backups/example_$TIMESTAMP.db"
          ''}";
        };

        schema = {
          type = "app";
          program = "${pkgs.writeShellScript "schema" ''
            ${pkgs.sqlite}/bin/sqlite3 example.db ".schema"
          ''}";
        });
    };
}