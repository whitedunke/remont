import type { TeamMember } from "@/lib/db"

type Props = {
  members: TeamMember[]
}

export function TeamGrid({ members }: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {members
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((member) => (
          <article
            key={member.id}
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={member.photo_url || "/placeholder.svg?height=400&width=400"}
                alt={member.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-foreground">{member.name}</h3>
              {member.role && (
                <p className="mt-0.5 text-xs font-medium text-primary">{member.role}</p>
              )}
              {member.bio && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {member.bio}
                </p>
              )}
            </div>
          </article>
        ))}
    </div>
  )
}
