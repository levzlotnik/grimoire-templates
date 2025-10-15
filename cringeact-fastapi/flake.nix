{
  description = "Cringeact-FastAPI - Zero-build fullstack template with jQuery and FastAPI";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};

        # Python environment with FastAPI and dependencies
        pythonEnv = pkgs.python311.withPackages (ps: with ps; [
          fastapi
          uvicorn
          pydantic
          python-multipart
        ]);

        # The application package
        cringeact-fastapi = pkgs.stdenv.mkDerivation {
          pname = "cringeact-fastapi";
          version = "0.1.0";
          src = ./.;

          buildInputs = [ pythonEnv ];

          installPhase = ''
            mkdir -p $out/bin $out/lib/cringeact-fastapi

            # Copy application files
            cp main.py $out/lib/cringeact-fastapi/
            cp -r static $out/lib/cringeact-fastapi/

            # Create startup script
            cat > $out/bin/cringeact-fastapi <<EOF
            #!${pkgs.bash}/bin/bash
            cd $out/lib/cringeact-fastapi
            exec ${pythonEnv}/bin/uvicorn main:app --host 0.0.0.0 --port 8000
            EOF
            chmod +x $out/bin/cringeact-fastapi
          '';

          meta = with pkgs.lib; {
            description = "Zero-build fullstack template with Cringeact.js and FastAPI";
            license = licenses.mit;
          };
        };

      in
      {
        packages = {
          default = cringeact-fastapi;
          inherit cringeact-fastapi;
        };

        # Development shell
        devShells.default = pkgs.mkShell {
          buildInputs = [
            pythonEnv
            pkgs.nodePackages.pyright  # LSP for Python
          ];

          shellHook = ''
            echo "🎨 Cringeact-FastAPI Development Environment"
            echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
            echo "Python:  $(python --version)"
            echo "Uvicorn: $(uvicorn --version)"
            echo ""
            echo "Commands:"
            echo "  nix run .#dev     - Start development server"
            echo "  nix run .#prod    - Start production server"
            echo "  nix build         - Build production package"
            echo ""
            echo "Manual start:"
            echo "  uvicorn main:app --reload --port 8000"
            echo ""
          '';
        };

        # Development server with hot reload
        apps.dev = {
          type = "app";
          program = toString (pkgs.writeShellScript "dev-server" ''
            cd ${./.}
            exec ${pythonEnv}/bin/uvicorn main:app --reload --host 0.0.0.0 --port 8000
          '');
        };

        # Production server
        apps.prod = {
          type = "app";
          program = toString (pkgs.writeShellScript "prod-server" ''
            cd ${./.}
            exec ${pythonEnv}/bin/uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
          '');
        };

        # Default app points to dev
        apps.default = self.apps.${system}.dev;
      }
    );
}
