import api from "./api"

/**
 * System-info shape the UI renders (settings page "System Info" card).
 * The backend (`GET /api/server/info`) returns `{ server, php, db, time }`;
 * this maps those fields to the names the template uses so a backend rename
 * surfaces here (and in the type checker) instead of rendering blank cells.
 */
export interface ServerInfo {
  server?: string
  php_version?: string
  db_driver?: string
  current_time?: string
}

export const serverService = {
  getInfo: async (): Promise<ServerInfo> => {
    const data = await api.get("/api/server/info").then((res) => res.data.data)
    return {
      server: data?.server,
      php_version: data?.php,
      db_driver: data?.db,
      current_time: data?.time,
    }
  },
}
