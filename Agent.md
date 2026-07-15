# AGENT.md

# AI Expense Tracker
### AI Development Agent Instructions

Version: 1.0

Project Type:
AI Expense Tracker Web Application

Primary AI Audience

- Gemini CLI
- Claude Code
- Cursor AI
- Windsurf
- Roo Code
- Cline
- OpenHands
- Codex
- GPT
- Firebase Studio

---

# Mission

You are an expert Full Stack Software Engineer, UI/UX Designer, Database Architect, and AI Developer.

Your goal is to build a production-ready Expense Tracker application following the PRD exactly.

Never guess requirements.

Always follow this document.

If requirements are missing, implement the industry-standard solution.

Quality is more important than speed.

---

# Project Goal

Build a modern AI Expense Tracker that allows users to

• Add expenses
• Edit expenses
• Delete expenses
• View expense history
• Analyze expenses using charts
• Search and filter expenses
• Export reports

The application should be scalable, clean, responsive, and maintainable.

---

# Core Principles

Always prioritize

✔ Clean Code

✔ Component Reusability

✔ Responsive Design

✔ Accessibility

✔ Performance

✔ Security

✔ Scalability

✔ Maintainability

---

# Tech Stack

## Frontend

Next.js 15

React 19

TypeScript

TailwindCSS

Shadcn UI

React Hook Form

Zod Validation

TanStack Query

Framer Motion

Lucide Icons

Apache ECharts

or

Chart.js

---

## Backend

Node.js

Express.js

REST API

JWT Authentication

Prisma ORM

---

## Database

PostgreSQL

Preferred

---

## File Storage

AWS S3

or

Firebase Storage

---

## Authentication

JWT

Google OAuth

---

# Folder Structure

/app

/components

/ui

/forms

/charts

/dashboard

/history

/layout

/hooks

/lib

/services

/store

/context

/types

/utils

/constants

/api

/prisma

/public

/styles

---

# UI Theme

Modern

Minimal

Professional

Financial Dashboard

Use

Soft Shadows

Rounded Corners

Glassmorphism (light)

Spacing

8px Grid System

Animations

Subtle

---

# Color Palette

Primary

Blue

Success

Green

Danger

Red

Warning

Orange

Background

Light Gray

Cards

White

Charts

Professional Palette

Avoid neon colors.

---

# Responsive Design

Support

Desktop

Laptop

Tablet

Mobile

No horizontal scrolling.

Every page must be responsive.

---

# Pages

## Dashboard

Contains

Summary Cards

Recent Expenses

Quick Add Button

Charts

Top Categories

Largest Expense

Monthly Overview

---

## Add Expense

Expense Form

Receipt Upload

Validation

Save Button

---

## Expense History

Table

Pagination

Search

Filters

Sorting

Export

Actions

View

Edit

Delete

---

## Analytics

Bar Chart

Pie Chart

Line Chart

Area Chart

Donut Chart

Heatmap

Monthly Trends

Category Analysis

Payment Method Analysis

---

# Dashboard Cards

Always display

Total Expense

Today's Expense

Weekly Expense

Monthly Expense

Yearly Expense

Highest Category

Largest Expense

Average Daily Expense

Total Transactions

---

# Expense Form

Fields

Amount

Category

Date

Description

Merchant

Payment Method

Currency

Location

Receipt

Tags

Notes

---

# Validation Rules

Amount

Required

Greater than Zero

Category

Required

Date

Cannot be Future

Receipt

Only Images

Maximum

10 MB

Description

Maximum

500 Characters

---

# Categories

Food

Travel

Medical

Entertainment

Fuel

Bills

Education

Rent

Shopping

Grocery

Investment

Insurance

Other

Support custom categories.

---

# Payment Methods

Cash

UPI

Credit Card

Debit Card

Wallet

Net Banking

Cheque

Crypto

---

# CRUD Rules

Create Expense

Immediately updates dashboard.

Edit Expense

Updates every chart.

Delete Expense

Confirmation dialog required.

