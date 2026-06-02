import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { User } from '../models/user.model';

const MOCK_USERS: User[] = [
  { id: 1, name: 'Alice Johnson',  email: 'alice@example.com',  phone: '555-0101', role: 'admin',  active: true  },
  { id: 2, name: 'Bob Smith',      email: 'bob@example.com',    phone: '555-0102', role: 'editor', active: true  },
  { id: 3, name: 'Carol White',    email: 'carol@example.com',  phone: '555-0103', role: 'viewer', active: false },
  { id: 4, name: 'David Brown',    email: 'david@example.com',  phone: '555-0104', role: 'editor', active: true  },
  { id: 5, name: 'Eve Martinez',   email: 'eve@example.com',    phone: '555-0105', role: 'viewer', active: true  },
];

let nextId = MOCK_USERS.length + 1;

// Simulated in-memory store (mutated by POST/PUT/DELETE)
let store: User[] = [...MOCK_USERS];

export const mockUsersInterceptor: HttpInterceptorFn = (req, next) => {
  const { method, url } = req;
  const usersBase = /\/api\/users$/.test(url);
  const usersById  = /\/api\/users\/(\d+)$/.exec(url);

  // GET /api/users
  if (method === 'GET' && usersBase) {
    return of(new HttpResponse({ status: 200, body: [...store] }));
  }

  // GET /api/users/:id
  if (method === 'GET' && usersById) {
    const user = store.find(u => u.id === +usersById[1]);
    return of(new HttpResponse({ status: user ? 200 : 404, body: user ?? null }));
  }

  // POST /api/users
  if (method === 'POST' && usersBase) {
    const body = req.body as Omit<User, 'id'>;
    const created: User = { ...body, id: nextId++ };
    store.push(created);
    return of(new HttpResponse({ status: 201, body: created }));
  }

  // PUT /api/users/:id
  if (method === 'PUT' && usersById) {
    const idx = store.findIndex(u => u.id === +usersById[1]);
    if (idx === -1) return of(new HttpResponse({ status: 404, body: null }));
    store[idx] = { ...store[idx], ...(req.body as Partial<User>) };
    return of(new HttpResponse({ status: 200, body: store[idx] }));
  }

  // DELETE /api/users/:id
  if (method === 'DELETE' && usersById) {
    const idx = store.findIndex(u => u.id === +usersById[1]);
    if (idx === -1) return of(new HttpResponse({ status: 404, body: null }));
    const deleted = store.splice(idx, 1)[0];
    return of(new HttpResponse({ status: 200, body: deleted }));
  }

  return next(req);
};
