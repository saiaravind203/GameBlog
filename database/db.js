import sql3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'node:path';

export async function getDBConnection() {
    const dbPath  = path.join('gameblog.db');

    return open({
        filename: dbPath,
        driver: sql3.Database
    })
}