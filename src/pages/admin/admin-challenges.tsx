import { ChallengeCreator } from "../../components/challenges";


export default function AdminChallenges() {
  return (
    <ChallengeCreator
      onSave={async (payload) => {
        await fetch("/api/challenges", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }}
    />
  );
}
