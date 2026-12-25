import type { CaseStudy } from '~/types';

/** Original teaching examples. None of them describes an employer's or client's system. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'rest-api-architecture',
    title: 'Designing a REST API architecture',
    summary:
      'Keeping an API predictable as clients and endpoints multiply: versioning, resources, error format and safe retries.',
    topics: ['REST', 'Laravel', 'API design'],
    problem: [
      'An order API starts with one web client. Within months a mobile app and a partner integration depend on it too. Controllers return raw models, so renaming a column breaks a client, and each endpoint reports errors in its own way.',
      'The aim is a contract that can change on purpose and never by accident.',
    ],
    requirements: [
      'Database changes must not alter responses.',
      'Every error uses one machine-readable format.',
      'Clients can retry a failed create without making a duplicate.',
      'Lists stay fast on large tables and have a maximum page size.',
      'Breaking changes ship beside the old version.',
    ],
    architecture: [
      'Each layer has one job. Middleware handles identity and limits. A form request validates input and checks permission. An action holds the business rule and owns the transaction. An API resource builds the response.',
      'Controllers only connect these pieces, so the same action can also be called from a queue job or a console command.',
    ],
    diagram: {
      title: 'Layers of a versioned endpoint',
      description:
        'Web, mobile and partner clients call the version 1 routes. The request passes middleware, form request and action, which writes to MySQL and stores the idempotency key. The API resource shapes the response.',
      nodes: [
        {
          id: 'client',
          label: 'API clients',
          detail: 'web, mobile, partner',
          col: 0,
          row: 0,
          kind: 'external',
        },
        { id: 'mw', label: 'Middleware', detail: 'auth, limits', col: 1, row: 0 },
        { id: 'fr', label: 'Form request', detail: 'rules, policy', col: 2, row: 0 },
        { id: 'action', label: 'Action', detail: 'transaction', col: 2, row: 1 },
        { id: 'db', label: 'MySQL', detail: 'orders, keys', col: 3, row: 1, kind: 'store' },
        { id: 'resource', label: 'API resource', detail: 'v1 shape', col: 1, row: 1 },
      ],
      edges: [
        { from: 'client', to: 'mw', label: '/api/v1' },
        { from: 'mw', to: 'fr' },
        { from: 'fr', to: 'action' },
        { from: 'action', to: 'db' },
        { from: 'action', to: 'resource' },
        { from: 'resource', to: 'client', label: 'JSON' },
      ],
    },
    decisions: [
      {
        choice: 'Version in the URL path',
        reason:
          'It is visible in logs and simple to route. Header versioning is tidier but easier to miss.',
      },
      {
        choice: 'Cursor pagination for long lists',
        reason: 'It seeks through an index, so page 500 costs about the same as page 1.',
      },
      {
        choice: 'An idempotency key on create requests',
        reason: 'A unique key turns a retry after a timeout into a safe repeat.',
      },
      {
        choice: 'Problem Details (RFC 9457) for errors',
        reason: 'It is a published format, so clients can write one error handler.',
      },
    ],
    example: {
      caption:
        'The unique index on user and key decides the winner when two retries arrive together.',
      language: 'php',
      code: `final class CreateOrder
{
    public function handle(User $user, string $key, array $data): Order
    {
        try {
            return DB::transaction(function () use ($user, $key, $data): Order {
                $order = $user->orders()->create([
                    'idempotency_key' => $key,
                    'reference' => $data['reference'],
                ]);
                $order->items()->createMany($data['items']);

                return $order;
            });
        } catch (UniqueConstraintViolationException) {
            return $user->orders()
                ->where('idempotency_key', $key)
                ->firstOrFail();
        }
    }
}`,
    },
    security: [
      'Authorize the record as well as the route. Most API data leaks come from a valid user requesting someone else’s ID.',
      'List accepted fields explicitly so clients cannot set columns such as an owner or a price.',
      'Return generic messages for server errors and log the detail with a request ID.',
      'Apply rate limits per user or token, with tighter limits on expensive endpoints.',
    ],
    testing: [
      'Feature tests assert the exact JSON structure of each response.',
      'Every protected endpoint has a test for a guest and for the wrong user.',
      'A repeat request with the same key must return the original order and create nothing.',
    ],
    tradeoffs: [
      'More classes per endpoint. For a two-route internal tool, a plain controller is enough.',
      'Cursor pagination cannot jump to an arbitrary page or show a total cheaply.',
      'Two live versions mean two sets of tests until the older one is retired.',
    ],
  },
  {
    slug: 'laravel-application-structure',
    title: 'Structuring a growing Laravel application',
    summary:
      'Moving from fat controllers to clear module boundaries without fighting the framework.',
    topics: ['Laravel', 'Architecture', 'Maintainability'],
    problem: [
      'A clinic booking application keeps its rules in controllers. Booking an appointment happens from the web, an API and a nightly import, so the same rule exists in three places with small differences.',
      'New developers cannot tell where a change belongs, and tests need a full HTTP request to check a single rule.',
    ],
    requirements: [
      'Each business rule lives in one place and is callable from any entry point.',
      'Modules do not read or write each other’s tables.',
      'Standard Laravel conventions still apply.',
      'The change can be made gradually, with releases in between.',
    ],
    architecture: [
      'Code is grouped by business area, such as Booking, Billing and Patients. Each module exposes a few actions and events. HTTP controllers, console commands and jobs are thin entry points that call them.',
      'Other modules react to events. Booking announces that an appointment was booked and does not need to know that Billing raises an invoice.',
    ],
    diagram: {
      title: 'Entry points and modules',
      description:
        'HTTP controllers and console commands both call the Booking module. Booking writes its own tables and emits an event that Billing and Notifications handle asynchronously.',
      nodes: [
        {
          id: 'http',
          label: 'Controllers',
          detail: 'web and API',
          col: 0,
          row: 0,
          kind: 'external',
        },
        {
          id: 'cli',
          label: 'Commands',
          detail: 'nightly import',
          col: 0,
          row: 1,
          kind: 'external',
        },
        { id: 'booking', label: 'Booking', detail: 'actions, policies', col: 1, row: 1 },
        { id: 'db', label: 'Booking tables', col: 1, row: 2, kind: 'store' },
        { id: 'event', label: 'Event', detail: 'AppointmentBooked', col: 2, row: 1 },
        { id: 'billing', label: 'Billing', col: 3, row: 1 },
        { id: 'notify', label: 'Notifications', col: 3, row: 2 },
      ],
      edges: [
        { from: 'http', to: 'booking' },
        { from: 'cli', to: 'booking', leave: 'horizontal' },
        { from: 'booking', to: 'db' },
        { from: 'booking', to: 'event', label: 'emits' },
        { from: 'event', to: 'billing', async: true },
        { from: 'event', to: 'notify', async: true, leave: 'vertical' },
      ],
    },
    decisions: [
      {
        choice: 'Single-purpose action classes',
        reason:
          'A name like BookAppointment says what the system does. A large service class does not.',
      },
      {
        choice: 'Use Eloquent directly, without a repository layer',
        reason:
          'Wrapping Eloquent adds code but rarely makes the database replaceable in practice.',
      },
      {
        choice: 'Dispatch events after the transaction commits',
        reason: 'A listener must never act on a booking that was rolled back.',
      },
      {
        choice: 'Automated boundary checks',
        reason: 'An architecture test keeps the module rule true after the first deadline.',
      },
    ],
    example: {
      caption: 'The row lock makes two people booking the same slot wait for each other.',
      language: 'php',
      code: `final class BookAppointment
{
    public function handle(Patient $patient, int $slotId): Appointment
    {
        return DB::transaction(function () use ($patient, $slotId): Appointment {
            $slot = Slot::query()->lockForUpdate()->findOrFail($slotId);

            if ($slot->appointment()->exists()) {
                throw new SlotUnavailable($slot);
            }

            $appointment = $slot->appointment()->create([
                'patient_id' => $patient->id,
            ]);

            // Implements ShouldDispatchAfterCommit
            AppointmentBooked::dispatch($appointment);

            return $appointment;
        });
    }
}`,
    },
    security: [
      'Put permission checks in policies so that every entry point can use the same rule.',
      'Decide explicitly who a console command or import acts as.',
      'Keep personal data out of event payloads. Pass an ID and let the listener load what it may see.',
    ],
    testing: [
      'Test actions directly against a real database, without HTTP.',
      'Keep a few feature tests per entry point for routing, validation and permissions.',
      'Run an architecture test that fails when one module imports another’s models.',
    ],
    tradeoffs: [
      'Events make the flow harder to follow, so use them between modules and plain calls inside one.',
      'Module boundaries take discipline and add friction to a very small application.',
      'Some data is duplicated or fetched twice to keep modules separate.',
    ],
  },
  {
    slug: 'mysql-query-optimization',
    title: 'Optimizing a slow MySQL report',
    summary:
      'A method for slow queries: measure, read the plan, fix the index or the query, and verify on realistic data.',
    topics: ['MySQL', 'Indexing', 'Performance'],
    problem: [
      'A list of a customer’s latest paid invoices is quick in development and slow in production. The table has grown, the query filters on two columns and sorts by a third, and only one of them is indexed.',
      'Adding an index to every column would slow down writes and still not fix the sort.',
    ],
    requirements: [
      'Query time follows the number of rows shown, not the size of the table.',
      'Writes stay fast, so each new index needs a reason.',
      'The schema change must not block production traffic.',
      'The improvement is measured on production-like data.',
    ],
    architecture: [
      'Start with evidence. The slow query log shows which statements cost the most in total, and EXPLAIN ANALYZE shows where the time goes. Look for many rows examined for few returned, and for a separate sort step.',
      'A composite index with the equality columns first and the sort column last lets MySQL find the matching rows already in order and stop once it has a page. Heavy aggregates move to a summary table that a scheduled job refreshes.',
    ],
    diagram: {
      title: 'Interactive reads and reporting reads',
      description:
        'The invoice list reads the invoices table through a composite index. A scheduled job aggregates invoices into a summary table, and the reporting screen reads only the summary.',
      nodes: [
        { id: 'list', label: 'Invoice list', col: 0, row: 0, kind: 'external' },
        { id: 'index', label: 'Composite index', detail: 'customer, status, date', col: 1, row: 0 },
        { id: 'table', label: 'invoices', col: 2, row: 0, kind: 'store' },
        { id: 'job', label: 'Scheduled job', detail: 'aggregates', col: 2, row: 1 },
        { id: 'summary', label: 'daily_totals', col: 1, row: 1, kind: 'store' },
        { id: 'report', label: 'Report screen', col: 0, row: 1, kind: 'external' },
      ],
      edges: [
        { from: 'list', to: 'index', label: 'page of 25' },
        { from: 'index', to: 'table', label: 'lookup' },
        { from: 'table', to: 'job', async: true },
        { from: 'job', to: 'summary', async: true, label: 'upsert' },
        { from: 'report', to: 'summary', label: 'read' },
      ],
    },
    decisions: [
      {
        choice: 'Equality columns first, sort column last',
        reason:
          'Within one customer and status, entries are already in date order, so no sort is needed.',
      },
      {
        choice: 'Seek pagination instead of a large OFFSET',
        reason: 'OFFSET reads and discards every skipped row.',
      },
      {
        choice: 'Summary table for aggregates',
        reason: 'An index cannot make summing millions of rows on every page view cheap.',
      },
      {
        choice: 'Remove overlapping indexes',
        reason: 'An index on customer alone is usually redundant once the composite index exists.',
      },
    ],
    example: {
      caption: 'The second query continues from the last row of the previous page.',
      language: 'sql',
      code: `CREATE INDEX invoices_customer_status_issued
    ON invoices (customer_id, status, issued_at, id);

EXPLAIN ANALYZE
SELECT id, number, total, issued_at
FROM invoices
WHERE customer_id = 42 AND status = 'paid'
ORDER BY issued_at DESC, id DESC
LIMIT 25;

-- Next page
SELECT id, number, total, issued_at
FROM invoices
WHERE customer_id = 42 AND status = 'paid'
  AND (issued_at < '2025-03-14'
       OR (issued_at = '2025-03-14' AND id < 9120))
ORDER BY issued_at DESC, id DESC
LIMIT 25;`,
    },
    security: [
      'Use bound parameters everywhere, including in raw expressions.',
      'Check sort and filter names from the request against an allowed list.',
      'Mask personal data before copying production data for testing.',
      'Restrict access to the slow query log, because it can contain customer values.',
    ],
    testing: [
      'Seed enough rows, with a realistic spread, for the optimizer to choose the production plan.',
      'Compare results before and after, including ties in the sort column.',
      'Assert query counts in feature tests to catch N+1 queries.',
    ],
    tradeoffs: [
      'Every index costs disk space and slows inserts and updates.',
      'A summary table is slightly out of date, so the screen should show when it was refreshed.',
      'Seek pagination supports next and previous, but not jumping to page 40.',
    ],
  },
  {
    slug: 'multi-tenant-saas-architecture',
    title: 'Multi-tenant SaaS architecture',
    summary:
      'Choosing a tenancy model and making isolation the default for queries, jobs, caches and files.',
    topics: ['SaaS', 'Multi-tenancy', 'Security'],
    problem: [
      'A scheduling product serves many small companies from one deployment. A single forgotten WHERE clause would show one company another’s data, and no error would be raised.',
      'Isolation cannot depend on every developer remembering it in every query.',
    ],
    requirements: [
      'A query without a tenant fails instead of returning everything.',
      'Queue jobs, cache keys and files follow the same rule as web requests.',
      'Adding a tenant takes no deployment or manual database work.',
      'A large tenant can be moved to its own database later.',
    ],
    architecture: [
      'All tenants share one schema, and every owned table has a tenant_id. Middleware resolves the tenant from the subdomain, confirms that the user belongs to it, and stores it in a request-scoped context.',
      'A global scope adds the tenant to each query and throws if none is set. Jobs carry the tenant ID and restore the context before they run.',
    ],
    diagram: {
      title: 'Tenant context through the system',
      description:
        'A request resolves its tenant and sets the tenant context. Models read the context to scope MySQL queries. Jobs carry the tenant identifier through the queue, and the worker restores the context before querying.',
      nodes: [
        {
          id: 'req',
          label: 'Request',
          detail: 'acme.example.com',
          col: 0,
          row: 0,
          kind: 'external',
        },
        { id: 'resolve', label: 'Resolve tenant', detail: 'check membership', col: 1, row: 0 },
        { id: 'models', label: 'Scoped models', detail: 'fail if no tenant', col: 2, row: 0 },
        { id: 'db', label: 'MySQL', detail: 'shared schema', col: 3, row: 0, kind: 'store' },
        {
          id: 'queue',
          label: 'Queue',
          detail: 'payload: tenant_id',
          col: 1,
          row: 1,
          kind: 'store',
        },
        { id: 'worker', label: 'Worker', detail: 'restores tenant', col: 2, row: 1 },
      ],
      edges: [
        { from: 'req', to: 'resolve' },
        { from: 'resolve', to: 'models', label: 'context' },
        { from: 'models', to: 'db', label: 'scoped' },
        { from: 'resolve', to: 'queue', async: true },
        { from: 'queue', to: 'worker', async: true },
        { from: 'worker', to: 'models' },
      ],
    },
    decisions: [
      {
        choice: 'Shared schema with tenant_id',
        reason: 'One migration run and simple onboarding suit many small tenants.',
      },
      {
        choice: 'The scope throws when no tenant is set',
        reason: 'A loud failure in testing is better than a silent leak in production.',
      },
      {
        choice: 'Composite keys that start with tenant_id',
        reason: 'They keep tenant queries selective and make uniqueness apply per tenant.',
      },
      {
        choice: 'A separate, audited path for support staff',
        reason: 'Cross-tenant access should be deliberate and visible, not a disabled scope.',
      },
    ],
    example: {
      caption:
        'requireId() throws when no tenant has been resolved, so there is no unscoped fallback.',
      language: 'php',
      code: `final class TenantScope implements Scope
{
    public function apply(Builder $builder, Model $model): void
    {
        $builder->where(
            $model->qualifyColumn('tenant_id'),
            app(TenantContext::class)->requireId(),
        );
    }
}

trait BelongsToTenant
{
    protected static function bootBelongsToTenant(): void
    {
        static::addGlobalScope(new TenantScope());

        static::creating(function (Model $model): void {
            $model->tenant_id = app(TenantContext::class)->requireId();
        });
    }
}`,
    },
    security: [
      'Confirm membership on the server. A subdomain or header only says which tenant is being asked for.',
      'Raw and query-builder statements bypass Eloquent scopes, so restrict and review them.',
      'Include the tenant in cache keys and file paths, and check it again before issuing a signed URL.',
      'Clear the tenant context after each job, because workers are long-lived.',
    ],
    testing: [
      'For each owned model, create two tenants and check that one cannot list, read, update or delete the other’s rows.',
      'Check that querying without a tenant throws.',
      'Run two jobs for different tenants on the same worker process.',
    ],
    tradeoffs: [
      'A shared database means a busy tenant can affect others, so limits and monitoring matter.',
      'Restoring one tenant from a backup is harder than with a database each.',
      'Contracts that demand physical separation need a database-per-tenant option.',
    ],
  },
  {
    slug: 'background-job-processing',
    title: 'Reliable background job processing',
    summary:
      'Designing queue jobs that can run twice, fail halfway and still leave the data correct.',
    topics: ['Queues', 'Redis', 'Reliability'],
    problem: [
      'Importing a contact file inside a web request times out. Moving it to a queue fixes the timeout and brings new problems: a worker restart runs the job twice, one bad row stops the whole file, and nobody notices failures.',
      'Queues usually deliver a job at least once, so a job has to be safe to repeat.',
    ],
    requirements: [
      'The user gets an immediate response and can follow progress.',
      'Running any job twice gives the same result as running it once.',
      'One bad row does not stop the rest.',
      'Temporary failures retry with a delay. Permanent ones stop and are reported.',
      'A large import does not delay password reset emails.',
    ],
    architecture: [
      'The request stores the file, creates an import record and dispatches one job. That job splits the file into batches of rows, each processed by its own job. Rows are written with an upsert on a natural key, which makes repeats harmless.',
      'Urgent and bulk work use separate queues with separate workers. Failed rows are saved with a reason so the user can correct them.',
    ],
    diagram: {
      title: 'Batched import',
      description:
        'The upload creates an import record and queues a split job. The split job queues many chunk jobs. Workers upsert rows into MySQL and store row errors. Jobs that exhaust their retries go to the failed jobs table and raise an alert.',
      nodes: [
        { id: 'upload', label: 'Upload', detail: 'returns 202', col: 0, row: 0, kind: 'external' },
        { id: 'split', label: 'Split job', detail: 'reads file', col: 1, row: 0 },
        { id: 'chunk', label: 'Chunk jobs', detail: '500 rows each', col: 2, row: 0 },
        { id: 'db', label: 'MySQL', detail: 'upsert, row errors', col: 3, row: 0, kind: 'store' },
        { id: 'failed', label: 'Failed jobs', col: 2, row: 1, kind: 'store' },
        { id: 'alert', label: 'Alert', col: 3, row: 1, kind: 'external' },
      ],
      edges: [
        { from: 'upload', to: 'split', label: 'queue', async: true },
        { from: 'split', to: 'chunk', label: 'batch', async: true },
        { from: 'chunk', to: 'db' },
        { from: 'chunk', to: 'failed', label: 'retries used up' },
        { from: 'failed', to: 'alert' },
      ],
    },
    decisions: [
      {
        choice: 'Many small jobs instead of one long job',
        reason: 'A failure repeats a few seconds of work, and more workers shorten the import.',
      },
      {
        choice: 'Upsert on a unique key',
        reason: 'The database guarantees that a repeat is harmless, even with two workers.',
      },
      {
        choice: 'Pass IDs, not whole records',
        reason: 'The job reads current data, and the payload stays small.',
      },
      {
        choice: 'Increasing delay between retries',
        reason: 'It gives a struggling dependency time to recover.',
      },
    ],
    example: {
      caption: 'The unique index on account_id and email makes a second run update the same rows.',
      language: 'php',
      code: `final class ImportContactChunk implements ShouldQueue
{
    use Batchable, Queueable;

    public int $tries = 4;

    /** @param list<array{email: string, name: string}> $rows */
    public function __construct(
        private readonly int $accountId,
        private readonly array $rows,
    ) {}

    /** @return list<int> */
    public function backoff(): array
    {
        return [10, 60, 300];
    }

    public function handle(): void
    {
        if ($this->batch()?->cancelled()) {
            return;
        }

        $rows = array_map(
            fn (array $row): array => ['account_id' => $this->accountId, ...$row],
            $this->rows,
        );

        Contact::query()->upsert($rows, ['account_id', 'email'], ['name']);
    }
}`,
    },
    security: [
      'Check file type and size before queueing, and store uploads outside the public directory.',
      'Escape values that start with =, +, - or @ when exporting to a spreadsheet.',
      'Keep secrets out of job payloads, because they are stored and shown in dashboards.',
      'Check permission when dispatching, and check again in the job if access can change.',
    ],
    testing: [
      'Run the same job twice and assert that the row count does not change.',
      'Include a file with invalid rows and check that the valid ones are saved.',
      'Fake the queue to test dispatching, and run the job directly to test its effect.',
    ],
    tradeoffs: [
      'Results arrive later, so the interface needs progress and failure states.',
      'Many small jobs add queue overhead compared with one pass through the file.',
      'Workers are another process to deploy, monitor and restart on release.',
    ],
  },
  {
    slug: 'secure-api-authentication',
    title: 'Secure API authentication',
    summary:
      'Matching the credential to the client: cookies for a first-party web app, scoped tokens for mobile and partners.',
    topics: ['Security', 'Authentication', 'Laravel'],
    problem: [
      'One API serves a browser application, a mobile app and partner servers. A single long-lived token for all three is easy to build, but a leaked token then gives full access with no practical way to limit the damage.',
      'Browsers, phones and servers store secrets differently, so they need different credentials.',
    ],
    requirements: [
      'Browser JavaScript can never read a credential.',
      'Tokens expire, can be revoked one at a time and carry limited permissions.',
      'A database leak does not reveal usable tokens.',
      'Guessing passwords is slow, and sign-in does not reveal which emails exist.',
    ],
    architecture: [
      'The first-party web app uses an encrypted session cookie marked HttpOnly, Secure and SameSite, with CSRF protection. Mobile devices each get their own token with an expiry date. Partners receive tokens limited to named abilities.',
      'Authentication answers who is calling. A token ability and a policy then decide what that caller may do, and both must agree.',
    ],
    diagram: {
      title: 'One guard, three kinds of client',
      description:
        'The browser app authenticates with a session cookie, while mobile devices and partner servers use bearer tokens. All pass a single guard, followed by an ability check and a policy, before reaching the resource.',
      nodes: [
        { id: 'web', label: 'Web app', detail: 'session cookie', col: 0, row: 0, kind: 'external' },
        {
          id: 'mobile',
          label: 'Mobile app',
          detail: 'device token',
          col: 0,
          row: 1,
          kind: 'external',
        },
        {
          id: 'partner',
          label: 'Partner server',
          detail: 'scoped token',
          col: 0,
          row: 2,
          kind: 'external',
        },
        { id: 'guard', label: 'Auth guard', detail: 'who is calling?', col: 1, row: 1 },
        { id: 'policy', label: 'Ability + policy', detail: 'is it allowed?', col: 2, row: 1 },
        { id: 'resource', label: 'Resource', col: 3, row: 1 },
      ],
      edges: [
        { from: 'web', to: 'guard', leave: 'horizontal' },
        { from: 'mobile', to: 'guard' },
        { from: 'partner', to: 'guard', leave: 'horizontal' },
        { from: 'guard', to: 'policy' },
        { from: 'policy', to: 'resource' },
      ],
    },
    decisions: [
      {
        choice: 'Session cookies for the browser app',
        reason:
          'An HttpOnly cookie cannot be read by injected scripts. A token in local storage can.',
      },
      {
        choice: 'Opaque tokens looked up in the database',
        reason: 'Revocation is immediate. Self-contained JWTs stay valid until they expire.',
      },
      {
        choice: 'Store only a hash of each token',
        reason: 'The plain value is shown once and cannot be recovered from a backup.',
      },
      {
        choice: 'One token per device',
        reason: 'Losing a phone means revoking that phone, not signing out everywhere.',
      },
    ],
    example: {
      caption: 'Unknown emails and wrong passwords follow the same path and give the same answer.',
      language: 'php',
      code: `public function store(DeviceLoginRequest $request): JsonResponse
{
    $user = User::query()->firstWhere('email', $request->validated('email'));

    // Always verify a hash so that timing does not reveal unknown emails.
    $valid = Hash::check(
        $request->validated('password'),
        $user?->password ?? config('auth.dummy_hash'),
    );

    if ($user === null || ! $valid) {
        throw ValidationException::withMessages([
            'email' => __('auth.failed'),
        ]);
    }

    $token = $user->createToken(
        name: $request->validated('device_name'),
        abilities: ['orders:read', 'orders:write'],
        expiresAt: now()->addDays(30),
    );

    return response()->json(['token' => $token->plainTextToken], 201);
}`,
    },
    security: [
      'Rate-limit sign-in by account and by IP address.',
      'Regenerate the session ID after sign-in to prevent session fixation.',
      'Remove Authorization headers and passwords from logs and error reports.',
      'Revoke all tokens when a password changes, and tell the user.',
      'Allow credentialed cross-origin requests only from named origins.',
    ],
    testing: [
      'Check that expired, revoked and under-scoped tokens are rejected with the right status code.',
      'Check that unknown emails and wrong passwords get identical responses.',
      'Check that the sign-in limit applies and then resets.',
    ],
    tradeoffs: [
      'Opaque tokens need a lookup on each request, which costs little with an index.',
      'Supporting two credential types means more configuration and more tests.',
      'Public third-party applications need full OAuth 2.0, which this design leaves out.',
    ],
  },
  {
    slug: 'ci-cd-architecture',
    title: 'CI/CD for a Laravel application',
    summary:
      'A pipeline that gives fast feedback, builds once, and deploys with migrations that can be rolled back.',
    topics: ['CI/CD', 'Docker', 'GitHub Actions'],
    problem: [
      'Releases are done by hand: connect to the server, pull the code, run the migrations and hope. Steps are forgotten, the server drifts from development, and undoing a bad release takes longer than making it.',
      'Deployment should be routine, repeatable and possible for anyone on the team.',
    ],
    requirements: [
      'Every change passes the same checks before it can be merged.',
      'What was tested is exactly what gets deployed.',
      'Old and new code can both run during a release.',
      'Rolling back is a normal, practised step.',
      'Deployment credentials are short-lived and limited.',
    ],
    architecture: [
      'Style checks, static analysis and tests run in parallel on every pull request. After a merge the pipeline builds one image, tagged with the commit, and deploys that same image to staging. Production uses it too, after a person approves.',
      'Schema changes follow expand and contract. First add the new column, then deploy code that writes both, backfill, switch reads, and remove the old column in a later release.',
    ],
    diagram: {
      title: 'Build once, promote the same image',
      description:
        'A pull request runs checks and tests in parallel. After merging, one image is built, tagged with the commit, deployed to staging, and promoted to production after approval.',
      nodes: [
        { id: 'pr', label: 'Pull request', col: 0, row: 0, kind: 'external' },
        { id: 'checks', label: 'Static checks', col: 1, row: 0 },
        { id: 'tests', label: 'Tests', detail: 'MySQL, Redis', col: 1, row: 1 },
        { id: 'build', label: 'Build image', detail: 'tag: commit', col: 2, row: 0 },
        { id: 'staging', label: 'Staging', detail: 'smoke tests', col: 3, row: 0 },
        { id: 'prod', label: 'Production', detail: 'after approval', col: 3, row: 1 },
      ],
      edges: [
        { from: 'pr', to: 'checks' },
        { from: 'pr', to: 'tests', leave: 'vertical' },
        { from: 'checks', to: 'build' },
        { from: 'tests', to: 'build', leave: 'horizontal' },
        { from: 'build', to: 'staging', label: 'deploy' },
        { from: 'staging', to: 'prod', label: 'promote' },
      ],
    },
    decisions: [
      {
        choice: 'Build one image and promote it',
        reason: 'Rebuilding per environment can pull different dependencies than the ones tested.',
      },
      {
        choice: 'Test against MySQL instead of SQLite',
        reason: 'Types, locking and constraints differ enough to hide real bugs.',
      },
      {
        choice: 'Expand-and-contract migrations',
        reason:
          'The previous version keeps working, so rolling back code does not need a schema change.',
      },
      {
        choice: 'Approval before production',
        reason: 'Automation does the work, and a person chooses the moment.',
      },
    ],
    example: {
      caption:
        'Quality and tests are separate jobs, so a style error does not hide a failing test.',
      language: 'yaml',
      code: `name: CI
