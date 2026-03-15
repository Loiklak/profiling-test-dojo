interface TeamMember {
  id: number;
  name: string;
  role: string;
  email: string;
}

const ROLES = [
  "Engineer",
  "Designer",
  "Product Manager",
  "Data Analyst",
  "QA Engineer",
];

const FIRST_NAMES = [
  "Alice", "Bob", "Clara", "David", "Eva", "Frank", "Grace",
  "Henry", "Iris", "Jack", "Karen", "Leo", "Mona", "Nathan",
  "Olivia", "Paul", "Quinn", "Rosa", "Sam", "Tina", "Uma",
  "Victor", "Wendy", "Xavier", "Yara",
];

const LAST_NAMES = [
  "Martin", "Chen", "Patel", "Garcia", "Kim", "Novak", "Costa",
  "Berg", "Tanaka", "Osei", "Russo", "Larsen", "Moreau", "Singh",
  "Fischer", "Alves", "Sato", "Diallo", "Johansson", "Park",
  "Hoffman", "Nakamura", "Silva", "Torres", "Virtanen",
];

const members: TeamMember[] = FIRST_NAMES.map((first, i) => ({
  id: i + 1,
  name: `${first} ${LAST_NAMES[i]}`,
  role: ROLES[i % ROLES.length],
  email: `${first.toLowerCase()}.${LAST_NAMES[i].toLowerCase()}@company.com`,
}));

export function TeamRoster() {
  return (
    <div>
      <h3>Team Roster</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
            <th>Actions</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>
                <a href={`/team/${member.id}`}>{member.name}</a>
              </td>
              <td>{member.role}</td>
              <td>
                <a href={`mailto:${member.email}`}>{member.email}</a>
              </td>
              <td>
                <button>Edit {member.name}</button>
                <button>Remove {member.name}</button>
              </td>
              <td>
                <input
                  type="text"
                  aria-label={`Notes for ${member.name}`}
                  placeholder={`Add note for ${member.name}`}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
