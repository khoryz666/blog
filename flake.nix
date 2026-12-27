{
  description = "hongye's blog";

  # Every tool is pinned in flake.lock. .github/workflows/update.yml bumps them all, every week.
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    # The Obsidian Git plugin's release files, committed under .obsidian/ by `nix run .#obsidian`.
    obsidian-git-main = {
      url = "file+https://github.com/Vinzent03/obsidian-git/releases/latest/download/main.js";
      flake = false;
    };
    obsidian-git-manifest = {
      url = "file+https://github.com/Vinzent03/obsidian-git/releases/latest/download/manifest.json";
      flake = false;
    };
    obsidian-git-styles = {
      url = "file+https://github.com/Vinzent03/obsidian-git/releases/latest/download/styles.css";
      flake = false;
    };
  };

  outputs = { self, nixpkgs, ... }@inputs:
    let
      forAllSystems = f:
        nixpkgs.lib.genAttrs [ "x86_64-linux" "aarch64-linux" "aarch64-darwin" ]
          (system: f nixpkgs.legacyPackages.${system});

      # A script from scripts/ as a command, with its tools and the built site.
      script = pkgs: name: tools: pkgs.writeShellApplication {
        inherit name;
        runtimeInputs = tools;
        runtimeEnv = {
          SITE = "${self.packages.${pkgs.stdenv.hostPlatform.system}.default}";
          SOURCE = "${self}";
        };
        text = builtins.readFile ./scripts/${name}.sh;
      };
    in
    {
      packages = forAllSystems (pkgs: {
        # `nix build` puts the site in ./result.
        default = pkgs.stdenvNoCC.mkDerivation {
          name = "blog";
          src = self;
          nativeBuildInputs = [ pkgs.hugo ];
          buildPhase = ''
            hugo build --minify --cacheDir "$TMPDIR/hugo-cache" --destination "$out"
          '';
          dontInstall = true;
        };

        deploy = script pkgs "deploy" [ pkgs.wrangler pkgs.jq ];
        preview = script pkgs "preview" [ pkgs.wrangler ];
        rank = pkgs.writeShellApplication {
          name = "rank";
          runtimeInputs = [ pkgs.curl ];
          text = builtins.readFile ./scripts/rank.sh;
        };

        water = pkgs.writeShellApplication {
          name = "water";
          runtimeInputs = [ pkgs.nodejs ];
          text = "node ${./scripts/water.ts}";
        };

        obsidian = pkgs.writeShellApplication {
          name = "obsidian";
          text = ''
            dir=.obsidian/plugins/obsidian-git
            mkdir -p "$dir"
            install -m 644 ${inputs.obsidian-git-main} "$dir/main.js"
            install -m 644 ${inputs.obsidian-git-manifest} "$dir/manifest.json"
            install -m 644 ${inputs.obsidian-git-styles} "$dir/styles.css"
          '';
        };
      });

      # `nix flake check` builds the site and tests the comment server, the water and the Obsidian buttons.
      checks = forAllSystems (pkgs: {
        site = self.packages.${pkgs.stdenv.hostPlatform.system}.default;
        tests = pkgs.runCommand "blog-tests" { nativeBuildInputs = [ pkgs.nodejs ]; } ''
          cd ${self} && node --test tests/*.test.ts && touch $out
        '';
      });

      # `nix develop`, or direnv, gives you Hugo for `hugo server -D`.
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell { packages = [ pkgs.hugo pkgs.nodejs ]; };
      });
    };
}
