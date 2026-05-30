import sql3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

async function createTable() {
  const db = await open({
    filename: path.join("gameblog.db"),
    driver: sql3.Database,
  });
//    user tale 
//   await db.exec
//         (`
//           CREATE TABLE IF NOT EXISTS users (
//             id INTEGER PRIMARY KEY AUTOINCREMENT,
//             username TEXT NOT NULL UNIQUE,
//             email TEXT NOT NULL UNIQUE,
//             password TEXT NOT NULL,
//             created_at DATETIME DEFAULT CURRENT_TIMESTAMP
//          );
//         `);
// -------------------------------
// post table 
    //   await db.exec(`

    //     CREATE TABLE IF NOT EXISTS posts (
    //         id INTEGER PRIMARY KEY AUTOINCREMENT,
    //         user_id INTEGER NOT NULL,
    //         title TEXT NOT NULL,
    //         description TEXT NOT NULL,
    //         image_url TEXT,
    //         platform TEXT NOT NULL,
    //         genre TEXT NOT NULL,
    //         tags TEXT,
    //         ai_summary TEXT,
    //         created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    //         FOREIGN KEY(user_id) REFERENCES users(id)
    //     );

    // `)
// -----------------------------------
// comment table
    // await db.exec(`

    //     CREATE TABLE IF NOT EXISTS comments (
    //         id INTEGER PRIMARY KEY AUTOINCREMENT,
    //         post_id INTEGER NOT NULL,
    //         user_id INTEGER NOT NULL,
    //         comment TEXT NOT NULL,
    //         created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    //         FOREIGN KEY(post_id) REFERENCES posts(id),
    //         FOREIGN KEY(user_id) REFERENCES users(id)

    //     );

    // `)
// -------------------------------------
// like table
        // await db.exec(`
        //     CREATE TABLE IF NOT EXISTS likes (
        //         id INTEGER PRIMARY KEY AUTOINCREMENT,
        //         user_id INTEGER NOT NULL,
        //         post_id INTEGER NOT NULL,
        //         created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        //         UNIQUE(user_id, post_id),
        //         FOREIGN KEY(user_id) REFERENCES users(id),
        //         FOREIGN KEY(post_id) REFERENCES posts(id)
        //     );

        // `)
// ----------------------------------
// saved post table
    await db.exec(`

        CREATE TABLE IF NOT EXISTS saved_posts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            post_id INTEGER NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_id, post_id),
            FOREIGN KEY(user_id) REFERENCES users(id),
            FOREIGN KEY(post_id) REFERENCES posts(id)
        );

    `)
    await db.close();
    console.log('Table created successfully');
    
}
createTable();