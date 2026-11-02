// ─── Ambient types for the Worker build ─────────────────────────────────────
// The Worker imports three things TypeScript cannot know about on its own:
// a binary database, the SQLite WebAssembly binary, and sql.js (which ships
// no typings of its own).

declare module "*.db" {
  /** A bundled file, delivered by wrangler's "Data" module rule. */
  const bytes: Uint8Array | ArrayBuffer;
  export default bytes;
}

declare module "*.wasm" {
  /** A WebAssembly module, compiled at build time by wrangler's rule. */
  const module: WebAssembly.Module;
  export default module;
}

declare module "sql.js/dist/sql-wasm-browser.js" {
  export interface Statement {
    bind(params?: any): void;
    step(): boolean;
    getAsObject(): Record<string, any>;
    get(): any[];
    reset(): void;
    free(): void;
  }

  export interface Database {
    prepare(sql: string): Statement;
    exec(sql: string): void;
    run(sql: string): void;
    getRowsModified(): number;
    close(): void;
  }

  export interface SqlJsStatic {
    Database: new (data?: Uint8Array) => Database;
  }

  export interface InitSqlJsConfig {
    /** The compiled SQLite, inlined instead of fetched. */
    wasmBinary?: Uint8Array;
    locateFile?: (path: string) => string;
    /**
     * Instantiate the WebAssembly module ourselves. A Worker may not compile
     * WebAssembly at runtime, so the module is compiled at build time and
     * only instantiated here.
     */
    instantiateWasm?: (
      imports: Record<string, unknown>,
      callback: (instance: WebAssembly.Instance) => void,
    ) => unknown;
  }

  const initSqlJs: (config?: InitSqlJsConfig) => Promise<SqlJsStatic>;
  export default initSqlJs;
}
