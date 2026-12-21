import { defineConfig, sessionDrivers } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

const pageAssetNames = new Map([
  ["index.astro_astro_type_script_index_0_lang", "visitor-page"],
  ["admin.astro_astro_type_script_index_0_lang", "admin-page"],
  ["Loading.astro_astro_type_script_index_0_lang", "loading-page"]
]);

export default defineConfig({
  output: "server",
  adapter: cloudflare({
    imageService: "passthrough",
    prerenderEnvironment: "node"
  }),
  session: {
    driver: sessionDrivers.null()
  },
  vite: {
    server: {
      host: "0.0.0.0"
    },
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              entryFileNames(chunkInfo) {
                const fileName = pageAssetNames.get(chunkInfo.name) ?? chunkInfo.name;
                return `_astro/${fileName}.[hash].js`;
              }
            }
          }
        }
      }
    }
  }
});
