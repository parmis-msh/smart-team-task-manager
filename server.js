const http = require('http');

const users = {
    [process.env.ADMIN_TOKEN]: 'Admin',
    [process.env.MANAGER_TOKEN]: 'Manager',
    [process.env.MEMBER_TOKEN]: 'Member'
};

const tasks = [
    { id: 1, title: 'Study Docker', completed: false },
    { id: 2, title: 'Complete project', completed: true }
];

const teamMembers = [
    { id: 1, name: 'Parmis' }
];

function authenticate(req, res) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.writeHead(401);
        res.end(JSON.stringify({ message: 'Authentication required' }));
        return null;
    }

    const token = authHeader.split(' ')[1];
    const role = users[token];

    if (!role) {
        res.writeHead(401);
        res.end(JSON.stringify({ message: 'Invalid token' }));
        return null;
    }

    return role;
}

function authorize(role, allowedRoles, res) {
    if (!allowedRoles.includes(role)) {
        res.writeHead(403);
        res.end(JSON.stringify({ message: 'Access denied' }));
        return false;
    }

    return true;
}

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const role = authenticate(req, res);

    if (!role) return;

    if (req.method === 'GET' && req.url === '/api/tasks') {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Tasks retrieved successfully',
            tasks
        }));
    }

    else if (req.method === 'GET' && req.url === '/api/users') {
        if (!authorize(role, ['Admin', 'Manager'], res)) return;

        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Users retrieved successfully',
            users: teamMembers
        }));
    }

    else if (req.method === 'GET' && req.url === '/api/admin') {
        if (!authorize(role, ['Admin'], res)) return;

        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Welcome Admin'
        }));
    }

    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Not Found' }));
    }
});

const PORT = 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
