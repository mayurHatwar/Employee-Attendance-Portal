-- Employee Attendance Portal Database Schema
-- Run this in a PostgreSQL database named 'attendance_db'

CREATE TABLE "Users" (
  "id" SERIAL PRIMARY KEY,
  "username" VARCHAR(255) NOT NULL UNIQUE,
  "password" VARCHAR(255) NOT NULL,
  "role" VARCHAR(50) NOT NULL DEFAULT 'Employee',
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "managerId" INTEGER REFERENCES "Users"("id") ON DELETE SET NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE TABLE "LeaveTypes" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(255) NOT NULL UNIQUE,
  "annualQuota" INTEGER NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE TABLE "LeaveBalances" (
  "id" SERIAL PRIMARY KEY,
  "userId" INTEGER NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
  "leaveTypeId" INTEGER NOT NULL REFERENCES "LeaveTypes"("id") ON DELETE CASCADE,
  "balance" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE TABLE "Attendances" (
  "id" SERIAL PRIMARY KEY,
  "userId" INTEGER NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
  "date" DATE NOT NULL,
  "checkInTime" TIMESTAMP WITH TIME ZONE,
  "checkOutTime" TIMESTAMP WITH TIME ZONE,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE TABLE "LeaveRequests" (
  "id" SERIAL PRIMARY KEY,
  "userId" INTEGER NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
  "leaveTypeId" INTEGER NOT NULL REFERENCES "LeaveTypes"("id") ON DELETE CASCADE,
  "startDate" DATE NOT NULL,
  "endDate" DATE NOT NULL,
  "status" VARCHAR(50) NOT NULL DEFAULT 'Pending',
  "reason" VARCHAR(255) NOT NULL,
  "managerRemark" VARCHAR(255),
  "managerId" INTEGER REFERENCES "Users"("id") ON DELETE SET NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Seed Initial Data
-- Password for admin is 'admin123'
INSERT INTO "Users" ("username", "password", "role", "isActive", "createdAt", "updatedAt") 
VALUES ('admin', '$2a$10$wE4VpQeRzZXY9.kO7aA9eebSqzjH3eL8qT6r/z9EwA7C3O5E0C2h2', 'HR', true, NOW(), NOW());

INSERT INTO "LeaveTypes" ("name", "annualQuota", "createdAt", "updatedAt") VALUES 
('Casual', 12, NOW(), NOW()),
('Sick', 12, NOW(), NOW()),
('Earned', 15, NOW(), NOW());
