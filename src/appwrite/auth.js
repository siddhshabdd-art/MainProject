

// appwrite/auth.js
import conf from '../conf/conf.js';
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint("https://cloud.appwrite.io/v1") // e.g. "https://cloud.appwrite.io/v1"
            .setProject("68bdd2d40012b788c5a0"); // your project ID

        this.account = new Account(this.client);
    }

    // Create a new account
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (userAccount) {
                // Automatically login after creating account
                return this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            console.error("AuthService :: createAccount :: error", error);
            throw error;
        }
    }

    // Login user
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password); // ✅ Correct method
        } catch (error) {
            console.error("AuthService :: login :: error", error);
            throw error;
        }
    }

    // Get currently logged-in user
    async getCurrentUser() {
        try {
            return this.account.get();
        } catch (error) {
            console.error("AuthService :: getCurrentUser :: error", error);
            return null;
        }
    }

    // Logout user
    async logout() {
        try {
            await this.account.deleteSessions(); // delete all sessions
        } catch (error) {
            console.error("AuthService :: logout :: error", error);
        }
    }
}

// Export singleton
const authService = new AuthService();
export default authService;

