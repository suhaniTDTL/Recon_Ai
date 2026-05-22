import React from 'react';
import { Users } from 'lucide-react';
import Card from '../components/Card';
import { users } from '../data/mockData';

export default function RoleUXMatrix() {
  return (
    <section id="Role-UX-Matrix">
      <h2>Role UX Matrix</h2>
      <div className="grid three">
        {users.map(u => (
          <Card key={u[0]}>
            <Users/>
            <h3>{u[0]}</h3>
            <p>{u[1]}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
