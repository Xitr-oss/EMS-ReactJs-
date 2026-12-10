const employees = [
    {
        "id": 1,
        "name": "Rahul Sharma",
        "email": "employee1@example.com",
        "password": "123",
        "taskCount": {
            "total": 4,
            "active": 1,
            "new": 1,
            "completed": 1,
            "failed": 1,
        },
        "tasks": [
            { "taskTitle": "Fix login bug", "taskDescription": "Resolve the authentication error on the login page", "taskDate": "2026-12-01", "category": "Bug Fix", "active": false, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Write unit tests", "taskDescription": "Add test coverage for the payment module", "taskDate": "2026-12-02", "category": "Testing", "active": false, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Update API docs", "taskDescription": "Document the new v2 endpoints", "taskDate": "2026-12-03", "category": "Documentation", "active": true, "newTask": false, "completed": false, "failed": false },
            { "taskTitle": "Optimize DB query", "taskDescription": "Reduce load time on the reports page", "taskDate": "2026-11-28", "category": "Performance", "active": false, "newTask": false, "completed": false, "failed": true }
        ]
    },
    {
        "id": 2,
        "name": "Priya Patel",
        "email": "employee2@example.com",
        "password": "123",
        "taskCount": {
            "total": 3,
            "active": 2,
            "new": 2,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            { "taskTitle": "Design dashboard UI", "taskDescription": "Create wireframes for the admin dashboard", "taskDate": "2026-12-01", "category": "Design", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Implement dark mode", "taskDescription": "Add theme toggle and CSS variables for dark theme", "taskDate": "2026-12-02", "category": "Feature", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Fix responsive layout", "taskDescription": "Mobile nav menu overlaps content on small screens", "taskDate": "2026-11-25", "category": "Bug Fix", "active": false, "newTask": false, "completed": true, "failed": false }
        ]
    },
    {
        "id": 3,
        "name": "Amit Kumar",
        "email": "employee3@example.com",
        "password": "123",
        "taskCount": {
            "total": 5,
            "active": 3,
            "new": 2,
            "completed": 1,
            "failed": 1
        },
        "tasks": [
            { "taskTitle": "Set up CI/CD pipeline", "taskDescription": "Configure GitHub Actions for auto-deploy on main", "taskDate": "2026-12-01", "category": "DevOps", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Migrate to new server", "taskDescription": "Move production from EC2 to AWS ECS", "taskDate": "2026-12-05", "category": "DevOps", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Fix CORS error", "taskDescription": "API returns 403 on cross-origin requests from staging", "taskDate": "2026-11-20", "category": "Bug Fix", "active": false, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Write deployment script", "taskDescription": "Automate rollback procedure for failed deploys", "taskDate": "2026-12-03", "category": "DevOps", "active": true, "newTask": false, "completed": false, "failed": false },
            { "taskTitle": "Security audit", "taskDescription": "Scan dependencies for known vulnerabilities", "taskDate": "2026-11-15", "category": "Security", "active": false, "newTask": false, "completed": false, "failed": true }
        ]
    },
    {
        "id": 4,
        "name": "Sneha Reddy",
        "email": "employee4@example.com",
        "password": "123",
        "taskCount": {
            "total": 6,
            "active": 4,
            "new": 2,
            "completed": 2,
            "failed": 1
        },
        "tasks": [
            { "taskTitle": "Build notification service", "taskDescription": "Create WebSocket-based real-time notification system", "taskDate": "2026-12-02", "category": "Feature", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Refactor auth middleware", "token": "", "taskDescription": "Extract JWT validation into reusable middleware", "taskDate": "2026-12-04", "category": "Refactoring", "active": true, "newTask": false, "completed": false, "failed": false },
            { "taskTitle": "Fix memory leak", "taskDescription": "Heap grows indefinitely after 24h uptime", "taskDate": "2026-11-22", "category": "Bug Fix", "active": false, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Add rate limiting", "taskDescription": "Throttle API endpoints to 100 req/min per user", "taskDate": "2026-12-06", "category": "Security", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Write onboarding guide", "taskDescription": "Document setup steps for new developers", "taskDate": "2026-11-18", "category": "Documentation", "active": false, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Fix payment webhook", "taskDescription": "Stripe webhook not updating order status", "taskDate": "2026-11-30", "category": "Bug Fix", "active": true, "newTask": false, "completed": false, "failed": true }
        ]
    },
    {
        "id": 5,
        "name": "Vikram Singh",
        "email": "employee5@example.com",
        "password": "123",
        "taskCount": {
            "total": 6,
            "active": 4,
            "new": 2,
            "completed": 3,
            "failed": 0
        },
        "tasks": [
            { "taskTitle": "Create data export feature", "taskDescription": "Allow users to export their data as CSV/PDF", "taskDate": "2026-12-03", "category": "Feature", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Fix search indexing", "taskDescription": "Elasticsearch not indexing new documents in real-time", "taskDate": "2026-12-01", "category": "Bug Fix", "active": true, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Build admin analytics page", "taskDescription": "Charts showing user growth, revenue, and churn", "taskDate": "2026-12-07", "category": "Feature", "active": true, "newTask": true, "completed": false, "failed": false },
            { "taskTitle": "Optimize image uploads", "taskDescription": "Compress and resize images before storing in S3", "taskDate": "2026-11-27", "category": "Performance", "active": false, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Fix email template", "taskDescription": "Password reset email shows broken HTML in Outlook", "taskDate": "2026-11-24", "category": "Bug Fix", "active": false, "newTask": false, "completed": true, "failed": false },
            { "taskTitle": "Set up monitoring", "taskDescription": "Configure Datadog alerts for CPU and error rate", "taskDate": "2026-12-04", "category": "DevOps", "active": true, "newTask": false, "completed": false, "failed": false }
        ]
    }
]   

const admin = [{
    "id": 101,
    "email": "admin@example.com",
    "password": "123"
}]   ;

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}
export const getLocalStorage = () => {
  const employees=JSON.parse(localStorage.getItem('employees'))
  const admin=JSON.parse(localStorage.getItem('admin'))
  
  return {employees,admin}
}