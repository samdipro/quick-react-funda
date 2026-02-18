// 5. PROPS
// ResourceCard: resource { id, title, body }, optional onAction(resource), actionLabel. Renders title, body, and button if onAction provided.
// Done when: Both cards render; action button calls callback with the correct resource.

const resources = [
  { id: 1, title: "First", body: "First resource body." },
  { id: 2, title: "Second", body: "Second resource body." },
];

// function ResourceCard({ resource, onAction, actionLabel }) { ... }

export default function PropsExercise() {
  const handleAction = (resource) => {
    console.log("Action for", resource.id);
    // or alert(resource.title)
  };

  return (
    <div>
      <h2>Exercise 5: Props</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Render ResourceCard for each resource; pass onAction + actionLabel for at least one */}
      </div>
    </div>
  );
}
