/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
/// <reference types="@cloudflare/workers-types" />

interface ImportMetaEnv {
  readonly N?: string;
  readonly VA?: string;
  readonly PI?: string;
  readonly P?: string;
  readonly T?: string;
  readonly V1?: string;
  readonly API?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
