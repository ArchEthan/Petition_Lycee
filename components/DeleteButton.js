"use client";
export default function DeleteButton() {
  return (
    <button
      style={{ background: "#b42318" }}
      onClick={(e) => { if (!confirm("Supprimer définitivement cette pétition et ses signatures ?")) e.preventDefault(); }}
    >
      Supprimer la pétition
    </button>
  );
}
