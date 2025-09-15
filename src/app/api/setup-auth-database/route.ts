import { NextResponse } from "next/server";
import { query } from "@/lib/database";

export async function POST() {
  try {
    console.log("🔄 Setting up authentication database tables...");

    // Create users table
    await query(`
      CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          user_type VARCHAR(20) DEFAULT 'customer' CHECK (user_type IN ('admin', 'customer', 'operator')),
          profile_id INTEGER,
          is_active BOOLEAN DEFAULT TRUE,
          email_verified BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Add user_id column to existing customers table (rename to customer_profiles)
    await query(`
      ALTER TABLE customers RENAME TO customer_profiles
    `);

    await query(`
      ALTER TABLE customer_profiles 
      ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id)
    `);

    // Create password reset tokens table
    await query(`
      CREATE TABLE IF NOT EXISTS password_reset_tokens (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          token VARCHAR(255) NOT NULL UNIQUE,
          expires_at TIMESTAMP NOT NULL,
          used BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create email verification tokens table
    await query(`
      CREATE TABLE IF NOT EXISTS email_verification_tokens (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          token VARCHAR(255) NOT NULL UNIQUE,
          expires_at TIMESTAMP NOT NULL,
          used BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create audit log table
    await query(`
      CREATE TABLE IF NOT EXISTS audit_logs (
          id SERIAL PRIMARY KEY,
          user_id INTEGER REFERENCES users(id),
          action VARCHAR(100) NOT NULL,
          table_name VARCHAR(100),
          record_id INTEGER,
          old_values JSONB,
          new_values JSONB,
          ip_address INET,
          user_agent TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Update foreign key references in related tables
    await query(`
      ALTER TABLE customer_documents 
      DROP CONSTRAINT IF EXISTS customer_documents_customer_id_fkey,
      ADD CONSTRAINT customer_documents_profile_id_fkey 
      FOREIGN KEY (customer_id) REFERENCES customer_profiles(id) ON DELETE CASCADE
    `);

    await query(`
      ALTER TABLE customer_selected_companies 
      DROP CONSTRAINT IF EXISTS customer_selected_companies_customer_id_fkey,
      ADD CONSTRAINT customer_selected_companies_profile_id_fkey 
      FOREIGN KEY (customer_id) REFERENCES customer_profiles(id) ON DELETE CASCADE
    `);

    await query(`
      ALTER TABLE customer_references 
      DROP CONSTRAINT IF EXISTS customer_references_customer_id_fkey,
      ADD CONSTRAINT customer_references_profile_id_fkey 
      FOREIGN KEY (customer_id) REFERENCES customer_profiles(id) ON DELETE CASCADE
    `);

    // Create indexes for better performance
    await query(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)`);
    await query(
      `CREATE INDEX IF NOT EXISTS idx_users_user_type ON users(user_type)`
    );
    await query(
      `CREATE INDEX IF NOT EXISTS idx_customer_profiles_user_id ON customer_profiles(user_id)`
    );
    await query(
      `CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_token ON password_reset_tokens(token)`
    );
    await query(
      `CREATE INDEX IF NOT EXISTS idx_email_verification_tokens_token ON email_verification_tokens(token)`
    );
    await query(
      `CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id)`
    );

    console.log("✅ Authentication database tables created successfully!");

    return NextResponse.json({
      success: true,
      message: "Authentication database setup completed",
      tables: [
      "users",
      "customer_profiles",
      "password_reset_tokens",
      "email_verification_tokens",
      "audit_logs"]

    });
  } catch (error) {
    console.error("❌ Error setting up authentication database:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to setup authentication database",
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}