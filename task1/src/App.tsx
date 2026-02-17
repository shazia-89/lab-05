import UserCard from './UserCard';
import SkillList from './SkillList';
import type { User, Skill } from './types';

const user: User = {
  name: 'Alice',
  email: 'alice@mail.com',
  age: 25
};

const skills: Skill[] = [
  { id: 1, name: 'React', level: 'Intermediate' },
  { id: 2, name: 'TypeScript', level: 'Beginner' },
  { id: 3, name: 'CSS', level: 'Expert' }
];

function App() {
  return (
    <div>
      <UserCard user={user} isActive>
        <p>This is a short bio about Alice.</p>
      </UserCard>

      <SkillList skills={skills} />
    </div>
  );
}

export default App;
