/* 
import {Pool} from 'pg'

export const pool = new Pool({
  user: "postgres",
  password: "ayush@2004",
  host: "localhost",
  port: 5432,
  database: "k8s"
}) */


  import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});