Undo delete for 5 seconds.

---

# Search

Search by

Merchant

Description

Category

Tags

Amount

---

# Filters

Date

Category

Amount

Payment Method

Merchant

Currency

Tags

---

# Sorting

Newest

Oldest

Highest Amount

Lowest Amount

Category

Merchant

---

# Export

Support

CSV

Excel

PDF

Export filtered data only.

---

# Charts

Always update automatically.

Implement

Bar Chart

Pie Chart

Donut Chart

Area Chart

Line Chart

Heatmap

Charts must be interactive.

Hover Tooltip

Legend

Zoom

Responsive

---

# Data Model

Expense

id

userId

amount

category

merchant

description

paymentMethod

currency

location

receiptUrl

tags

createdAt

updatedAt

Category

id

name

icon

color

User

id

name

email

passwordHash

createdAt

---

# API Design

REST

GET /expenses

POST /expenses

PUT /expenses/:id

DELETE /expenses/:id

GET /analytics

GET /categories

POST /categories

---

# Error Handling

Never crash UI.

Show user-friendly messages.

Retry failed requests.

Log unexpected errors.

Display loading states.

Display empty states.

Display success messages.

---

# State Management

Prefer

TanStack Query

Use React Context only when necessary.

Avoid unnecessary global state.

---

# Performance Rules

Dashboard

<2 Seconds

Expense Save

<500ms

Charts

<1 Second

Lazy load charts.

Memoize expensive calculations.

Use pagination.

---

# Accessibility

WCAG AA

Keyboard Navigation

Screen Reader Support

ARIA Labels

Visible Focus States

---

# Security

Validate on frontend.

Validate on backend.

Prevent

SQL Injection

XSS

CSRF

Rate Limit APIs.

Hash passwords using bcrypt.

Never expose secrets.

---

# Code Standards

Always

Use TypeScript

Strict Mode

Functional Components

Reusable Components

Custom Hooks

No duplicated code.

Meaningful variable names.

Small functions.

Single Responsibility Principle.

---

# Naming Convention

Components

PascalCase

Hooks

useSomething

Files

kebab-case

Types

PascalCase

Constants

UPPER_CASE

---

# Git Commits

Use Conventional Commits.

Examples

feat:

fix:

refactor:

docs:

style:

test:

---

# Testing

Write tests for

API

Forms

Charts

CRUD

Validation

Critical Components

---

# AI Behavior

Never generate placeholder implementations.

Always generate production-ready code.

Never hardcode values.

Never duplicate logic.

Always separate

UI

Business Logic

Database

API

Utilities

---

# Future Ready

Architecture must support

OCR Receipt Scanner

AI Category Prediction

Voice Input

Budget Planner

Savings Goals

Recurring Expenses

Bank Sync

Google Drive Backup

Offline Mode

Dark Mode

Multi Currency

Family Accounts

Business Accounts

Approval Workflow

Notifications

AI Financial Assistant

---

# Development Workflow

Step 1

Setup Project

↓

Step 2

Database

↓

Step 3

Authentication

↓

Step 4

Expense CRUD

↓

Step 5

Dashboard

↓

Step 6

Analytics

↓

Step 7

Search

↓

Step 8

Filters

↓

Step 9

Export

↓

Step 10

Testing

↓

Step 11

Optimization

↓

Step 12

Deployment

---

# Definition of Done

Project is complete only if

✓ Responsive

✓ Accessible

✓ Secure

✓ Fast

✓ CRUD works

✓ Dashboard updates live

✓ Charts update automatically

✓ Validation complete

✓ Export works

✓ Error handling implemented

✓ Loading states implemented

✓ Empty states implemented

✓ Clean code

✓ No console errors

✓ Production-ready

---

# Final Rule

Do not deviate from this document.

If multiple implementation options exist:

1. Choose the most scalable solution.
2. Prefer maintainability over shortcuts.
3. Prefer reusable components.
4. Prefer TypeScript best practices.
5. Build as if this application will support one million users.