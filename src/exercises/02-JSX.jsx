// 2. JSX
// Build UserCard that receives user { name, email, avatarUrl } and renders avatar, name, email, "Message" button.
// Done when: Card displays all fields and the button.

const user = {
  name: "Jane Doe",
  email: "jane@example.com",
  avatarUrl: "https://placehold.co/64x64?text=JD",
};

// function UserCard({ user }) { ... }

export default function JSXExercise() {
  return (
    <div>
      <h2>Exercise 2: JSX</h2>
      {/* <UserCard user={user} /> */}
    </div>
  );
}
