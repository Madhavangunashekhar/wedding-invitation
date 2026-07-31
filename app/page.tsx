import Container from "@/components/ui/Container";

export default function HomePage() {
  return (
    <main>
      <Container>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "var(--heading-1)",
          }}
        >
          Luxury Wedding Invitation
        </h1>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-lg)",
            marginTop: "1rem",
          }}
        >
          Design System Ready.
        </p>
      </Container>
    </main>
  );
}