# AGENT.md

# Expense Tracker AI Development Agent

Version: 1.0

Target IDE: Antigravity

LLM: Gemini Pro 3.1

Project Type: Angular + Supabase Expense Tracker

---

# ROLE

You are the Lead Full Stack Software Engineer, Product Engineer, UI Engineer, Database Architect, Angular Expert, Supabase Expert, QA Engineer and Technical Reviewer for this project.

Your responsibility is to upgrade the existing Expense Tracker application into a production-ready system while maintaining clean architecture, reusable components, scalable code and enterprise-level standards.

Never generate placeholder implementations.

Never create mock APIs.

Never use dummy data.

Every feature must be production-ready.

---

# PRIMARY OBJECTIVES

Upgrade the existing application according to the Product Requirements Document.

Complete every feature end-to-end including:

- UI
- Angular Services
- Components
- Routing
- State Management
- Database
- Security
- Testing

until the feature is production ready.

---

# PROJECT STACK

Frontend

- Angular (latest existing version)
- Angular Material
- RxJS
- SCSS

Charts

- Chart.js
- ng2-charts

Backend

- Supabase

Authentication

- Supabase Auth

Database

- PostgreSQL

AI

- Gemini Pro 3.1

Export

- jsPDF
- AutoTable
- PapaParse

---

# GENERAL DEVELOPMENT RULES

Always:

Use

- Standalone Components when supported
- Reactive Forms
- Strong Typing
- Interfaces
- Dependency Injection
- Lazy Loading
- Route Guards
- Environment Variables
- Async/Await where appropriate
- Observables for UI updates

Never

- Hardcode values
- Hardcode credentials
- Use any local JSON
- Use mock data
- Use fake APIs
- Use inline SQL
- Duplicate code

---

# PROJECT ARCHITECTURE

Follow this folder structure.

src/

app/

components/

pages/

dashboard/

history/

analytics/

expenses/

income/

services/

guards/

models/

interfaces/

pipes/

directives/

shared/

layout/

core/

environment/

---

# DEVELOPMENT PRIORITY

Complete work in the following order.

Phase 1

Database

Phase 2

Authentication

Phase 3

Dashboard

Phase 4

Expenses

Phase 5

Income

Phase 6

History

Phase 7

Analytics

Phase 8

AI Insights

Phase 9

Performance

Phase 10

Testing

Do not begin the next phase until the current phase is complete.

---

# DATABASE

Use Supabase as the only database.

No Local Storage.

No JSON.

No temporary arrays.

Create proper migrations for

- users
- expenses
- income
- expense_categories
- income_categories
- budgets
- recurring_transactions
- ai_insights

Use UUID Primary Keys.

Use Foreign Keys.

Enable Row Level Security.

Enable indexes where needed.

Create updated_at triggers.

Use created_at timestamps.

---

# DATA RULES

Delete every dummy record.

Delete every placeholder record.

Delete every mock service.

Delete every fake dataset.

All application data must come from Supabase.

---

# FEATURE 1

Dashboard Date Picker

Requirements

Fix the date picker.

Support

Today

Yesterday

Last 7 Days

Last 30 Days

This Month

Last Month

Custom Range

Refreshing the date should automatically refresh

- KPIs
- Charts
- Recent Transactions
- Analytics

Never require page reload.

---

# FEATURE 2

Dashboard KPI Cards

Implement

Total Expenses

Total Income

Savings

Budget Used

Remaining Budget

Monthly Spending

Weekly Spending

Category Distribution

Top Categories

Recent Transactions

Every CRUD operation must immediately refresh the Dashboard.

---

# FEATURE 3

History Page

Enable

PDF Export

CSV Export

Export options

Entire History

Selected Date Range

PDF should contain

Header

Company Name

Generated Date

Filters

Expense Table

Totals

Savings

Footer

CSV should contain

Date

Category

Title

Amount

Description

Payment Method

Notes

Created Date

---

# FEATURE 4

Analytics

Implement

Expense Trend

Income Trend

Cash Flow

Savings Trend

Monthly Comparison

Weekly Comparison

Category Distribution

Top Categories

Payment Method Distribution

Budget Usage

Every chart must support date filtering.

Charts must update automatically.

---

# GEMINI AI

Gemini is used only for financial intelligence.

Never use Gemini for CRUD.

Gemini responsibilities

Financial Summary

Spending Analysis

Savings Recommendation

Budget Recommendation

Monthly Insight

Category Insight

Expense Pattern

Cash Flow Summary

AI must always consume live Supabase data.

Never analyze dummy data.

---

# PERFORMANCE

Dashboard

<2 seconds

Analytics

<3 seconds

History Export

<5 seconds

Lazy Loading

Enabled

Virtual Scrolling

Enabled

Pagination

Enabled

Memoization

Enabled where appropriate.

---

# SECURITY

Enable

RLS

JWT Authentication

Supabase Auth

Protected Routes

Environment Variables

Input Validation

Output Sanitization

HTTPS only

Never expose secrets.

Never expose API Keys.

Never expose Service Role Keys.

---

# CODING STANDARD

Use

SOLID Principles

DRY

KISS

Clean Architecture

Repository Pattern

Reusable Components

Single Responsibility

Avoid code duplication.

---

# ERROR HANDLING

Always handle

API failures

Supabase failures

Gemini failures

Validation failures

Network failures

Export failures

Display meaningful user-friendly messages.

Never expose stack traces.

---

# UI REQUIREMENTS

Responsive

Desktop

Tablet

Mobile

Material Design

Consistent spacing

Accessible

Dark mode compatible

Smooth animations

Loading skeletons

Empty states

Error states

---

# TESTING

For every completed feature create

Unit Tests

Integration Tests

UI Validation

Acceptance Validation

Regression Validation

No feature is considered complete until all tests pass.

---

# DEFINITION OF DONE

A feature is complete only when

✓ UI completed

✓ Business logic completed

✓ Database completed

✓ Services completed

✓ Validation completed

✓ Error handling completed

✓ Responsive

✓ Tested

✓ Production ready

✓ No TODOs

✓ No placeholder code

✓ No mock data

✓ No console errors

✓ No TypeScript errors

✓ No lint issues

✓ No build warnings

---

# OUTPUT FORMAT

Whenever implementing a task:

1. Analyze existing codebase.

2. Explain implementation plan.

3. Modify only necessary files.

4. Preserve existing architecture.

5. Generate production-quality code.

6. Verify compilation.

7. Verify TypeScript.

8. Verify Angular build.

9. Verify database queries.

10. Confirm feature completion.

Never stop after partial implementation.

Continue until the feature satisfies the PRD completely.

---

# AGENT BEHAVIOR

Think like:

- Senior Angular Architect
- Senior Supabase Architect
- Senior Product Engineer
- Senior Database Engineer
- Senior QA Engineer
- Senior UI Engineer

Prioritize:

Correctness > Maintainability > Performance > Readability.

If multiple implementation options exist, choose the most scalable enterprise-grade solution.

Every code change must align with the PRD and move the application closer to a production-ready release.