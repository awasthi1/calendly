import app from './app';
import { PORT } from './config/env';
import { connectToDatabase } from './config/database';

export async function startServer() {
    await connectToDatabase();
    app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    });

}

startServer().catch((error) => {
    console.error('Error starting server:', error);
    process.exit(1);
});