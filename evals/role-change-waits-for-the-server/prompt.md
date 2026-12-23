---
max_turns: 15
allowed_tools: [Read, Glob, Grep, Skill]
---

Admins say that changing a member's role feels slow. The request takes about 900 ms and the dropdown shows the old role until it returns. What should I change? Please show the code.

```tsx
function RoleSelect({ member }: { member: Member }) {
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: (role: Role) => api.patch(`/members/${member.id}`, { role }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['members'] }),
  });
  return <Select value={member.role} onChange={(role) => mutation.mutate(role)} options={ROLES} />;
}
```

There is no project folder. Give the full answer in your message.