on: pull_request
permissions:
  contents: read

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<commit-sha>
      - run: docker compose run --rm app composer install
      - run: docker compose run --rm app vendor/bin/pint --test
      - run: docker compose run --rm app vendor/bin/phpstan analyse

  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<commit-sha>
      - run: docker compose up --wait mysql redis
      - run: docker compose run --rm app composer install
      - run: docker compose run --rm app php artisan test`,
    },
    security: [
      'Use short-lived OIDC credentials for the cloud provider instead of stored keys.',
      'Give each job only the permissions it needs, and pin third-party actions to a commit.',
      'Never expose secrets to workflows started from a fork.',
      'Scan dependencies and images, and run the container as a non-root user.',
    ],
    testing: [
      'Run migrations from an empty database in CI, and run the rollback too.',
      'Run a short smoke test after each deployment: health check, sign-in, one read and one write.',
      'Practise a rollback on staging regularly.',
    ],
    tradeoffs: [
      'Expand and contract spreads one schema change over several releases.',
      'Real services make CI slower than in-memory substitutes.',
      'For a single small server, a simple scripted deployment may be the better choice.',
    ],
  },
  {
    slug: 'ai-integration-architecture',
    title: 'AI integration architecture',
    summary:
      'Adding a language model to a business workflow with validated output, bounded cost and a human decision.',
    topics: ['AI APIs', 'Integration', 'Laravel'],
    problem: [
      'A support team wants incoming messages sorted by topic and urgency. A prototype that sends the text to a model works in a demo. In real use the provider is sometimes slow, the answer is sometimes not valid JSON, and a customer can write instructions to the model in the message itself.',
      'The model is useful, but the system has to stay correct when the model is wrong.',
    ],
    requirements: [
      'Messages are saved and visible even when the AI provider is down.',
      'Output that does not match the expected structure is never used.',
      'Nothing reaches a customer without a person’s approval.',
      'Cost per message is limited and can be measured.',
      'The provider can be replaced without changing business code.',
    ],
    architecture: [
      'The message is stored first, then a queued job requests a classification through an interface owned by the application. The adapter behind it handles the provider’s format, timeouts and errors.',
      'The response is parsed into a typed object. Invalid output is retried once and then sent to manual sorting. Each result stores the model and prompt version, so it can be traced and compared later.',
    ],
    diagram: {
      title: 'The model behind a boundary',
      description:
        'A message is stored and a job is queued. The job calls a classifier interface whose adapter talks to the AI provider. Valid results go to the team inbox as suggestions, and invalid ones go to manual sorting.',
      nodes: [
        { id: 'msg', label: 'Message', detail: 'stored first', col: 0, row: 0, kind: 'external' },
        { id: 'job', label: 'Classify job', detail: 'timeout, retry', col: 1, row: 0 },
        { id: 'adapter', label: 'Provider adapter', detail: 'interface', col: 2, row: 0 },
        { id: 'ai', label: 'AI provider', col: 3, row: 0, kind: 'external' },
        { id: 'validate', label: 'Validate output', detail: 'schema, enums', col: 2, row: 1 },
        { id: 'inbox', label: 'Team inbox', detail: 'suggestion', col: 1, row: 1 },
        { id: 'manual', label: 'Manual sorting', col: 3, row: 1 },
      ],
      edges: [
        { from: 'msg', to: 'job', label: 'queue', async: true },
        { from: 'job', to: 'adapter' },
        { from: 'adapter', to: 'ai', label: 'HTTPS' },
        { from: 'adapter', to: 'validate' },
        { from: 'validate', to: 'inbox', label: 'valid' },
        { from: 'validate', to: 'manual', label: 'invalid' },
      ],
    },
    decisions: [
      {
        choice: 'Call the model from a queue',
        reason: 'Provider latency then never holds up a web request.',
      },
      {
        choice: 'Fixed categories checked in code',
        reason: 'An enum turns an unexpected answer into an error that can be handled.',
      },
      {
        choice: 'An application-owned interface',
        reason: 'Tests use a fake, and changing provider affects one class.',
      },
      {
        choice: 'Suggest, do not act',
        reason: 'A wrong suggestion costs a click. A wrong automatic reply costs trust.',
      },
    ],
    example: {
      caption: 'Model output is untrusted input, so it is validated like a form submission.',
      language: 'php',
      code: `enum Urgency: string
{
    case Low = 'low';
    case Normal = 'normal';
    case High = 'high';
}

