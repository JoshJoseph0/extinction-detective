//this imports the connection string from the private environment variables, and the mongo client from the mongodb package

import { MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';
//this makes sure the connection string is there, if it is not it will throw an error
if (!MONGODB_URI) {
  throw new Error('Missing MongoDB connection string');
}
//this creates a new instance of the MongoClient class, and connects to the database using the connection string
export const client = new MongoClient(MONGODB_URI);
export const db = client.db('afterlight');