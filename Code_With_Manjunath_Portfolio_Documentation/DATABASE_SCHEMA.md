# Database Schema

## 1. Initial decision

A database is **not required** for the initial static portfolio. Project content can live in version-controlled data files.

Do not add a database solely because the task mentions MongoDB or MySQL as optional technologies.

## 2. Optional contact-message persistence

If the owner later requires an inbox/dashboard or audit history, use a database only after defining access controls and retention.

Example relational model:

### `contact_messages`

| Column | Type | Rules |
|---|---|---|
| `id` | UUID | Primary key |
| `sender_name` | VARCHAR(100) | Required, trimmed |
| `sender_email` | VARCHAR(254) | Required, validated |
| `message` | TEXT | Required, bounded length |
| `created_at` | TIMESTAMP WITH TIME ZONE | Server-generated |
| `status` | VARCHAR(20) | `new`, `processed`, `deleted` |
| `provider_message_id` | VARCHAR(255) | Nullable; avoid storing provider secrets |

Do not store uploaded files in this table. If attachments are ever supported, use private object storage, strict file validation, size limits, access controls, and automatic deletion.

## 3. Data minimization

- Do not collect information not needed to respond.
- Do not store IP addresses unless necessary for security and legally reviewed.
- Define a deletion/retention schedule.
- Restrict database access to the server-side application.
- Never expose database credentials in frontend code.
- Use parameterized queries or a safe ORM.
- Backups must follow the same access and retention rules.

## 4. Migration policy

Any future schema change must include:
- Migration script.
- Rollback or recovery plan.
- Validation in a non-production environment.
- Updated documentation.