final readonly class Classification
{
    private function __construct(
        public string $topic,
        public Urgency $urgency,
    ) {}

    /** @param array<string, mixed> $output */
    public static function fromModel(array $output): self
    {
        $valid = Validator::make($output, [
            'topic' => ['required', Rule::in(['billing', 'technical', 'other'])],
            'urgency' => ['required', Rule::enum(Urgency::class)],
        ])->validate();

        return new self($valid['topic'], Urgency::from($valid['urgency']));
    }
}`,
    },
    security: [
      'Treat message text as data. Prompt injection cannot be fully prevented, so give the model no tools or access to misuse.',
      'Send only the fields the task needs, and remove personal data where possible.',
      'Escape generated text before display, as with any user content.',
      'Keep API keys on the server, and set spending limits with the provider.',
      'Check the provider’s data retention terms before sending customer content.',
    ],
    testing: [
      'Use a fake classifier in application tests so they are fast and repeatable.',
      'Test the adapter against saved responses, including malformed ones and timeouts.',
      'Score a labelled sample set whenever the prompt or model changes.',
    ],
    tradeoffs: [
      'Human review limits how much time is saved, but it limits the harm from mistakes too.',
      'A provider interface hides features that only one provider offers.',
      'For stable, simple categories, keyword rules may be cheaper and easier to explain.',
    ],
  },
];
