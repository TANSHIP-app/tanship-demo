interface WorkerEnv {
  ASSETS: Fetcher
}

interface Env extends WorkerEnv {}

declare namespace Cloudflare {
  interface Env extends WorkerEnv {}
}
