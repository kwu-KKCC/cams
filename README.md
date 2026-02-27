# CAMS - Clinic Appointment Management System

A production-ready full-stack medical clinic appointment management system built with Next.js 14, Convex backend, and TypeScript.

## Features

✅ **Authentication** - Email/password login with role-based access (Admin, Doctor, Receptionist)
✅ **Appointments** - Create, view, and manage clinic appointments
✅ **Patients** - Patient database with search and medical records
✅ **Staff Schedule** - View staff availability and working hours
✅ **Billing** - Invoice tracking and payment status
✅ **Multi-currency** - Support for USD, JPY, and CNY
✅ **Responsive Design** - Works on desktop and mobile
✅ **Type-Safe** - Full TypeScript support

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Backend**: Convex (serverless database + functions)
- **Auth**: Convex Auth with email/password
- **UI**: shadcn/ui + Tailwind CSS v4
- **Validation**: Zod
- **Deployment**: Vercel

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### 3. Initialize Convex

Run the Convex development server:

```bash
npx convex dev
```

This will generate your `NEXT_PUBLIC_CONVEX_URL` and `CONVEX_DEPLOYMENT`. Copy these into `.env.local`.

### 4. Run Development Server

In a new terminal:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 5. Login

**Demo Credentials:**
- Email: `admin@clinic.com`
- Password: `admin123`

## Project Structure

```
convex/          # Backend functions and database schema
├── schema.ts        # Database tables
├── appointments.ts  # Appointment queries/mutations
├── patients.ts      # Patient management
├── staff.ts         # Staff listing
└── billing.ts       # Invoice management

src/app/
├── (auth)/login     # Login page
└── (dashboard)/     # Protected dashboard pages
    ├── appointments/
    ├── patients/
    ├── schedule/
    └── billing/
```

## Role-Based Access Control

| Feature | Admin | Doctor | Receptionist |
|---------|-------|--------|--------------|
| View Appointments | ✓ | ✓ | ✓ |
| Create Appointment | ✓ | ✗ | ✓ |
| Delete Appointment | ✓ | ✗ | ✗ |
| View Patients | ✓ | ✓ | ✓ |
| Edit Patient | ✓ | ✓ | ✗ |
| View Billing | ✓ | ✗ | ✓ |

## Deployment to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add environment variables
4. Deploy!

See detailed deployment guide in this README or check the [plan file](../.claude/plans/zazzy-moseying-mango.md).

## Security Features

✅ Password hashing
✅ Session-based authentication
✅ Role-based access control
✅ HTTPS enforced
✅ Input validation
✅ Middleware route protection

## Next Steps

- [ ] Add i18n translations
- [ ] Create admin user dashboard
- [ ] Add email notifications
- [ ] Implement audit logging
- [ ] Add appointment scheduling UI

## Support

Check the [Convex docs](https://docs.convex.dev) or [Next.js docs](https://nextjs.org/docs) for help.
