import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

// Imagens de usuários
const mainUserImage = "https://randomuser.me/api/portraits/men/32.jpg";
const hoverUserImage = "https://randomuser.me/api/portraits/men/33.jpg";
const friendImages = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
  "https://randomuser.me/api/portraits/women/46.jpg",
];

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <div className="flex items-center gap-3 ml-4">
        <img
          className="shrink-0 rounded-full"
          src={mainUserImage}
          width={40}
          height={40}
          alt="Avatar"
        />
        <div className="space-y-0.5">
          <HoverCardTrigger asChild>
            <p>
              <a className="text-sm font-medium hover:underline" href="#">
                Keith Kennedy
              </a>
            </p>
          </HoverCardTrigger>
          <p className="text-muted-foreground text-xs">@k.kennedy</p>
        </div>
      </div>
      <HoverCardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              className="shrink-0 rounded-full"
              src={hoverUserImage}
              width={40}
              height={40}
              alt="Avatar"
            />
            <div className="space-y-0.5">
              <p className="text-sm font-medium">Keith Kennedy</p>
              <p className="text-muted-foreground text-xs">@k.kennedy</p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            Designer at{" "}
            <strong className="text-foreground font-medium">@josevitor555</strong>.
            Criado por José Vitor.
          </p>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              {friendImages.map((src, idx) => (
                <img
                  key={idx}
                  className="ring-background rounded-full ring-1"
                  src={src}
                  width={20}
                  height={20}
                  alt={`Friend 0${idx + 1}`}
                />
              ))}
            </div>
            <div className="text-muted-foreground text-xs">
              3 mutual friends
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
