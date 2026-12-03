import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { z } from "zod";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL);
const db = client.db('hireloop');

export const auth = betterAuth({
    
     emailAndPassword: { 
    enabled: true, 
  }, 
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "seeker",
        input: true,
        validator: {
          input: z.enum(["seeker", "recruiter", "admin"]),
        },
      },
    },
  },
//   socialProviders: {
//         google: { 
//             clientId: process.env.GOOGLE_CLIENT_ID , 
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET , 
//         }, 
//     },
  database: mongodbAdapter(db, {
    client,
  }),
});